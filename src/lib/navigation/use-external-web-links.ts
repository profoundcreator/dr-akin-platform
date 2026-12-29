"use client";

import { useEffect } from "react";
import { isExternalWebHref } from "@/lib/navigation/external-link";

/** Opens untagged external web links in a new tab when the browser allows (JS on; respects modifier keys). */
export function useExternalWebLinksInNewTab(): void {
  useEffect(() => {
    function handleClick(event: MouseEvent) {
      if (event.defaultPrevented) return;
      if (event.button !== 0) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

      const target = event.target;
      if (!(target instanceof Element)) return;

      const anchor = target.closest("a[href]");
      if (!(anchor instanceof HTMLAnchorElement)) return;
      if (anchor.target === "_blank") return;
      if (anchor.hasAttribute("download")) return;

      const href = anchor.getAttribute("href");
      if (!href || !isExternalWebHref(href)) return;

      event.preventDefault();
      window.open(href, "_blank", "noopener,noreferrer");
    }

    document.addEventListener("click", handleClick);
    return () => document.removeEventListener("click", handleClick);
  }, []);
}