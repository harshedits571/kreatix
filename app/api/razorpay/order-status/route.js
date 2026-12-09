import { getAuthoritativePlan } from '@/lib/serverPlans';

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const orderId = searchParams.get('orderId');
    const planId = searchParams.get('planId');

    const keyId = process.env.RAZORPAY_KEY_ID;
    const keySecret = process.env.RAZORPAY_KEY_SECRET;

    if (!keyId || !keySecret || !orderId || !planId) {
      return Response.json({ paid: false }, { status: 400 });
    }

    const plan = await getAuthoritativePlan(planId);
    if (!plan) {
      return Response.json({ paid: false }, { status: 400 });
    }

    const auth = Buffer.from(`${keyId}:${keySecret}`).toString('base64');
    const res = await fetch(
      `https://api.razorpay.com/v1/orders/${encodeURIComponent(orderId)}/payments`,
      {
        method: 'GET',
        headers: { Authorization: `Basic ${auth}` },
        cache: 'no-store',
      }
    );

    if (!res.ok) {
      return Response.json({ paid: false });
    }

    const data = await res.json();
    const payments = Array.isArray(data?.items) ? data.items : [];
    const matched = payments.find(
      (p) =>
        (p.status === 'captured' || p.status === 'authorized') &&
        Number(p.amount) === plan.amountInPaise
    );

    if (!matched) {
      return Response.json({ paid: false });
    }

    return Response.json({
      paid: true,
      paymentId: matched.id,
      orderId,
      amount: plan.price,
      planTitle: plan.title,
    });
  } catch {
    return Response.json({ paid: false });
  }
}
