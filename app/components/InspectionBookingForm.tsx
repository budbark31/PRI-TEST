"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  AGREEMENT_SECTIONS,
  EQUIPMENT_TYPES,
  INSPECTION_PRICE_CENTS,
  PURCHASE_TYPES,
  formatPrice,
} from "@/app/lib/inspections";

type Status = "idle" | "sending" | "error";

const inputClasses =
  "w-full border-2 border-slate-900 bg-white px-3 py-2 text-base text-slate-900 rounded-none focus:outline-none focus:ring-2 focus:ring-orange-500";
const labelClasses = "block text-xs font-bold uppercase tracking-widest text-slate-900 mb-1";
const sectionTitle = "text-lg font-black uppercase tracking-wide text-slate-900 border-b-2 border-slate-900 pb-2 mb-4";

function Field({
  id,
  label,
  optional,
  children,
}: {
  id: string;
  label: string;
  optional?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label className={labelClasses} htmlFor={id}>
        {label}
        {optional && <span className="ml-1 font-medium normal-case tracking-normal text-gray-500">(optional)</span>}
      </label>
      {children}
    </div>
  );
}

export default function InspectionBookingForm({ canceled }: { canceled?: boolean }) {
  const router = useRouter();
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");
  const today = new Date().toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const payload: Record<string, string | boolean> = {};
    form.forEach((value, key) => {
      payload[key] = String(value);
    });
    payload.agree = form.get("agree") === "on";

    setStatus("sending");
    setError("");
    try {
      const res = await fetch("/api/inspections/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Something went wrong.");
      if (data.demo) {
        router.push(`/inspections/thanks?demo=1&ref=${encodeURIComponent(data.requestId)}`);
        return;
      }
      window.location.href = data.url;
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
      setStatus("error");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-10">
      {canceled && (
        <p className="border-2 border-slate-900 bg-orange-50 p-4 text-sm font-semibold text-slate-900">
          Payment was canceled, so your request wasn&apos;t sent. You can try again below.
        </p>
      )}

      <fieldset>
        <legend className={sectionTitle}>1. Your Info</legend>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Field id="client_name" label="Full name">
            <input id="client_name" name="client_name" required autoComplete="name" className={inputClasses} />
          </Field>
          <Field id="client_phone" label="Phone">
            <input id="client_phone" name="client_phone" type="tel" required autoComplete="tel" className={inputClasses} />
          </Field>
          <div className="sm:col-span-2">
            <Field id="client_email" label="Email">
              <input id="client_email" name="client_email" type="email" required autoComplete="email" className={inputClasses} />
            </Field>
          </div>
        </div>
      </fieldset>

      <fieldset>
        <legend className={sectionTitle}>2. The Equipment</legend>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Field id="equipment_type" label="Equipment type">
            <select id="equipment_type" name="equipment_type" required defaultValue="" className={inputClasses}>
              <option value="" disabled>Choose one</option>
              {EQUIPMENT_TYPES.map((t) => <option key={t}>{t}</option>)}
            </select>
          </Field>
          <Field id="purchase_type" label="Buying from">
            <select id="purchase_type" name="purchase_type" required defaultValue="" className={inputClasses}>
              <option value="" disabled>Choose one</option>
              {PURCHASE_TYPES.map((t) => <option key={t}>{t}</option>)}
            </select>
          </Field>
          <Field id="year_make_model" label="Year, make & model">
            <input id="year_make_model" name="year_make_model" required placeholder="2019 Mack Granite" className={inputClasses} />
          </Field>
          <Field id="vin_serial" label="VIN or serial #" optional>
            <input id="vin_serial" name="vin_serial" className={inputClasses} />
          </Field>
          <div className="sm:col-span-2">
            <Field id="listing_url" label="Listing or auction link" optional>
              <input id="listing_url" name="listing_url" type="url" placeholder="https://" className={inputClasses} />
            </Field>
          </div>
          <div className="sm:col-span-2">
            <Field id="unit_location" label="Where is it? (address or city, state)">
              <input id="unit_location" name="unit_location" required className={inputClasses} />
            </Field>
          </div>
          <div className="sm:col-span-2">
            <Field id="seller_contact" label="Seller, dealer or auction contact (name & phone)">
              <input id="seller_contact" name="seller_contact" required className={inputClasses} />
            </Field>
          </div>
          <Field id="deadline" label="Needed by / auction date" optional>
            <input id="deadline" name="deadline" type="date" className={inputClasses} />
          </Field>
          <div className="sm:col-span-2">
            <Field id="notes" label="Anything we should look at closely?" optional>
              <textarea id="notes" name="notes" rows={3} maxLength={500} className={inputClasses} />
            </Field>
          </div>
        </div>
      </fieldset>

      <fieldset>
        <legend className={sectionTitle}>3. Service Agreement</legend>
        <div className="h-72 overflow-y-auto border-2 border-slate-900 bg-gray-50 p-4 text-sm leading-relaxed text-gray-700 space-y-3" tabIndex={0} aria-label="Service agreement">
          {AGREEMENT_SECTIONS.map((s) => (
            <div key={s.heading}>
              <p className="font-bold text-slate-900">{s.heading}</p>
              <p>{s.body}</p>
            </div>
          ))}
        </div>

        <label className="mt-4 flex items-start gap-3 text-sm text-slate-900">
          <input type="checkbox" name="agree" required className="mt-1 h-5 w-5 flex-shrink-0 accent-orange-500" />
          <span>I have read and agree to the Service Agreement, and I understand payment is due in full before the inspection.</span>
        </label>

        <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Field id="signature_name" label="Signature: type your full name">
            <input
              id="signature_name"
              name="signature_name"
              required
              minLength={3}
              autoComplete="name"
              className={`${inputClasses} font-serif italic text-xl`}
            />
          </Field>
          <div>
            <span className={labelClasses}>Date</span>
            <p className="border-2 border-gray-200 bg-gray-50 px-3 py-2 text-base text-slate-900">{today}</p>
          </div>
        </div>
      </fieldset>

      <div className="border-2 border-slate-900 bg-slate-900 p-6 text-white flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-slate-300">Due today</p>
          <p className="text-3xl font-black">{formatPrice(INSPECTION_PRICE_CENTS)}</p>
        </div>
        <button
          type="submit"
          disabled={status === "sending"}
          className="bg-orange-500 hover:bg-orange-600 disabled:opacity-60 text-white border-2 border-white font-bold uppercase tracking-widest text-sm py-4 px-8 rounded-none transition-colors"
        >
          {status === "sending" ? "One moment..." : "Sign & Continue to Payment"}
        </button>
      </div>
      {error && <p className="-mt-6 text-sm font-semibold text-red-700">{error}</p>}
      <p className="-mt-6 text-xs text-gray-500">Payments are processed securely by Stripe. Penn Rock never sees your card number.</p>
    </form>
  );
}
