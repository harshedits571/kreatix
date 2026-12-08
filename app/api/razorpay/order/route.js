import { getAuthoritativePlan } from '@/lib/serverPlans';

export async function POST(request) {
  try {
    const { planId, receipt } = await request.json();

    const keyId = process.env.RAZORPAY_KEY_ID;
    const keySecret = process.env.RAZORPAY_KEY_SECRET;

    if (!keyId || !keySecret) {
      return Response.json(
        { error: 'Razorpay server keys not configured' },
        { status: 500 }
      );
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
