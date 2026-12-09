import { useEffect, useRef, useState } from "react";
import WarpText from "./WarpText.jsx";
import "./Nav.css";

const LINKS = [
  ["about", "About", "#about"],
  ["services", "Services", "#services"],
  ["work", "Work", "#work"],
  ["journey", "Journey", "#journey"],
  ["contact", "Contact", "#contact-form"],
];

export default function Nav({ page }) {
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  const openRef = useRef(open);
  openRef.current = open;

  // background + hide on scroll down
  useEffect(() => {
    let last = scrollY;
    const onScroll = () => {
      const y = scrollY, dy = y - last;
      last = y;
      setScrolled(y > 40);
      if (openRef.current) return;
      const hero = document.querySelector(".hero");
      if (hero && y < hero.offsetHeight - 100) return setHidden(false);
      if (dy > 4) setHidden(true);
      else if (dy < -4) setHidden(false);
    };
    addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => removeEventListener("scroll", onScroll);
  }, []);

  // active link: the projects page has none of the home sections, so nothing is highlighted there
  useEffect(() => {
    if (page !== "home") {
      setActive(page === "about" ? "about" : "");
      return;
    }
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    LINKS.forEach(([id]) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, [page]);

  // lock page scroll while the mobile menu is open; close it with Escape
  useEffect(() => {
    document.body.classList.toggle("locked", open);
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, [open]);

  // the menu only exists on small screens: close it if the window grows to desktop width
  useEffect(() => {
    const mq = matchMedia("(min-width: 821px)");
    const onChange = () => mq.matches && setOpen(false);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  const cls = ["nav", scrolled && "scrolled", hidden && "hide", open && "open"].filter(Boolean).join(" ");

  return (
    <nav id="nav" className={cls} aria-label="Main">
      <WarpText text="Haris." className="logo" href="#top" />
      <div className="links" id="links" onClick={(e) => e.target.closest("a") && setOpen(false)}>
        {LINKS.map(([id, label, href]) => (
          <a key={id} href={href} className={active === id ? "on" : undefined}>
            {label}
          </a>
        ))}
        <a className="btn" href="#contact-form">Book a meet</a>
      </div>
      <a className="btn inv" href="#contact-form">Book a meet</a>
      <button
        className="menu-btn"
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        aria-controls="links"
        onClick={() => setOpen((o) => !o)}
      >
        <span />
      </button>
    </nav>
  );
}
