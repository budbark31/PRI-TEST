import { NextResponse } from "next/server";
import Stripe from "stripe";
import { INSPECTION_FIELDS } from "@/app/lib/inspectionRequest";
import { formatPrice } from "@/app/lib/inspections";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// Stripe calls this after a remote inspection is paid for. It files the paid request as a
// Netlify Forms submission ("inspection-request"), which emails Penn Rock and keeps a record
// of the signed agreement under Forms in the Netlify dashboard.
export async function POST(req: Request) {
  const secretKey = process.env.STRIPE_SECRET_KEY;
  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;
  if (!secretKey || !webhookSecret) {
    return NextResponse.json({ error: "Payments are not configured." }, { status: 503 });
  }

  const stripe = new Stripe(secretKey);
  const signature = req.headers.get("stripe-signature");
  const payload = await req.text();

  let event: Stripe.Event;
  try {
    event = stripe.webhooks.constructEvent(payload, signature ?? "", webhookSecret);
  } catch {
    return NextResponse.json({ error: "Invalid signature." }, { status: 400 });
  }

  if (event.type !== "checkout.session.completed") {
    return NextResponse.json({ received: true });
  }

  const session = event.data.object as Stripe.Checkout.Session;
  const meta = session.metadata ?? {};
  if (meta.kind !== "inspection" || session.payment_status !== "paid") {
    return NextResponse.json({ received: true });
  }

  const fields: Record<string, string> = {
    "form-name": "inspection-request",
    request_id: meta.request_id ?? "",
    payment: `PAID ${formatPrice(session.amount_total ?? 0)} (Stripe ${session.payment_intent ?? session.id})`,
  };
  for (const [key] of INSPECTION_FIELDS) fields[key] = meta[key] ?? "";
  fields.agreement_version = meta.agreement_version ?? "";
  fields.signed_at = meta.signed_at ?? "";
  fields.signer_ip = meta.signer_ip ?? "";

  const res = await fetch(new URL("/__forms.html", req.url), {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams(fields).toString(),
  });

  if (!res.ok) {
    // A non-2xx makes Stripe retry the webhook later.
    console.error("Inspection request form submit failed", res.status);
    return NextResponse.json({ error: "Could not record request." }, { status: 502 });
  }

  return NextResponse.json({ received: true });
}
