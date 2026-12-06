import type { Metadata } from "next";
import InspectionBookingForm from "@/app/components/InspectionBookingForm";
import { DEFAULT_OG_IMAGE, SITE_NAME, buildAbsoluteUrl } from "@/app/lib/site";
import {
  INSPECTION_INCLUDES,
  INSPECTION_PRICE_CENTS,
  INSPECTION_STEPS,
  INSPECTION_USES,
  formatPrice,
} from "@/app/lib/inspections";

const description =
  "Buying a truck or equipment long distance? Penn Rock inspects it in person for you at auctions, private sales and dealers. Book, sign and pay online.";

export const metadata: Metadata = {
  title: "Remote Inspections",
  description,
  alternates: { canonical: "/inspections" },
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    title: "Remote Truck & Equipment Inspections | Penn Rock Industries",
    description,
    url: buildAbsoluteUrl("/inspections"),
    images: [DEFAULT_OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: "Remote Truck & Equipment Inspections | Penn Rock Industries",
    description,
    images: [DEFAULT_OG_IMAGE],
  },
};

export default async function InspectionsPage({
  searchParams,
}: {
  searchParams: Promise<{ canceled?: string }>;
}) {
  const { canceled } = await searchParams;

  return (
    <main className="bg-white min-h-screen">
      {/* HERO */}
      <div className="bg-slate-900 text-white py-20 px-4 text-center border-b border-slate-800">
        <p className="text-xs sm:text-sm font-bold uppercase tracking-[0.3em] text-orange-400 mb-4">Third-Party Inspections</p>
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold uppercase tracking-wide mb-4">
          Remote Truck &amp; Equipment Inspections
        </h1>
        <p className="text-xl text-slate-300 max-w-2xl mx-auto font-medium">
          Buying long distance? We go see it in person, so you can buy with confidence without leaving home.
        </p>
        <a
          href="#book"
          className="mt-8 inline-block bg-orange-500 hover:bg-orange-600 text-white border-2 border-white font-bold uppercase tracking-widest text-sm py-4 px-8 rounded-none transition-colors"
        >
          Book an Inspection: {formatPrice(INSPECTION_PRICE_CENTS)}
        </a>
      </div>

      <div className="max-w-5xl mx-auto px-4 py-16 space-y-16">
        {/* WHO IT'S FOR */}
        <section>
          <h2 className="text-3xl md:text-4xl font-black text-slate-900 tracking-tight text-center">
            Your Eyes on the Ground
          </h2>
          <p className="mt-4 text-lg text-gray-700 text-center max-w-3xl mx-auto">
            We handle physical, in-person inspections of trucks and equipment for buyers who can&apos;t be there. Anything a long-distance buyer needs to complete their purchase, we take care of.
          </p>
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {INSPECTION_USES.map((item) => (
              <div key={item.title} className="bg-white border-2 border-slate-900 rounded-none p-6 hover:shadow-[4px_4px_0_#0f172a] transition-shadow">
                <h3 className="text-xl font-bold text-slate-900 uppercase tracking-wide">{item.title}</h3>
                <p className="mt-3 text-gray-700 leading-relaxed">{item.body}</p>
              </div>
            ))}
          </div>
        </section>

        {/* WHAT'S INCLUDED */}
        <section className="bg-white border-2 border-slate-900 rounded-none p-8 md:p-12">
          <h2 className="text-2xl font-bold text-gray-900 uppercase tracking-wide border-b border-gray-100 pb-6 mb-8">
            What&apos;s Included
          </h2>
          <ul className="space-y-4">
            {INSPECTION_INCLUDES.map((item) => (
              <li key={item} className="flex items-start gap-4">
                <span className="mt-2 flex-shrink-0 h-2 w-2 rounded-none bg-orange-500"></span>
                <span className="text-lg text-gray-700 font-medium">{item}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* HOW IT WORKS */}
        <section>
          <h2 className="text-3xl md:text-4xl font-black text-slate-900 tracking-tight text-center">How It Works</h2>
          <ol className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
            {INSPECTION_STEPS.map((step, i) => (
              <li key={step.title} className="border-2 border-slate-900 p-6">
                <span className="inline-flex h-10 w-10 items-center justify-center bg-slate-900 text-white font-black text-lg">{i + 1}</span>
                <h3 className="mt-4 text-xl font-bold text-slate-900 uppercase tracking-wide">{step.title}</h3>
                <p className="mt-2 text-gray-700 leading-relaxed">{step.body}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* BOOKING */}
        <section id="book" className="scroll-mt-28">
          <h2 className="text-3xl md:text-4xl font-black text-slate-900 tracking-tight text-center">Book an Inspection</h2>
          <p className="mt-4 mb-10 text-lg text-gray-700 text-center max-w-2xl mx-auto">
            Takes about five minutes. Payment is due in advance, and we get to work as soon as it goes through.
          </p>
          <div className="max-w-3xl mx-auto">
            <InspectionBookingForm canceled={canceled === "1"} />
          </div>
        </section>

        <p className="text-center text-gray-700">
          Questions first? Call or text <a href="tel:6105074832" className="font-bold text-slate-900 underline">610-507-4832</a>.
        </p>
      </div>
    </main>
  );
}
