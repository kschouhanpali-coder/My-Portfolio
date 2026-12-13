import { NextRequest, NextResponse } from "next/server";
import { PROFILE } from "@/data/portfolio";

interface ContactBody {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(req: NextRequest) {
  let body: ContactBody;
  try {
    body = (await req.json()) as ContactBody;
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request payload." },
      { status: 400 }
    );
  }

  const name = (body.name ?? "").trim();
  const email = (body.email ?? "").trim();
  const subject = (body.subject ?? "").trim();
  const message = (body.message ?? "").trim();

  if (name.length < 2 || !EMAIL_RE.test(email) || subject.length < 2 || message.length < 10) {
    return NextResponse.json(
      {
        ok: false,
        error:
          "Please fill out your name, a valid email, a subject, and a message (at least 10 characters).",
      },
      { status: 400 }
    );
  }

  const mailtoUrl = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
    `[Portfolio] ${subject}`
  )}&body=${encodeURIComponent(
    `Name: ${name}\nEmail: ${email}\n\n${message}`
  )}`;

  const resendKey = process.env.RESEND_API_KEY;
  const toEmail = process.env.CONTACT_TO_EMAIL || PROFILE.email;

  if (resendKey) {
    try {
      const resendRes = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from:
            process.env.RESEND_FROM_EMAIL ||
            "Portfolio Contact <onboarding@resend.dev>",
          to: [toEmail],
          reply_to: email,
          subject: `[Portfolio] ${subject}`,
          text: `New message from ${name} (${email})\n\nSubject: ${subject}\n\n${message}`,
        }),
      });

      if (resendRes.ok) {
        return NextResponse.json({
          ok: true,
          mode: "email_sent",
          message: "Your message has been delivered directly to Kritesh.",
        });
      }
    } catch {
      // Fall through cleanly to mailto fallback
    }
  }

  return NextResponse.json({
    ok: true,
    mode: "mailto_fallback",
    mailtoUrl,
    message:
      "Email service credentials are not configured on this deployment; opening your mail client with the formatted message.",
  });
}
