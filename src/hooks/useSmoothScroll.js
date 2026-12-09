import { useEffect, useRef } from "react";
import { prefersReducedMotion } from "../utils.js";

const NAV_OFFSET = 72;

/**
 * Eased wheel scrolling and in-page anchor jumps (desktop mouse only).
 * `onAnchor` runs before an anchor jump, e.g. to close an open modal.
 */
export default function useSmoothScroll(onAnchor) {
  const onAnchorRef = useRef(onAnchor);
  onAnchorRef.current = onAnchor;

  useEffect(() => {
    if (prefersReducedMotion() || matchMedia("(pointer:coarse)").matches) return;

    const root = document.documentElement;
    root.style.scrollBehavior = "auto";
    let target = scrollY,
      pos = scrollY,
      raf = null;
    const max = () => root.scrollHeight - innerHeight;
    const clamp = (v) => Math.max(0, Math.min(max(), v));

    function step() {
      pos += (target - pos) * 0.1;
      if (Math.abs(target - pos) < 0.5) pos = target;
      scrollTo(0, pos);
      raf = pos !== target ? requestAnimationFrame(step) : null;
    }
    const go = () => {
      if (!raf) raf = requestAnimationFrame(step);
    };

    const onWheel = (e) => {
      if (e.ctrlKey || document.body.classList.contains("locked") || e.target.closest(".sheet")) return;
      e.preventDefault();
      target = clamp(target + e.deltaY);
      go();
    };
    const onScroll = () => {
      if (!raf) target = pos = scrollY;
    };
    const onClick = (e) => {
      const a = e.target.closest?.('a[href^="#"]');
      if (!a) return;
      const id = a.getAttribute("href").slice(1);
      let y = 0;
      if (id) {
        const el = document.getElementById(id);
        if (!el) return;
        y = el.getBoundingClientRect().top + scrollY - NAV_OFFSET;
      }
      e.preventDefault();
      onAnchorRef.current?.();
      target = clamp(y);
      go();
    };

    // a new page is shorter or longer than the last one, so a glide still
    // heading for the old position must stop, or it drags the new page down
    const onPageSwitch = () => {
      if (raf) cancelAnimationFrame(raf);
      raf = null;
      target = pos = scrollY;
    };

    addEventListener("wheel", onWheel, { passive: false });
    addEventListener("scroll", onScroll);
    addEventListener("pageswitch", onPageSwitch);
    document.addEventListener("click", onClick);
    return () => {
      removeEventListener("wheel", onWheel);
      removeEventListener("scroll", onScroll);
      removeEventListener("pageswitch", onPageSwitch);
      document.removeEventListener("click", onClick);
      if (raf) cancelAnimationFrame(raf);
      root.style.scrollBehavior = "";
    };
  }, []);
}
