/** `http:` / `https:` links to other sites (not mailto, tel, or internal paths). */

const EXTERNAL_WEB_HREF = /^https?:\/\//i;

export function isExternalWebHref(href: string | null | undefined): boolean {
  if (!href) return false;
  return EXTERNAL_WEB_HREF.test(href.trim());
}

export function externalLinkProps(
  href: string,
  options?: { target?: string; rel?: string },
): { target?: string; rel?: string } {
  const { target, rel } = options ?? {};

  if (target) {
    return {
      target,
      rel: rel ?? (target === "_blank" ? "noopener noreferrer" : undefined),
    };
  }

  if (isExternalWebHref(href)) {
    return { target: "_blank", rel: rel ?? "noopener noreferrer" };
  }

  return {};
}