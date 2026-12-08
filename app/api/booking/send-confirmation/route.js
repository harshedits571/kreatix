import nodemailer from 'nodemailer';
import path from 'path';
import fs from 'fs';

function escapeHtml(str = '') {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export async function GET() {
  const gmailUser = (process.env.GMAIL_USER || '').replace(/^["']|["']$/g, '').trim();
  const gmailAppPassword = (process.env.GMAIL_APP_PASSWORD || '').replace(/^["']|["']$/g, '').replace(/\s+/g, '');
  if (!gmailUser || !gmailAppPassword) {
    return Response.json({ ok: false, error: 'GMAIL_USER or GMAIL_APP_PASSWORD is missing in environment variables.' }, { status: 500 });
  }
  try {
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      family: 4,
      auth: { user: gmailUser, pass: gmailAppPassword },
    });
    await transporter.verify();
    return Response.json({ ok: true, user: gmailUser });
  } catch (err) {
    return Response.json({ ok: false, user: gmailUser, error: err?.message || 'SMTP verification failed' }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    const booking = await request.json();

    const gmailUser = (process.env.GMAIL_USER || '').replace(/^["']|["']$/g, '').trim();
    const gmailAppPassword = (process.env.GMAIL_APP_PASSWORD || '').replace(/^["']|["']$/g, '').replace(/\s+/g, '');
    const adminEmail = (process.env.ADMIN_NOTIFICATION_EMAIL || gmailUser).replace(/^["']|["']$/g, '').trim();

    if (!gmailUser || !gmailAppPassword || gmailUser.includes('your-email') || gmailAppPassword.includes('your-16-char')) {
      return Response.json(
        { sent: false, skipped: true, error: 'Gmail credentials not configured in environment variables' },
        { status: 500 }
      );
    }

    const {
      creatorName = 'Creator',
      email,
      planTitle = '1-on-1 Strategy Call',
      planDuration = '30 Minutes · 1:1 Call',
      amount = '₹999',
      preferredDate = 'TBD',
      preferredTime = 'TBD',
      paymentId = '',
      orderId = '',
    } = booking || {};

    if (!email) {
      return Response.json({ sent: false, error: 'Client email is required' }, { status: 400 });
    }

    const transporter = nodemailer.createTransport({
      service: 'gmail',
      family: 4,
      auth: {
        user: gmailUser,
        pass: gmailAppPassword,
      },
    });

    const logoPath = path.join(process.cwd(), 'public', 'logo.png');
    const hasLogo = fs.existsSync(logoPath);
    const attachments = hasLogo
      ? [
          {
            filename: 'kreatix-logo.png',
            path: logoPath,
            cid: 'kreatix-logo',
          },
        ]
      : [];

    const safeName = escapeHtml(creatorName);
    const safeEmail = escapeHtml(email);
    const safePlan = escapeHtml(planTitle);
    const safeDuration = escapeHtml(planDuration);
    const safeAmount = escapeHtml(amount);
    const safeDate = escapeHtml(preferredDate);
    const safeTime = escapeHtml(preferredTime);
    const safePaymentId = escapeHtml(paymentId || 'Confirmed');
    const safeOrderId = escapeHtml(orderId);

    const clientHtml = `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Booking Confirmed - Kreatix</title>
</head>
<body style="margin:0;padding:0;background-color:#F4F7FB;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:#0F172A;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color:#F4F7FB;padding:32px 16px;">
    <tr>
      <td align="center">
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:580px;background-color:#FFFFFF;border-radius:16px;border:1px solid #E2E8F0;overflow:hidden;">
          <tr>
            <td style="padding:28px 32px;background-color:#0F172A;text-align:left;">
              <table role="presentation" cellspacing="0" cellpadding="0">
                <tr>
                  ${hasLogo ? `<td style="padding-right:12px;vertical-align:middle;"><img src="cid:kreatix-logo" alt="Kreatix" width="38" height="38" style="display:block;border-radius:8px;" /></td>` : ''}
                  <td style="vertical-align:middle;">
                    <span style="font-size:20px;font-weight:800;letter-spacing:0.06em;color:#FFFFFF;">KREATIX</span>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
          <tr>
            <td style="padding:32px;">
              <span style="display:inline-block;background-color:#DCFCE7;color:#15803D;font-size:12px;font-weight:700;padding:5px 12px;border-radius:999px;margin-bottom:16px;">
                Payment &amp; Booking Confirmed
              </span>
              <h1 style="margin:0 0 12px 0;font-size:24px;line-height:1.3;color:#0F172A;">
                You’re booked, ${safeName}.
              </h1>
              <p style="margin:0 0 24px 0;font-size:15px;line-height:1.6;color:#475569;">
                Thank you for reserving your <strong>${safePlan}</strong> with Aryan &amp; Team Kreatix. Your slot is locked in and your Google Meet invite will be sent to <strong>${safeEmail}</strong> ahead of the session.
              </p>

              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color:#F8FAFC;border:1px solid #E2E8F0;border-radius:12px;margin-bottom:24px;">
                <tr>
                  <td style="padding:18px 20px;">
                    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="font-size:14px;">
                      <tr>
                        <td style="padding:6px 0;color:#64748B;">Session Plan</td>
                        <td align="right" style="padding:6px 0;font-weight:700;color:#0F172A;">${safePlan}</td>
                      </tr>
                      <tr>
                        <td style="padding:6px 0;color:#64748B;">Duration</td>
                        <td align="right" style="padding:6px 0;font-weight:600;color:#0F172A;">${safeDuration}</td>
                      </tr>
                      <tr>
                        <td style="padding:6px 0;color:#64748B;">Preferred Date</td>
                        <td align="right" style="padding:6px 0;font-weight:700;color:#0F172A;">${safeDate}</td>
                      </tr>
                      <tr>
                        <td style="padding:6px 0;color:#64748B;">Time Slot</td>
                        <td align="right" style="padding:6px 0;font-weight:700;color:#0F172A;">${safeTime}</td>
                      </tr>
                      <tr>
                        <td style="padding:6px 0;color:#64748B;">Amount Paid</td>
                        <td align="right" style="padding:6px 0;font-weight:700;color:#15803D;">${safeAmount}</td>
                      </tr>
                      <tr>
                        <td style="padding:6px 0;color:#64748B;">Payment ID</td>
                        <td align="right" style="padding:6px 0;font-family:monospace;font-size:13px;color:#334155;">${safePaymentId}</td>
                      </tr>
                    </table>
                  </td>
                </tr>
              </table>

              <p style="margin:0;font-size:14px;line-height:1.6;color:#64748B;">
                Need to reschedule or share your video links before the call? Simply reply directly to this email.
              </p>
            </td>
          </tr>
          <tr>
            <td style="padding:18px 32px;background-color:#F8FAFC;border-top:1px solid #E2E8F0;font-size:12px;color:#64748B;">
              Kreatix &middot; YouTube Thumbnail Design &amp; Packaging Strategy
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`.trim();

    const clientText = [
      `Hi ${creatorName},`,
      '',
      `Your booking with Kreatix is confirmed!`,
      '',
      `Booking Details:`,
      `- Plan: ${planTitle}`,
      `- Duration: ${planDuration}`,
      `- Date: ${preferredDate}`,
      `- Time Slot: ${preferredTime}`,
      `- Amount Paid: ${amount}`,
      `- Payment ID: ${paymentId || 'Confirmed'}`,
      '',
      `Your Google Meet invite will be sent to ${email} before the session.`,
      `If you need to share anything ahead of time, just reply to this email.`,
      '',
      `- Aryan & Team Kreatix`,
    ].join('\n');

    const adminHtml = `
<!DOCTYPE html>
<html lang="en">
<body style="margin:0;padding:24px;background-color:#F4F7FB;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:#0F172A;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:560px;margin:0 auto;background:#FFFFFF;border-radius:14px;border:1px solid #E2E8F0;padding:24px;">
    <tr>
      <td>
        <h2 style="margin:0 0 8px 0;font-size:20px;color:#0F172A;">New Paid 1-on-1 Call Booking</h2>
        <p style="margin:0 0 18px 0;font-size:14px;color:#475569;">A new client has completed payment and reserved a strategy call.</p>
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="font-size:14px;background:#F8FAFC;border-radius:10px;padding:14px;border:1px solid #E2E8F0;">
          <tr><td style="padding:5px 0;color:#64748B;">Client Name</td><td align="right" style="font-weight:700;">${safeName}</td></tr>
          <tr><td style="padding:5px 0;color:#64748B;">Client Email</td><td align="right" style="font-weight:600;">${safeEmail}</td></tr>
          <tr><td style="padding:5px 0;color:#64748B;">Plan</td><td align="right" style="font-weight:700;">${safePlan}</td></tr>
          <tr><td style="padding:5px 0;color:#64748B;">Amount Paid</td><td align="right" style="font-weight:700;color:#15803D;">${safeAmount}</td></tr>
          <tr><td style="padding:5px 0;color:#64748B;">Date &amp; Time</td><td align="right" style="font-weight:700;">${safeDate} (${safeTime})</td></tr>
          <tr><td style="padding:5px 0;color:#64748B;">Payment ID</td><td align="right" style="font-family:monospace;">${safePaymentId}</td></tr>
          ${safeOrderId ? `<tr><td style="padding:5px 0;color:#64748B;">Order ID</td><td align="right" style="font-family:monospace;">${safeOrderId}</td></tr>` : ''}
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`.trim();

    await transporter.sendMail({
      from: `Kreatix <${gmailUser}>`,
      to: email,
      replyTo: gmailUser,
      subject: `Booking Confirmed: ${planTitle} with Kreatix`,
      text: clientText,
      html: clientHtml,
      attachments,
    });

    if (adminEmail) {
      await transporter.sendMail({
        from: `Kreatix Bookings <${gmailUser}>`,
        to: adminEmail,
        replyTo: email,
        subject: `New Paid Booking: ${creatorName} — ${planTitle}`,
        text: `New paid booking from ${creatorName} (${email}) for ${planTitle} (${amount}) on ${preferredDate} at ${preferredTime}. Payment ID: ${paymentId}`,
        html: adminHtml,
      });
    }

    return Response.json({ sent: true });
  } catch (err) {
    console.error('Booking email error:', err?.message || err);
    return Response.json(
      { sent: false, error: err?.message || 'Failed to send confirmation email' },
      { status: 500 }
    );
  }
}
