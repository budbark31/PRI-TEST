import { NextResponse } from "next/server";
import Stripe from "stripe";
import {
  AGREEMENT_VERSION,
  INSPECTION_PRICE_CENTS,
  INSPECTION_SERVICE_NAME,
} from "@/app/lib/inspections";
import { newRequestId, parseInspectionRequest } from "@/app/lib/inspectionRequest";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// Creates a Stripe Checkout session holding the request details and the signed agreement record.
// Penn Rock is notified only after payment, by the Stripe webhook (app/api/stripe/webhook).
export async function POST(req: Request) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  const { data, error } = parseInspectionRequest(body);
  if (!data) return NextResponse.json({ error }, { status: 400 });

  const requestId = newRequestId();
  const signedAt = new Date().toISOString();
  const signerIp =
    req.headers.get("x-nf-client-connection-ip") ||
    req.headers.get("x-forwarded-for")?.split(",")[0].trim() ||
    "unknown";

  const secretKey = process.env.STRIPE_SECRET_KEY;
  if (!secretKey) {
    // Preview mode: payments aren't connected, so skip Stripe and don't notify anyone.
    return NextResponse.json({ demo: true, requestId });
  }

  // Send the buyer back to whichever site they booked on (live site or a preview).
  const base = new URL(req.url).origin;

  const stripe = new Stripe(secretKey);
  const session = await stripe.checkout.sessions.create({
    mode: "payment",
    customer_email: data.client_email,
    client_reference_id: requestId,
    line_items: [
      {
        quantity: 1,
        price_data: {
          currency: "usd",
          unit_amount: INSPECTION_PRICE_CENTS,
          product_data: {
            name: INSPECTION_SERVICE_NAME,
            description: data.year_make_model,
          },
        },
      },
    ],
    metadata: {
      kind: "inspection",
      request_id: requestId,
      ...data,
      agreement_version: AGREEMENT_VERSION,
      signed_at: signedAt,
      signer_ip: signerIp,
    },
    payment_intent_data: {
      description: `${INSPECTION_SERVICE_NAME} ${requestId}`,
      metadata: { request_id: requestId },
    },
    success_url: `${base}/inspections/thanks?session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${base}/inspections?canceled=1#book`,
  });

  return NextResponse.json({ url: session.url, requestId });
}
