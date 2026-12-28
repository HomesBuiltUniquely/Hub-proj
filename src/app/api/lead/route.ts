import { NextResponse } from "next/server";

// Receives every form on the site (quote, visit, franchise, offer pop-up) and passes the lead on.
//
// Where leads go: set LEAD_WEBHOOK_URL in the hosting settings to your CRM's (or Zapier/Make's) HTTPS address.
// The lead is sent there as JSON. Without it, leads are only written to the server log, so set it before go-live.

export const dynamic = "force-dynamic";

const FIELDS = ["form-name", "source", "page", "name", "phone", "email", "pincode", "budget", "home", "centre", "model", "state", "city", "message", "date", "time", "whatsapp"];
const MAX_LENGTH = 300;

// Simple limit: 8 leads per 10 minutes from one address. (Kept in memory; use the host's rate limiting as well.)
const WINDOW_MS = 10 * 60 * 1000;
const LIMIT = 8;
const hits = new Map<string, number[]>();
function tooMany(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > LIMIT;
}

const clean = (value: FormDataEntryValue | null) =>
  String(value ?? "")
    .replace(/[\u0000-\u001f\u007f<>]/g, " ")
    .trim()
    .slice(0, MAX_LENGTH);

export async function POST(request: Request) {
  // Only accept forms sent from this site.
  const origin = request.headers.get("origin");
  const host = request.headers.get("host");
  if (origin && host && new URL(origin).host !== host) return NextResponse.json({ ok: false }, { status: 403 });

  const ip = (request.headers.get("x-forwarded-for") ?? "unknown").split(",")[0].trim();
  if (tooMany(ip)) return NextResponse.json({ ok: false, error: "Too many requests" }, { status: 429 });

  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return NextResponse.json({ ok: false, error: "Bad request" }, { status: 400 });
  }

  // Spam robots fill the hidden field. Answer "ok" so they do not retry, and drop the lead.
  if (clean(form.get("bot-field"))) return NextResponse.json({ ok: true });

  const lead: Record<string, string> = {};
  for (const field of FIELDS) {
    const value = clean(form.get(field));
    if (value) lead[field] = value;
  }

  // The same checks as in the browser, repeated here because browser checks can be bypassed.
  const phone = (lead.phone ?? "").replace(/[\s\-()]/g, "").replace(/^(\+?91|0)/, "");
  if (!lead.name || lead.name.length < 2) return NextResponse.json({ ok: false, error: "Name is required" }, { status: 422 });
  if (!/^[6-9]\d{9}$/.test(phone)) return NextResponse.json({ ok: false, error: "Enter a valid 10-digit mobile number" }, { status: 422 });
  if (lead.email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(lead.email)) return NextResponse.json({ ok: false, error: "Enter a valid email" }, { status: 422 });
  if (lead.pincode && !/^56\d{4}$/.test(lead.pincode)) return NextResponse.json({ ok: false, error: "Enter a Bengaluru pincode" }, { status: 422 });
  lead.phone = phone;
  lead.receivedAt = new Date().toISOString();

  const webhook = process.env.LEAD_WEBHOOK_URL;
  if (!webhook) {
    console.warn("LEAD_WEBHOOK_URL is not set. Lead received but not forwarded:", lead["form-name"], lead.page);
    return NextResponse.json({ ok: true });
  }
  try {
    const response = await fetch(webhook, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(lead) });
    if (!response.ok) throw new Error(`CRM answered ${response.status}`);
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Lead could not be forwarded:", error);
    return NextResponse.json({ ok: false, error: "Could not save your details" }, { status: 502 });
  }
}
