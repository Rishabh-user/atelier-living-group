/**
 * Choices for the consultation form. Shared by the form (what visitors see) and
 * the API (what it accepts), so the two can never drift apart. Edit the wording
 * here; the first answer in each list is the one an enquiry arrives with when
 * nothing is chosen.
 */
export const PROJECT_OPTIONS = [
  "Private residence",
  "Luxury kitchen design-build",
  "Premium kitchen remodeling",
  "Fully custom German cabinetry",
  "High-end appliance planning",
  "Architect / designer collaboration",
  "Developer or custom builder inquiry",
  "Showroom appointment",
] as const;

export const INVESTMENT_OPTIONS = [
  "Under $50,000",
  "$50,000 – $100,000",
  "$100,000 – $200,000",
  "$200,000 – $350,000",
  "$350,000 or more",
  "Not sure yet",
] as const;

export const TIMELINE_OPTIONS = [
  "As soon as possible",
  "Within 3 months",
  "3 – 6 months",
  "6 – 12 months",
  "More than 12 months",
  "Just exploring",
] as const;

/** Project types that come from the trade: architects, designers, builders, developers. */
export const TRADE_PROJECT_TYPES: readonly string[] = [
  "Architect / designer collaboration",
  "Developer or custom builder inquiry",
];

/** Investment ranges that count as a qualified homeowner lead ($100k and up). */
export const QUALIFIED_INVESTMENTS: readonly string[] = [
  "$100,000 \u2013 $200,000",
  "$200,000 \u2013 $350,000",
  "$350,000 or more",
];

export type LeadType = "trade" | "homeowner";

/** "trade" for architect / designer / builder enquiries, otherwise "homeowner". */
export function leadTypeFor(projectType: string): LeadType {
  return TRADE_PROJECT_TYPES.includes(projectType) ? "trade" : "homeowner";
}

/** A qualified lead is a homeowner enquiry with an investment of $100k or more. */
export function isQualifiedLead(projectType: string, investment: string): boolean {
  return leadTypeFor(projectType) === "homeowner" && QUALIFIED_INVESTMENTS.includes(investment);
}
