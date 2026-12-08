import crypto from 'crypto';
import { getAuthoritativePlan } from '@/lib/serverPlans';

export async function POST(request) {
  try {
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature, planId } = await request.json();
    const keyId = process.env.RAZORPAY_KEY_ID;
    const keySecret = process.env.RAZORPAY_KEY_SECRET;

    if (!keyId || !keySecret) {
      return Response.json({ verified: false, error: 'Razorpay server keys not configured' }, { status: 500 });
    }

    if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature || !planId) {
      return Response.json({ verified: false, error: 'Missing payment verification parameters' }, { status: 400 });
    }

    // 1. Verify Razorpay HMAC-SHA256 signature
    const expectedSignature = crypto
      .createHmac('sha256', keySecret)
      .update(`${razorpay_order_id}|${razorpay_payment_id}`)
      .digest('hex');

    if (expectedSignature !== razorpay_signature) {
      return Response.json({ verified: false, error: 'Invalid payment signature' }, { status: 400 });
    }

    // 2. Verify authoritative plan price & live payment status directly with Razorpay API
    const plan = await getAuthoritativePlan(planId);
    if (!plan) {
      return Response.json({ verified: false, error: 'Invalid strategy plan' }, { status: 400 });
    }

    const auth = Buffer.from(`${keyId}:${keySecret}`).toString('base64');
    const payRes = await fetch(`https://api.razorpay.com/v1/payments/${encodeURIComponent(razorpay_payment_id)}`, {
      method: 'GET',
      headers: { Authorization: `Basic ${auth}` },
    });

    if (!payRes.ok) {
      return Response.json({ verified: false, error: 'Unable to confirm payment with Razorpay' }, { status: 400 });
    }

    const payment = await payRes.json();
    const validStatus = payment.status === 'captured' || payment.status === 'authorized';

    if (
      !validStatus ||
      payment.order_id !== razorpay_order_id ||
      Number(payment.amount) !== plan.amountInPaise
    ) {
      return Response.json(
        { verified: false, error: 'Payment amount or order mismatch' },
        { status: 400 }
      );
    }

    return Response.json({
      verified: true,
      paymentId: payment.id,
      orderId: payment.order_id,
      amount: plan.price,
      planTitle: plan.title,
    });
  } catch (err) {
    return Response.json(
      { verified: false, error: err?.message || 'Verification failed' },
      { status: 500 }
    );
  }
}
