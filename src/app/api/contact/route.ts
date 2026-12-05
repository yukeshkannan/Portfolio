import { NextResponse } from "next/server";
import { PORTFOLIO_CONFIG } from "@/data/portfolioConfig";

const BREVO_API_URL = "https://api.brevo.com/v3/smtp/email";
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export async function POST(request: Request) {
  try {
    const body = await request.json().catch(() => null);
    if (!body || typeof body !== "object") {
      return NextResponse.json({ error: "Invalid request payload." }, { status: 400 });
    }

    const name = typeof body.name === "string" ? body.name.trim() : "";
    const email = typeof body.email === "string" ? body.email.trim() : "";
    const message = typeof body.message === "string" ? body.message.trim() : "";

    if (!name || !email || !message) {
      return NextResponse.json(
        { error: "Please fill in your name, email, and message." },
        { status: 400 }
      );
    }

    if (name.length > 120 || email.length > 254 || message.length > 5000) {
      return NextResponse.json(
        { error: "Input exceeds maximum allowed length." },
        { status: 400 }
      );
    }

    if (!EMAIL_REGEX.test(email)) {
      return NextResponse.json(
        { error: "Please provide a valid email address." },
        { status: 400 }
      );
    }

    const apiKey = process.env.BREVO_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        { error: "Email delivery is not configured yet. Please email directly." },
        { status: 500 }
      );
    }

    const senderEmail = process.env.BREVO_SENDER_EMAIL || "yukesh785.in@gmail.com";
    const recipientEmail = process.env.BREVO_TO_EMAIL || PORTFOLIO_CONFIG.email;

    const safeName = escapeHtml(name);
    const safeEmail = escapeHtml(email);
    const safeMessage = escapeHtml(message).replace(/\n/g, "<br />");

    const brevoResponse = await fetch(BREVO_API_URL, {
      method: "POST",
      headers: {
        "api-key": apiKey,
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        sender: {
          name: `${PORTFOLIO_CONFIG.name} Portfolio`,
          email: senderEmail,
        },
        to: [
          {
            email: recipientEmail,
            name: PORTFOLIO_CONFIG.fullName,
          },
        ],
        replyTo: {
          email,
          name,
        },
        subject: `Portfolio Inquiry from ${name}`,
        textContent: `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`,
        htmlContent: `
          <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; color: #18181b; max-width: 600px; line-height: 1.6;">
            <h2 style="margin: 0 0 16px; font-size: 18px; color: #09090b;">New Portfolio Inquiry</h2>
            <p style="margin: 0 0 8px;"><strong>Name:</strong> ${safeName}</p>
            <p style="margin: 0 0 16px;"><strong>Email:</strong> <a href="mailto:${safeEmail}">${safeEmail}</a></p>
            <div style="padding: 16px; background: #f4f4f5; border-radius: 8px; color: #18181b;">
              ${safeMessage}
            </div>
          </div>
        `,
      }),
    });

    if (!brevoResponse.ok) {
      const errText = await brevoResponse.text().catch(() => "");
      console.error("Brevo API error:", brevoResponse.status, errText);
      return NextResponse.json(
        { error: "Unable to send email right now. Please try emailing directly." },
        { status: 502 }
      );
    }

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("Contact route error:", err);
    return NextResponse.json(
      { error: "Unexpected server error while sending message." },
      { status: 500 }
    );
  }
}
