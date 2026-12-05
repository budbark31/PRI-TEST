import { sanitizeText } from "@/app/lib/sanitize";

// Fields collected by the booking form, in the order they appear in Bryan's notification.
export const INSPECTION_FIELDS = [
  ["client_name", "Client name", true],
  ["client_email", "Client email", true],
  ["client_phone", "Client phone", true],
  ["equipment_type", "Equipment type", true],
  ["purchase_type", "Purchase type", true],
  ["year_make_model", "Year / make / model", true],
  ["vin_serial", "VIN or serial", false],
  ["listing_url", "Listing or auction link", false],
  ["unit_location", "Unit location", true],
  ["seller_contact", "Seller / auction contact", true],
  ["deadline", "Needed by / auction date", false],
  ["notes", "Notes", false],
  ["signature_name", "Signed by (typed name)", true],
] as const;

export type InspectionFieldKey = (typeof INSPECTION_FIELDS)[number][0];
export type InspectionRequest = Record<InspectionFieldKey, string>;

const clean = (value: unknown) => sanitizeText(typeof value === "string" ? value : "").trim().slice(0, 500);

export function parseInspectionRequest(input: unknown): { data?: InspectionRequest; error?: string } {
  const body = (input && typeof input === "object" ? input : {}) as Record<string, unknown>;
  const data = {} as InspectionRequest;
  for (const [key, label, required] of INSPECTION_FIELDS) {
    data[key] = clean(body[key]);
    if (required && !data[key]) return { error: `${label} is required.` };
  }
  if (body.agree !== true) return { error: "Please agree to the service agreement." };
  if (!/^\S+@\S+\.\S+$/.test(data.client_email)) return { error: "Please enter a valid email." };
  if (data.signature_name.length < 3) return { error: "Please type your full name to sign." };
  return { data };
}

export const newRequestId = () => {
  const now = new Date();
  const ymd = now.toISOString().slice(2, 10).replace(/-/g, "");
  const rand = Math.random().toString(36).slice(2, 6).toUpperCase();
  return `PRI-${ymd}-${rand}`;
};
