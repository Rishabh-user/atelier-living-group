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
