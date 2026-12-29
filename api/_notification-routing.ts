import { readEnv } from "./_env.js";

/** Platforms whose contact enquiries go to a dedicated brand inbox — not ea@. */
export const BRAND_ROUTED_PLATFORMS = [
  "aald",
  "performx",
  "erudio-hub",
  "auctus-africa",
  "future-africa",
  "agora",
] as const;
export type BrandRoutedPlatform = (typeof BRAND_ROUTED_PLATFORMS)[number];

export const CONTACT_PLATFORMS = BRAND_ROUTED_PLATFORMS;
export type ContactPlatform = BrandRoutedPlatform;

export interface BrandInboxes {
  admin: string;
  aald: string | null;
  performx: string | null;
  erudio: string | null;
  auctus: string | null;
  agora: string | null;
}

const PLATFORM_PATH_PREFIXES: { platform: ContactPlatform; prefixes: string[] }[] = [
  { platform: "aald", prefixes: ["/work/aald"] },
  { platform: "performx", prefixes: ["/work/performx", "/events/performx"] },
  { platform: "erudio-hub", prefixes: ["/work/erudio-hub"] },
  { platform: "auctus-africa", prefixes: ["/work/auctus-africa"] },
  { platform: "future-africa", prefixes: ["/work/future-africa"] },
  { platform: "agora", prefixes: ["/faith/agora", "/faith/agora-blue"] },
];

/** Enquiry topics that always route to ea@ regardless of platform context. */
const EA_ONLY_SUBJECTS = new Set([
  "Organizer support",
  "Privacy or data request",
  "Media enquiry",
  "General enquiry",
]);

function normalizePlatform(value: string | null | undefined): ContactPlatform | null {
  const trimmed = (value ?? "").trim().toLowerCase();
  if (!trimmed) return null;
  return CONTACT_PLATFORMS.includes(trimmed as ContactPlatform) ? (trimmed as ContactPlatform) : null;
}

export function isBrandRoutedPlatform(platform: ContactPlatform | null): platform is BrandRoutedPlatform {
  return platform !== null && (BRAND_ROUTED_PLATFORMS as readonly string[]).includes(platform);
}

export function inferPlatformFromPath(path: string | null | undefined): ContactPlatform | null {
  const normalized = (path ?? "").trim().replace(/\/$/, "");
  if (!normalized) return null;

  for (const entry of PLATFORM_PATH_PREFIXES) {
    if (entry.prefixes.some((prefix) => normalized === prefix || normalized.startsWith(`${prefix}/`))) {
      return entry.platform;
    }
  }

  return null;
}

export function resolveContactPlatform(input: {
  platform?: string | null;
  referrerPath?: string | null;
}): ContactPlatform | null {
  return normalizePlatform(input.platform) ?? inferPlatformFromPath(input.referrerPath);
}

export function getBrandInboxes(): BrandInboxes {
  return {
    admin: readEnv("ADMIN_NOTIFICATION_EMAIL"),
    aald: readEnv("NOTIFY_AALD") || null,
    performx: readEnv("NOTIFY_PERFORMX") || null,
    erudio: readEnv("NOTIFY_ERUDIO") || null,
    auctus: readEnv("NOTIFY_AUCTUS") || null,
    agora: readEnv("NOTIFY_AGORA") || null,
  };
}

/** Future Africa has no dedicated inbox yet — enquiries go to Erudio Hub with explicit labelling. */
export function routesFutureAfricaViaErudio(platform: ContactPlatform | null): boolean {
  return platform === "future-africa";
}

function inboxForBrandPlatform(platform: BrandRoutedPlatform, inboxes: BrandInboxes): string | null {
  switch (platform) {
    case "aald":
      return inboxes.aald;
    case "performx":
      return inboxes.performx;
    case "erudio-hub":
      return inboxes.erudio;
    case "auctus-africa":
      return inboxes.auctus;
    case "future-africa":
      return inboxes.erudio;
    case "agora":
      return inboxes.agora?.trim() || inboxes.admin;
    default:
      return null;
  }
}

export function resolveEnquiryNotificationRecipients(input: {
  platform: ContactPlatform | null;
  subject: string | null;
  inboxes: BrandInboxes;
}): string[] {
  const admin = input.inboxes.admin.trim();
  if (!admin) return [];

  const subject = (input.subject ?? "").trim();

  if (EA_ONLY_SUBJECTS.has(subject)) {
    return [admin];
  }

  if (input.platform && isBrandRoutedPlatform(input.platform)) {
    const brandInbox = inboxForBrandPlatform(input.platform, input.inboxes)?.trim();
    if (brandInbox) return [brandInbox];
    return [];
  }

  return [admin];
}

export function missingBrandInboxMessage(platform: BrandRoutedPlatform): string {
  if (platform === "future-africa") {
    return "NOTIFY_ERUDIO is not configured (required to receive Future Africa enquiries).";
  }
  return `Brand inbox for ${platformLabel(platform) ?? platform} is not configured.`;
}

export interface RoutedMailRecipients {
  to: string[];
  cc: string[];
}

function normalizeBookingRequestArea(value: string | null | undefined): ContactPlatform | null {
  const trimmed = (value ?? "").trim().toLowerCase();
  if (!trimmed || trimmed === "speaking-office") return null;
  return normalizePlatform(trimmed);
}

/** Read request area from booking form_data (supports legacy `platform` key). */
export function resolveBookingPlatformFromForm(form: Record<string, unknown>): ContactPlatform | null {
  const requestArea = typeof form.requestArea === "string" ? form.requestArea : null;
  const legacyPlatform = typeof form.platform === "string" ? form.platform : null;
  return normalizeBookingRequestArea(requestArea ?? legacyPlatform);
}

/** Brand inbox as primary recipient; ea@ copied when a brand team owns the request. */
export function resolveBookingNotificationRecipients(input: {
  platform: ContactPlatform | null;
  inboxes: BrandInboxes;
}): RoutedMailRecipients {
  const admin = input.inboxes.admin.trim();
  if (!admin) return { to: [], cc: [] };

  if (input.platform && isBrandRoutedPlatform(input.platform)) {
    const brandInbox = inboxForBrandPlatform(input.platform, input.inboxes)?.trim();
    if (brandInbox) {
      const cc =
        admin.toLowerCase() !== brandInbox.toLowerCase() ? [admin] : [];
      return { to: [brandInbox], cc };
    }
  }

  return { to: [admin], cc: [] };
}

export function bookingRequestAreaLabel(area: string | null | undefined): string {
  const platform = normalizeBookingRequestArea(area);
  if (!platform) return "Dr. Akin Akinpelu — speaking & advisory";
  return platformLabel(platform) ?? area ?? "Speaking & advisory";
}

export function platformLabel(platform: ContactPlatform | null): string | null {
  if (!platform) return null;
  switch (platform) {
    case "aald":
      return "AALD";
    case "performx":
      return "PerformX Nexus";
    case "erudio-hub":
      return "Erudio Hub";
    case "auctus-africa":
      return "Auctus Africa";
    case "future-africa":
      return "Future Africa";
    case "agora":
      return "AGORA";
    default:
      return platform;
  }
}
