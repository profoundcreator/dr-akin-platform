/** Public copy for /faith/agora (sourced from docs/source AGORA Year 1 brief + site positioning). */

export const AGORA_EXTERNAL_SITE = "https://theagoraproject.org/";
export const AGORA_PARTNER_EMAIL = "info@theagoraproject.org";

export const AGORA_PARTNER_CONTACT_PATH = "/contact?platform=agora";
export const AGORA_EXECUTIVE_REVIEW_CONTACT_PATH = "/contact?platform=agora&intent=executive-review";

/** Staff partnership desk (voice and WhatsApp). */
export const AGORA_PARTNER_PHONE_DISPLAY = "+234 907 598 7697";
export const AGORA_PARTNER_PHONE_TEL = "+2349075987697";
export const AGORA_PARTNER_WHATSAPP_URL = "https://wa.me/2349075987697";

export const AGORA_STEWARD_PORTRAIT = "/images/marketing/faith/dr-akin-agora-steward.jpg";

export const AGORA_TAGLINE = "Building leaders. Strengthening institutions. Shaping systems.";

export const AGORA_HEADLINE = "The Convergence of Marketplace Leaders";

export const AGORA_YEAR_ONE_THEME = "From The Agenda to The Alignment";

/** Headline metrics; use labels/disclaimers from Section 14.1 of the impact brief. */
export const AGORA_YEAR_ONE_METRICS = [
  { value: "15", label: "Fellows selected", sub: "Cohort I" },
  { value: "12", label: "Fellows graduated", sub: "80% completion" },
  { value: "12", label: "Capstones incubated", sub: "Organisations & initiatives" },
  { value: "3,900+", label: "Direct beneficiaries", sub: "Fellow-reported" },
  { value: "1,000+", label: "Summit attendances", sub: "Cumulative programme days" },
  { value: "20+", label: "Countries", sub: "Cohort II interest" },
] as const;

export const AGORA_METRICS_DISCLAIMER =
  "Year 1 (September 2025 to September 2026). Attendance and beneficiary figures are programme-reported or cumulative estimates; they are not unique individuals or independently audited totals.";

export const AGORA_CORE_EXPRESSIONS = [
  {
    title: "AGORA Summit",
    summary:
      "An annual public convergence where marketplace leaders align around kingdom purpose, ideas, and strategic relationships across society.",
    href: "https://theagoraproject.org/summit/",
  },
  {
    title: "AGORA Fellowship",
    summary:
      "A nine-month formation journey that equips kingdom-centred leaders to build institutions and capstone initiatives with lasting reach.",
    href: "https://theagoraproject.org/fellowship/",
  },
  {
    title: "AGORA Capital",
    summary:
      "An emerging pathway for faith-aligned investment so leaders and ventures can scale impact with stewardship and accountability.",
    href: "https://theagoraproject.org/capital/",
  },
] as const;