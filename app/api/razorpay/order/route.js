import { getAuthoritativePlan } from '@/lib/serverPlans';
import { db, isFirebaseOnline, collection, getDocs } from '@/lib/firebase';

export async function POST(request) {
  try {
    const { planId, preferredDate, preferredTime, receipt } = await request.json();

    const keyId = process.env.RAZORPAY_KEY_ID;
    const keySecret = process.env.RAZORPAY_KEY_SECRET;

    if (!keyId || !keySecret) {
      return Response.json(
        { error: 'Razorpay server keys not configured' },
        { status: 500 }
      );
    }

    // Server-side slot lock check: prevent two users booking the exact same date & time
    if (preferredDate && preferredTime && isFirebaseOnline && db) {
      try {
        const bookingsSnap = await getDocs(collection(db, 'bookings'));
        let slotTaken = false;
        bookingsSnap.forEach((docSnap) => {
          const b = docSnap.data();
          if (
            b?.preferredDate === preferredDate &&
            b?.preferredTime === preferredTime &&
            b?.paymentStatus === 'Completed'
          ) {
            slotTaken = true;
          }
        });
        if (slotTaken) {
          return Response.json(
            { error: 'This time slot was just booked. Please select another available slot.' },
            { status: 409 }
          );
        }
      } catch (err) {
        console.warn('Slot availability check warning:', err?.message);
      }
    }

    // Always resolve price on the server — never trust client-supplied amount
    const plan = await getAuthoritativePlan(planId);
    if (!plan) {
      return Response.json({ error: 'Invalid or unknown strategy plan' }, { status: 400 });
    }

    const auth = Buffer.from(`${keyId}:${keySecret}`).toString('base64');

    const res = await fetch('https://api.razorpay.com/v1/orders', {
      method: 'POST',
      headers: {
        Authorization: `Basic ${auth}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        amount: plan.amountInPaise,
        currency: 'INR',
        payment_capture: 1,
        receipt: receipt || `kreatix_${plan.id}_${Date.now()}`,
        notes: {
          planId: plan.id,
          planTitle: plan.title,
        },
      }),
    });

    const data = await res.json();
    if (!res.ok) {
      return Response.json(
        { error: data?.error?.description || 'Failed to create Razorpay order' },
        { status: res.status }
      );
    }

    return Response.json({
      orderId: data.id,
      amount: data.amount,
      currency: data.currency,
      planTitle: plan.title,
      priceDisplay: plan.price,
    });
  } catch (err) {
    return Response.json(
      { error: err?.message || 'Internal server error' },
      { status: 500 }
    );
  }
}
