import { NextResponse } from "next/server";
import { validateEnquiry, type Enquiry } from "@/lib/enquiry";

/**
 * POST /api/enquiry
 * Validates a project enquiry and delivers it through every configured
 * provider (Resend, SMTP, webhook). Configure in .env.local — see .env.example.
 * With nothing configured it answers 503 so the visitor is told honestly
 * and offered direct contact options — it never pretends to succeed.
 */

export const runtime = "nodejs";

/* Basic in-memory rate limit: 5 enquiries / 10 minutes / IP (per server instance). */
const hits = new Map<string, number[]>();
const WINDOW = 10 * 60 * 1000;
function limited(ip: string) {
  const now = Date.now();
  const list = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW);
  list.push(now);
  hits.set(ip, list);
  return list.length > 5;
}

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

function render(e: Enquiry) {
  const rows: [string, string][] = [
    ["Name", e.name],
    ["Phone", e.phone],
    ["Email", e.email],
    ["Project type", e.projectType],
    ["Location", e.location],
    ["Approx. budget", e.budget || "Not specified"],
  ];
  const text = `New project enquiry — A&N Establishments website\n\n${rows.map(([k, v]) => `${k}: ${v}`).join("\n")}\n\nRequirements:\n${e.message}\n`;
  const html = `<div style="font-family:Georgia,serif;color:#171717;max-width:620px">
  <p style="font:11px/1.4 Arial,sans-serif;letter-spacing:.3em;text-transform:uppercase;color:#7a6142">New project enquiry</p>
  <h1 style="font-weight:400;font-size:26px;margin:4px 0 20px">${esc(e.projectType)} — ${esc(e.location)}</h1>
  <table style="border-collapse:collapse;width:100%;font:14px Arial,sans-serif">${rows
    .map(([k, v]) => `<tr><td style="padding:8px 0;border-bottom:1px solid #e5e5e4;color:#6b6b6b;width:160px">${k}</td><td style="padding:8px 0;border-bottom:1px solid #e5e5e4">${esc(v)}</td></tr>`)
    .join("")}</table>
  <p style="font:11px Arial,sans-serif;letter-spacing:.3em;text-transform:uppercase;color:#7a6142;margin-top:24px">Requirements</p>
  <p style="font:15px/1.6 Arial,sans-serif;white-space:pre-wrap">${esc(e.message)}</p></div>`;
  return { subject: `Project enquiry: ${e.projectType} — ${e.name}`, text, html };
}

async function viaResend(e: Enquiry) {
  const key = process.env.RESEND_API_KEY;
  if (!key) return null;
  const { subject, text, html } = render(e);
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: process.env.ENQUIRY_FROM_EMAIL || "A&N Establishments <onboarding@resend.dev>",
      to: [process.env.ENQUIRY_TO_EMAIL || "aandnestablishments@gmail.com"],
      reply_to: e.email,
      subject,
      text,
      html,
    }),
  });
  if (!res.ok) throw new Error(`Resend responded ${res.status}: ${await res.text()}`);
  return "resend";
}

async function viaSmtp(e: Enquiry) {
  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS } = process.env;
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS) return null;
  const nodemailer = await import("nodemailer");
  const port = Number(SMTP_PORT || 465);
  const transport = nodemailer.createTransport({ host: SMTP_HOST, port, secure: port === 465, auth: { user: SMTP_USER, pass: SMTP_PASS } });
  const { subject, text, html } = render(e);
  await transport.sendMail({
    from: process.env.ENQUIRY_FROM_EMAIL || SMTP_USER,
    to: process.env.ENQUIRY_TO_EMAIL || "aandnestablishments@gmail.com",
    replyTo: e.email,
    subject,
    text,
    html,
  });
  return "smtp";
}

async function viaWebhook(e: Enquiry) {
  const url = process.env.ENQUIRY_WEBHOOK_URL;
  if (!url) return null;
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ ...e, source: "website", submittedAt: new Date().toISOString() }),
  });
  if (!res.ok) throw new Error(`Webhook responded ${res.status}`);
  return "webhook";
}

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "invalid_request", message: "The request could not be read." }, { status: 400 });
  }

  // Honeypot: real visitors never fill this hidden field
  if (typeof body.website === "string" && body.website.trim() !== "") return NextResponse.json({ ok: true });

  const ip = req.headers.get("x-forwarded-for")?.split(",")[0].trim() || req.headers.get("x-real-ip") || "local";
  if (limited(ip)) {
    return NextResponse.json({ ok: false, error: "rate_limited", message: "Too many enquiries in a short time. Please call or WhatsApp us instead." }, { status: 429 });
  }

  const { data, errors } = validateEnquiry(body);
  if (Object.keys(errors).length) return NextResponse.json({ ok: false, error: "validation", errors }, { status: 422 });

  const providers = [viaResend, viaSmtp, viaWebhook];
  const results = await Promise.allSettled(providers.map((p) => p(data)));
  const delivered = results.filter((r) => r.status === "fulfilled" && r.value).map((r) => (r as PromiseFulfilledResult<string>).value);
  const failures = results.filter((r): r is PromiseRejectedResult => r.status === "rejected");
  failures.forEach((f) => console.error("[enquiry] delivery failed:", f.reason));

  if (delivered.length) return NextResponse.json({ ok: true });

  if (!failures.length) {
    console.warn("[enquiry] No delivery provider configured. Set RESEND_API_KEY, SMTP_* or ENQUIRY_WEBHOOK_URL — see .env.example.");
    return NextResponse.json(
      { ok: false, error: "not_configured", message: "Online enquiries are not connected yet. Please call, email or WhatsApp us directly." },
      { status: 503 }
    );
  }
  return NextResponse.json({ ok: false, error: "delivery_failed", message: "We couldn't send your enquiry just now. Please try again or contact us directly." }, { status: 502 });
}
