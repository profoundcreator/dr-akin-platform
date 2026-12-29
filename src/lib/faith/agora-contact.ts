import { AGORA_PARTNER_EMAIL } from "@/data/faith-agora";

function openMailto(to: string, subject: string, body: string): void {
  const href = `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  const anchor = document.createElement("a");
  anchor.href = href;
  anchor.style.display = "none";
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
}

export function openAgoraPartnerMail(): void {
  openMailto(
    AGORA_PARTNER_EMAIL,
    "AGORA partnership enquiry",
    "Hello AGORA team,\n\n",
  );
}

/** Assembled at runtime; not shown in page copy to reduce scrape surface. */
function agoraStewardMailbox(): string {
  const local = "akin";
  const domain = "theagoraproject.org";
  return `${local}@${domain}`;
}

export function openAgoraStewardMail(): void {
  openMailto(
    agoraStewardMailbox(),
    "AGORA stewardship correspondence",
    "Hello Dr. Akinpelu,\n\n",
  );
}