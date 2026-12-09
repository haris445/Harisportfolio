import { ME } from "./data.js";

export const prefersReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export const pad2 = (n) => String(n).padStart(2, "0");

/** Props for a link that points at ME[key] (e.g. LinkedIn), or falls back to #contact. */
export function extLinkProps(key) {
  const url = ME[key];
  return url
    ? { href: url, target: "_blank", rel: "noopener" }
    : { href: "#contact", title: "Link coming soon" };
}
