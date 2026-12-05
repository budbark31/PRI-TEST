import type { Metadata } from "next";
import Link from "next/link";
import Stripe from "stripe";

export const metadata: Metadata = {
  title: "Inspection Booked",
  robots: { index: false },
};

export const dynamic = "force-dynamic";

async function lookupSession(sessionId: string) {
  const key = process.env.STRIPE_SECRET_KEY;
  if (!key) return null;
  try {
    const session = await new Stripe(key).checkout.sessions.retrieve(sessionId);
    if (session.payment_status !== "paid") return null;
    return { requestId: session.metadata?.request_id ?? session.client_reference_id ?? "", email: session.customer_details?.email ?? "" };
  } catch {
    return null;
  }
}

export default async function InspectionThanksPage({
  searchParams,
}: {
  searchParams: Promise<{ session_id?: string; demo?: string; ref?: string }>;
}) {
  const params = await searchParams;
  const demo = params.demo === "1";
  const paid = params.session_id ? await lookupSession(params.session_id) : null;
  const requestId = paid?.requestId || (demo ? params.ref : "");

  return (
    <main className="bg-white min-h-[60vh]">
      <div className="max-w-2xl mx-auto px-4 py-20 text-center">
        {demo && (
          <p className="mb-8 border-2 border-dashed border-orange-500 bg-orange-50 p-4 text-sm font-semibold text-slate-900">
            Preview only: online payment isn&apos;t connected yet, so this skipped the Stripe checkout and no request was sent.
          </p>
        )}
        {paid || demo ? (
          <>
            <h1 className="text-3xl md:text-4xl font-black text-slate-900 uppercase tracking-tight">You&apos;re Booked</h1>
            <p className="mt-4 text-lg text-gray-700">
              Thanks! Your payment went through and your signed request is on its way to us. We&apos;ll reach out shortly to confirm the details.
            </p>
            {requestId && (
              <p className="mt-6 inline-block border-2 border-slate-900 px-4 py-2 font-bold text-slate-900">
                Request # {requestId}
              </p>
            )}
            {paid?.email && <p className="mt-4 text-sm text-gray-500">A receipt was sent to {paid.email}.</p>}
          </>
        ) : (
          <>
            <h1 className="text-3xl font-black text-slate-900 uppercase tracking-tight">We couldn&apos;t confirm your payment</h1>
            <p className="mt-4 text-lg text-gray-700">
              If you were charged, don&apos;t worry. Call or text us at{" "}
              <a href="tel:6105074832" className="font-bold underline">610-507-4832</a> and we&apos;ll sort it out.
            </p>
          </>
        )}
        <div className="mt-10">
          <Link href="/" className="font-bold uppercase tracking-widest text-sm text-slate-900 underline">Back to inventory</Link>
        </div>
      </div>
    </main>
  );
}
