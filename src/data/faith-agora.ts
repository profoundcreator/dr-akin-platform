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

export const AGORA_IMPACT_EYEBROW = "Impact at a glance";

export const AGORA_YEAR_ONE_THEME = "From The Agenda to The Alignment";

export const AGORA_IMPACT_INTRO =
  "In Year 1 (September 2025 to September 2026), AGORA proved a clear proof of concept: kingdom-centred leaders moving influence into institutions and communities. The Fellowship launched, twelve Fellows graduated into twelve capstone organisations and initiatives, and the platform extended through Alumni, Ambassadors, Capital, Leaders Circle, and AGORA London.";

/** Headline metrics; labels note timeframe or method where mixed. */
export const AGORA_IMPACT_METRICS = [
  { value: "15", label: "Fellows selected", sub: "Year 1 · Sep 2025 to Sep 2026" },
  { value: "12", label: "Fellows graduated", sub: "Year 1 · Cohort I" },
  { value: "12", label: "Capstones incubated", sub: "Organisations and initiatives" },
  { value: "3,900+", label: "Direct beneficiaries", sub: "Fellow-reported · capstone reach" },
  { value: "11,700+", label: "Estimated total capstone reach", sub: "Includes conservative indirect estimate" },
  { value: "3,000+", label: "Summit attendances", sub: "Cumulative · 2025 and 2026 editions (not unique)" },
  { value: "20+", label: "Countries", sub: "Cohort II interest" },
] as const;

export const AGORA_METRICS_DISCLAIMER =
  "Year 1 fellowship and capstone figures cover September 2025 to September 2026. Direct beneficiaries are Fellow-reported. Where Fellows did not calculate secondary reach, AGORA applies a conservative planning estimate of two additional people influenced per direct beneficiary; the 11,700+ total reflects that approach. Summit attendances are cumulative across programme days for the 2025 and 2026 editions and are not unique individuals. Figures are programme-reported and are not independently audited totals.";

export const AGORA_CAPSTONE_HEADLINE = "From leaders to institutions to communities";

export const AGORA_CAPSTONE_INTRO =
  "AGORA's investment was designed to multiply. Twelve graduates advanced twelve capstone organisations and initiatives, creating practical channels through which their leadership could serve people and communities.";

export const AGORA_CAPSTONE_SECTORS = [
  {
    field: "Creative industries",
    direction: "Kingdom-centred storytelling and film shaping culture and public imagination.",
  },
  {
    field: "Culture and community",
    direction: "Platforms preserving identity, strengthening belonging, and convening communities.",
  },
  {
    field: "Finance and enterprise",
    direction: "Access to finance, business support, and opportunity for founders and underserved groups.",
  },
  {
    field: "Faith and marketplace",
    direction: "Learning pathways connecting theological formation with public and professional leadership.",
  },
] as const;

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