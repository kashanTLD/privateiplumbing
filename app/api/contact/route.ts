import { NextResponse } from "next/server";
import { Resend } from "resend";
import { site } from "@/content/site";

type ContactPayload = {
  name?: string;
  phone?: string;
  email?: string;
  city?: string;
  service?: string;
  message?: string;
};

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const phonePattern = /^[\d\s()+.-]{7,}$/;

function clean(value: unknown, max = 500) {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, max);
}

function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function buildIntakeEmail(fields: {
  name: string;
  phone: string;
  email: string;
  city: string;
  service: string;
  message: string;
}) {
  const rows = [
    ["Name", fields.name],
    ["Phone", fields.phone],
    ["Email", fields.email],
    ["City", fields.city || "—"],
    ["Service", fields.service || "—"],
  ]
    .map(
      ([label, value]) =>
        `<tr>
          <td style="padding:8px 12px;border-bottom:1px solid #e5e5e5;color:#666;width:120px;font:12px/1.4 ui-monospace,monospace;text-transform:uppercase;letter-spacing:0.08em;">${label}</td>
          <td style="padding:8px 12px;border-bottom:1px solid #e5e5e5;color:#111;font:14px/1.5 system-ui,sans-serif;">${escapeHtml(value)}</td>
        </tr>`,
    )
    .join("");

  return `
    <div style="margin:0;padding:24px;background:#f4f4f4;">
      <div style="max-width:560px;margin:0 auto;background:#fff;border:1px solid #ddd;">
        <div style="padding:20px 24px;border-bottom:2px solid #c9a227;">
          <p style="margin:0;font:11px/1.4 ui-monospace,monospace;letter-spacing:0.18em;text-transform:uppercase;color:#c9a227;">New service request</p>
          <h1 style="margin:8px 0 0;font:700 22px/1.2 system-ui,sans-serif;color:#111;">${escapeHtml(site.name)}</h1>
        </div>
        <table style="width:100%;border-collapse:collapse;">${rows}</table>
        <div style="padding:16px 24px 24px;">
          <p style="margin:0 0 8px;font:11px/1.4 ui-monospace,monospace;letter-spacing:0.18em;text-transform:uppercase;color:#666;">Message</p>
          <p style="margin:0;white-space:pre-wrap;font:14px/1.6 system-ui,sans-serif;color:#111;">${escapeHtml(fields.message)}</p>
        </div>
      </div>
    </div>
  `;
}

export async function POST(request: Request) {
  let body: ContactPayload;

  try {
    body = (await request.json()) as ContactPayload;
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }

  const name = clean(body.name, 120);
  const phone = clean(body.phone, 40);
  const email = clean(body.email, 160);
  const city = clean(body.city, 120);
  const service = clean(body.service, 120);
  const message = clean(body.message, 4000);

  if (!name || !phonePattern.test(phone) || !emailPattern.test(email) || message.length < 8) {
    return NextResponse.json(
      { ok: false, error: "Please complete the required fields." },
      { status: 400 },
    );
  }

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL;

  if (!apiKey || !to || !from) {
    console.error(
      "[contact] Missing RESEND_API_KEY, CONTACT_TO_EMAIL, or CONTACT_FROM_EMAIL.",
    );
    return NextResponse.json(
      { ok: false, error: "Contact delivery is not configured." },
      { status: 500 },
    );
  }

  const resend = new Resend(apiKey);
  const subjectService = service || "General inquiry";
  const { error } = await resend.emails.send({
    from,
    to: [to],
    replyTo: email,
    subject: `Service request · ${name} · ${subjectService}`,
    html: buildIntakeEmail({ name, phone, email, city, service, message }),
    text: [
      `New service request — ${site.name}`,
      "",
      `Name: ${name}`,
      `Phone: ${phone}`,
      `Email: ${email}`,
      `City: ${city || "—"}`,
      `Service: ${service || "—"}`,
      "",
      "Message:",
      message,
    ].join("\n"),
  });

  if (error) {
    console.error("[contact] Resend error:", error);
    return NextResponse.json(
      { ok: false, error: "Unable to send your request right now." },
      { status: 502 },
    );
  }

  return NextResponse.json({ ok: true });
}
