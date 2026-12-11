
import { NextResponse } from "next/server";

function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

export const runtime = "nodejs";

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const name =
      typeof body.name === "string"
        ? body.name.trim()
        : "";

    const email =
      typeof body.email === "string"
        ? body.email.trim()
        : "";

    const message =
      typeof body.message === "string"
        ? body.message.trim()
        : "";

    if (name.length < 2 || name.length > 80) {
      return NextResponse.json(
        {
          error: "Name must be between 2 and 80 characters.",
        },
        { status: 400 }
      );
    }

    if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
      email.length > 254
    ) {
      return NextResponse.json(
        {
          error: "Please provide a valid email address.",
        },
        { status: 400 }
      );
    }

    if (message.length < 10 || message.length > 2000) {
      return NextResponse.json(
        {
          error: "Message must be between 10 and 2,000 characters.",
        },
        { status: 400 }
      );
    }

    // Honeypot: bots suelen rellenar este campo oculto.
    if (typeof body.company === "string" && body.company.trim() !== "") {
      return NextResponse.json(
        { ok: true, message: "Thanks! Your message was sent." },
        { status: 200 }
      );
    }

    const apiKey = process.env.RESEND_API_KEY;
    const recipient =
      process.env.CONTACT_TO_EMAIL ?? "andrecalvarado2704@gmail.com";
    const from =
      process.env.CONTACT_FROM_EMAIL ??
      "Portfolio Contact <onboarding@resend.dev>";
    const safeName = name.replace(/[\r\n]+/g, " ");
    const safeMessageHtml = escapeHtml(message).replaceAll("\n", "<br />");
    const subject = `New portfolio message from ${safeName}`;
    const text = `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`;
    const html = `<p><strong>Name:</strong> ${escapeHtml(name)}</p><p><strong>Email:</strong> ${escapeHtml(email)}</p><p><strong>Message:</strong></p><p>${safeMessageHtml}</p>`;

    if (!apiKey) {
      const smtpHost = process.env.SMTP_HOST;
      const smtpUser = process.env.SMTP_USER;
      const smtpPass = process.env.SMTP_PASS;

      if (!smtpHost || !smtpUser || !smtpPass) {
        return NextResponse.json(
          {
            error:
              "Email service is not configured yet. Please write to me directly instead.",
          },
          { status: 503 }
        );
      }

      try {
        const nodemailer = (await import("nodemailer")).default;
        const smtpPort = Number(process.env.SMTP_PORT ?? 587);
        const transporter = nodemailer.createTransport({
          host: smtpHost,
          port: smtpPort,
          secure: smtpPort === 465,
          auth: { user: smtpUser, pass: smtpPass },
        });
        await transporter.sendMail({
          from: process.env.SMTP_FROM ?? smtpUser,
          to: recipient,
          replyTo: email,
          subject,
          text,
          html,
        });
        return NextResponse.json(
          {
            ok: true,
            message: "Thanks! Your message was sent. I'll get back to you soon.",
          },
          { status: 200 }
        );
      } catch {
        return NextResponse.json(
          { error: "Could not send the message right now. Please try again later." },
          { status: 502 }
        );
      }
    }

    let resendResponse: Response;
    try {
      resendResponse = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${apiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from,
          to: [recipient],
          replyTo: email,
          subject,
          text,
          html,
        }),
      });
    } catch {
      return NextResponse.json(
        { error: "Could not send the message right now. Please try again later." },
        { status: 502 }
      );
    }

    if (!resendResponse.ok) {
      return NextResponse.json(
        { error: "Could not send the message right now. Please try again later." },
        { status: 502 }
      );
    }

    return NextResponse.json(
      {
        ok: true,
        message: "Thanks! Your message was sent. I'll get back to you soon.",
      },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      {
        error: "Invalid request. Please try again.",
      },
      { status: 400 }
    );
  }
}
