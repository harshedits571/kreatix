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

export async function POST(request) {
  try {
    const {
      creatorName = 'Creator',
      email,
      planTitle = '1-on-1 Strategy Call',
      planDuration = '30 Minutes · 1:1 Call',
      preferredDate = 'TBD',
      preferredTime = 'TBD',
      meetLink = '',
      customMessage = '',
    } = await request.json();

    const gmailUser = (process.env.GMAIL_USER || '').replace(/^["']|["']$/g, '').trim();
    const gmailAppPassword = (process.env.GMAIL_APP_PASSWORD || '').replace(/^["']|["']$/g, '').replace(/\s+/g, '');

    if (!gmailUser || !gmailAppPassword) {
      return Response.json(
        { sent: false, error: 'Gmail credentials are not configured in .env.local' },
        { status: 500 }
      );
    }

    if (!email || !meetLink.trim()) {
      return Response.json(
        { sent: false, error: 'Client email and Google Meet link are required' },
        { status: 400 }
      );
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
    const safePlan = escapeHtml(planTitle);
    const safeDuration = escapeHtml(planDuration);
    const safeDate = escapeHtml(preferredDate);
    const safeTime = escapeHtml(preferredTime);
    const cleanMeetLink = meetLink.trim();
    const safeMeetLink = escapeHtml(cleanMeetLink);
    const safeParagraphs = escapeHtml(customMessage.trim()).replace(/\n/g, '<br />');

    const html = `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Google Meet Invite - Kreatix</title>
</head>
<body style="margin:0;padding:0;background-color:#F4F7FB;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:#0F172A;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color:#F4F7FB;padding:32px 16px;">
    <tr>
      <td align="center">
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:580px;background-color:#FFFFFF;border-radius:16px;border:1px solid #E2E8F0;overflow:hidden;">
          <tr>
            <td style="padding:26px 32px;background-color:#0F172A;">
              <table role="presentation" cellspacing="0" cellpadding="0">
                <tr>
                  ${hasLogo ? `<td style="padding-right:12px;vertical-align:middle;"><img src="cid:kreatix-logo" alt="Kreatix" width="36" height="36" style="display:block;border-radius:8px;" /></td>` : ''}
                  <td style="vertical-align:middle;">
                    <span style="font-size:20px;font-weight:800;letter-spacing:0.06em;color:#FFFFFF;">KREATIX</span>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
          <tr>
            <td style="padding:32px;">
              <span style="display:inline-block;background-color:#E0F2FE;color:#0369A1;font-size:12px;font-weight:700;padding:5px 12px;border-radius:999px;margin-bottom:16px;">
                Google Meet Link Ready
              </span>
              <h1 style="margin:0 0 14px 0;font-size:22px;line-height:1.3;color:#0F172A;">
                Your ${safePlan} Invite, ${safeName}
              </h1>
              <p style="margin:0 0 22px 0;font-size:15px;line-height:1.65;color:#334155;">
                ${safeParagraphs}
              </p>

              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color:#F8FAFC;border:1px solid #E2E8F0;border-radius:12px;margin-bottom:24px;">
                <tr>
                  <td style="padding:18px 20px;">
                    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="font-size:14px;">
                      <tr>
                        <td style="padding:5px 0;color:#64748B;">Session</td>
                        <td align="right" style="padding:5px 0;font-weight:700;color:#0F172A;">${safePlan}</td>
                      </tr>
                      <tr>
                        <td style="padding:5px 0;color:#64748B;">Duration</td>
                        <td align="right" style="padding:5px 0;font-weight:600;color:#0F172A;">${safeDuration}</td>
                      </tr>
                      <tr>
                        <td style="padding:5px 0;color:#64748B;">Date</td>
                        <td align="right" style="padding:5px 0;font-weight:700;color:#0F172A;">${safeDate}</td>
                      </tr>
                      <tr>
                        <td style="padding:5px 0;color:#64748B;">Time Slot</td>
                        <td align="right" style="padding:5px 0;font-weight:700;color:#0F172A;">${safeTime}</td>
                      </tr>
                      <tr>
                        <td style="padding:8px 0 0 0;color:#64748B;">Meeting Link</td>
                        <td align="right" style="padding:8px 0 0 0;">
                          <a href="${safeMeetLink}" style="color:#0284C7;font-weight:700;word-break:break-all;">${safeMeetLink}</a>
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>
              </table>

              <table role="presentation" cellspacing="0" cellpadding="0" style="margin-bottom:20px;">
                <tr>
                  <td align="center" bgcolor="#50B1FE" style="border-radius:10px;">
                    <a href="${safeMeetLink}" target="_blank" style="display:inline-block;padding:13px 26px;font-size:15px;font-weight:700;color:#FFFFFF;text-decoration:none;border-radius:10px;">
                      Join Google Meet
                    </a>
                  </td>
                </tr>
              </table>

              <p style="margin:0;font-size:13px;line-height:1.6;color:#64748B;">
                Please join 2–3 minutes early. If you have any video titles, scripts, or thumbnails you want us to review, simply reply to this email.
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

    const text = [
      `Hi ${creatorName},`,
      '',
      customMessage.trim(),
      '',
      `Session Details:`,
      `- Plan: ${planTitle} (${planDuration})`,
      `- Date: ${preferredDate}`,
      `- Time: ${preferredTime}`,
      `- Google Meet Link: ${cleanMeetLink}`,
      '',
      `Please join 2-3 minutes early. Reply directly to this email if you need to share anything beforehand.`,
      '',
      `- Aryan & Team Kreatix`,
    ].join('\n');

    await transporter.sendMail({
      from: `Kreatix <${gmailUser}>`,
      to: email,
      replyTo: gmailUser,
      subject: `Google Meet Invite: ${planTitle} on ${preferredDate} (${preferredTime})`,
      text,
      html,
      attachments,
    });

    return Response.json({ sent: true });
  } catch (err) {
    console.error('Meet invite email error:', err?.message || err);
    return Response.json(
      { sent: false, error: err?.message || 'Failed to send Meet invite' },
      { status: 500 }
    );
  }
}
