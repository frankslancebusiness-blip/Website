import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';
import { z } from 'zod';

const enquirySchema = z.object({
  name: z.string().trim().min(2, 'Please enter your name').max(120),
  phone: z
    .string()
    .trim()
    .regex(/^[+0-9() .-]{7,20}$/, 'Please enter a valid phone number'),
  email: z.string().trim().email('Please enter a valid email address').max(160),
  property: z.string().trim().min(1, 'Please select a property type').max(80),
  pest: z.string().trim().min(1, 'Please select a pest concern').max(80),
  state: z.string().trim().min(2, 'Please select your state').max(100),
  city: z.string().trim().min(2, 'Please enter your city or area').max(160),
  pincode: z
    .string()
    .trim()
    .regex(/^[1-9][0-9]{5}$/, 'Please enter a valid 6-digit pincode'),
  date: z.string().trim().max(40).optional().default(''),
  message: z.string().trim().max(2000).optional().default(''),
});

function escapeHtml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

export async function POST(req: Request) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: 'Invalid request body.' }, { status: 400 });
  }

  const parsed = enquirySchema.safeParse(body);
  if (!parsed.success) {
    const firstIssue =
      parsed.error.issues[0]?.message ?? 'Please check the required fields.';
    return NextResponse.json({ error: firstIssue }, { status: 400 });
  }

  const { name, phone, email, property, pest, state, city, pincode, date, message } =
    parsed.data;
  const toEmail = process.env.ENQUIRY_TO_EMAIL || 'rajuupestcontrol@gmail.com';

  const rows: [string, string][] = [
    ['Name', name],
    ['Phone', phone],
    ['Email', email],
    ['Property type', property],
    ['Pest concern', pest],
    ['State', state],
    ['City / Area', city],
    ['Pincode', pincode],
    ['Preferred date', date || 'Not specified'],
    ['Notes', message || 'None'],
  ];

  const htmlRows = rows
    .map(
      ([label, val]) =>
        `<tr><td style="padding:8px 12px;border:1px solid #e1e2d8;font-weight:600;color:#17382b;width:150px;">${escapeHtml(
          label
        )}</td><td style="padding:8px 12px;border:1px solid #e1e2d8;color:#20352d;white-space:pre-line;">${escapeHtml(
          val
        )}</td></tr>`
    )
    .join('');

  const subject = `New Inspection Request — ${pest} (${city}, ${state} - ${pincode})`;
  const html = `<div style="font-family:Arial,sans-serif;max-width:600px;color:#20352d;"><h2 style="color:#17382b;margin-bottom:12px;">New Inspection Request</h2><p style="margin-top:0;">Submitted via the Rajuu Pest Control Services website.</p><table style="border-collapse:collapse;width:100%;font-size:14px;">${htmlRows}</table></div>`;
  const text = `New Inspection Request — Rajuu Pest Control Services\n\n${rows
    .map(([label, val]) => `${label}: ${val}`)
    .join('\n')}`;

  const gmailUser = process.env.GMAIL_USER?.trim();
  const gmailPass = process.env.GMAIL_APP_PASSWORD?.replace(/\s+/g, '');

  if (gmailUser && gmailPass) {
    try {
      const transporter = nodemailer.createTransport({
        service: 'gmail',
        auth: {
          user: gmailUser,
          pass: gmailPass,
        },
      });

      const info = await transporter.sendMail({
        from: `Rajuu Pest Control Website <${gmailUser}>`,
        to: toEmail,
        replyTo: email,
        subject,
        html,
        text,
      });

      return NextResponse.json({ ok: true, id: info.messageId });
    } catch (err) {
      console.error('Gmail SMTP error:', err);
      return NextResponse.json(
        {
          error:
            'Unable to send email right now. Please call or WhatsApp +91 - 9791032252.',
        },
        { status: 502 }
      );
    }
  }

  const resendKey = process.env.RESEND_API_KEY?.trim();
  if (resendKey) {
    const fromEmail =
      process.env.RESEND_FROM_EMAIL || 'Rajuu Pest Control <onboarding@resend.dev>';
    const resendRes = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${resendKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        reply_to: email,
        subject,
        html,
        text,
      }),
    });

    if (!resendRes.ok) {
      const errText = await resendRes.text().catch(() => '');
      console.error('Resend API error:', resendRes.status, errText);
      return NextResponse.json(
        {
          error:
            'Unable to send email right now. Please call or WhatsApp +91 - 9791032252.',
        },
        { status: 502 }
      );
    }

    const result = (await resendRes.json().catch(() => ({}))) as { id?: string };
    return NextResponse.json({ ok: true, id: result.id ?? null });
  }

  return NextResponse.json(
    {
      error:
        'Email service is not configured yet. Add GMAIL_USER and GMAIL_APP_PASSWORD to .env.local.',
    },
    { status: 503 }
  );
}
