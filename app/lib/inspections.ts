// Remote inspection service: copy, price and the service agreement shown on /inspections.
// PRICE and AGREEMENT are placeholders until Penn Rock confirms them (and an attorney reviews the agreement).

export const INSPECTION_SERVICE_NAME = "Remote Truck & Equipment Inspection";

// Price in cents. Placeholder until Bryan sets pricing.
export const INSPECTION_PRICE_CENTS = 35000;

export const formatPrice = (cents: number) =>
  `$${(cents / 100).toLocaleString("en-US", { minimumFractionDigits: 0, maximumFractionDigits: 2 })}`;

export const INSPECTION_USES = [
  { title: "Auctions", body: "We inspect it on the lot before you bid, so you know what you're bidding on." },
  { title: "Private Sales", body: "We meet the seller, look the unit over and confirm it matches the ad." },
  { title: "Dealer Equipment", body: "A second set of eyes on a dealer unit before you send the money." },
  { title: "Fleet & Other Purchases", body: "Buying more than one unit or something unusual? We'll handle it." },
];

export const INSPECTION_INCLUDES = [
  "In-person visit by an experienced truck and equipment professional",
  "Detailed photos and video of the unit, inside and out",
  "Walkaround of the body, frame, tires, glass and undercarriage",
  "Cold start and running check, where the seller allows it",
  "Check of fluids, leaks, gauges and warning lights",
  "VIN or serial number and hour or mileage confirmation",
  "Written summary of what we found, sent to you directly",
];

export const INSPECTION_STEPS = [
  { title: "Book & Sign", body: "Fill out the request below and sign the service agreement online." },
  { title: "Pay Securely", body: "Pay in advance by card through Stripe. Your request is sent to us the moment payment goes through." },
  { title: "We Inspect", body: "We coordinate with the seller or auction, inspect the unit in person and send you the results." },
];

export const EQUIPMENT_TYPES = [
  "Dump Truck",
  "Day Cab / Sleeper",
  "Light or Medium Duty Truck",
  "Trailer",
  "Excavator / Dozer / Loader",
  "Other Equipment",
];

export const PURCHASE_TYPES = ["Auction", "Private Sale", "Dealer", "Other"];

// Bump the version whenever the agreement text changes; it is saved with every signature.
export const AGREEMENT_VERSION = "draft-2026-12-05";

export const AGREEMENT_SECTIONS: { heading: string; body: string }[] = [
  {
    heading: "1. Services",
    body: "Penn Rock Industries (\"Penn Rock\") will perform a visual and operational inspection of the truck or equipment identified in this request (the \"Unit\") at the location provided, and deliver photos, video and a written summary of its observations to the client named below (\"Client\").",
  },
  {
    heading: "2. Payment in Advance",
    body: "The inspection fee is due in full when this request is submitted. Penn Rock will not schedule or perform the inspection until payment has been received.",
  },
  {
    heading: "3. Access to the Unit",
    body: "Client is responsible for providing accurate location and seller or auction contact information. Penn Rock depends on the seller, dealer or auction to provide access. If access is refused or the Unit is not available as described, Penn Rock will make reasonable efforts to reschedule.",
  },
  {
    heading: "4. Scope and Limitations",
    body: "The inspection reflects the condition of the Unit as observed at the time of the visit. It is not a mechanical teardown, emissions or DOT certification, appraisal or title search. Penn Rock does not inspect hidden, internal or inaccessible components and cannot detect every defect.",
  },
  {
    heading: "5. No Warranty",
    body: "Penn Rock is an independent third party and is not the buyer, seller or broker of the Unit. Penn Rock makes no warranty or guarantee about the Unit's condition, value, history or future performance. The decision to purchase is made solely by Client.",
  },
  {
    heading: "6. Limitation of Liability",
    body: "To the fullest extent allowed by law, Penn Rock's total liability arising from the inspection is limited to the amount of the inspection fee paid. Penn Rock is not liable for indirect, incidental or consequential damages, including lost profits or the cost of the Unit.",
  },
  {
    heading: "7. Cancellations",
    body: "Cancellation and refund terms to be confirmed by Penn Rock.",
  },
  {
    heading: "8. Electronic Signature",
    body: "Client agrees that checking the box and typing their name below is their electronic signature, has the same effect as a handwritten signature, and that this agreement is governed by the laws of the Commonwealth of Pennsylvania.",
  },
];
