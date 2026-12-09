import { useEffect, useRef, useState } from "react";
import "./Stickers.css";

/* Each sticker pops up while one of its sections is in the middle of the screen. */
const STICKERS = [
  { key: "about", secs: ["about"], img: "/images/haris.webp", title: "It's me", text: "Hi! Get to know me a little" },
  { key: "magic", secs: ["bridge", "services", "work", "project"], img: "/images/sticker-magic.webp", title: "Magic", text: "Slow down a bit, the good stuff is here" },
  { key: "seriously", secs: ["journey"], img: "/images/sticker-seriously.webp", title: "Seriously?", text: "You're scrolling so fast! This took me 3 years" },
  { key: "hey", secs: ["contact"], img: "/images/sticker-hey.webp", title: "Hey!!!", text: "Leaving already? Come say hi" },
];
const SECTION_IDS = ["about", "services", "bridge", "work", "project", "journey", "contact"];
const BOTTOM_ZONE = 240; // px from the end of the page where stickers step aside
const SMALL_SCREEN = "(max-width: 820px)";
// on small screens a sticker would sit on top of the drag-and-drop game, so skip it there
const SKIP_ON_SMALL = ["bridge"];

function useMedia(query) {
  const [match, setMatch] = useState(() => matchMedia(query).matches);
  useEffect(() => {
    const mq = matchMedia(query), on = () => setMatch(mq.matches);
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, [query]);
  return match;
}

export default function Stickers({ page }) {
  const [inView, setInView] = useState({});
  const [dismissed, setDismissed] = useState({});
  const [order, setOrder] = useState([]); // keys on screen, oldest first
  const [atBottom, setAtBottom] = useState(false);
  const small = useMedia(SMALL_SCREEN);
  const lastDepth = useRef({});

  // hide the stickers at the very end of the page so they don't cover the footer text
  useEffect(() => {
    const onScroll = () =>
      setAtBottom(scrollY + innerHeight >= document.documentElement.scrollHeight - BOTTOM_ZONE);
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onScroll);
    onScroll();
    return () => {
      removeEventListener("scroll", onScroll);
      removeEventListener("resize", onScroll);
    };
  }, []);

  // sections change when the visitor switches page, so observe them again each time
  useEffect(() => {
    setInView({});
    const observers = SECTION_IDS.map((id) => {
      const el = document.getElementById(id);
      if (!el) return null;
      const io = new IntersectionObserver(
        ([e]) => setInView((v) => ({ ...v, [id]: e.isIntersecting })),
        { rootMargin: "-35% 0px -35% 0px" }
      );
      io.observe(el);
      return io;
    });
    return () => observers.forEach((io) => io?.disconnect());
  }, [page]);

  useEffect(() => {
    const wanted = atBottom
      ? []
      : STICKERS.filter(
          (s) => !dismissed[s.key] && s.secs.some((id) => inView[id] && !(small && SKIP_ON_SMALL.includes(id)))
        ).map((s) => s.key);
    setOrder((prev) => [...prev.filter((k) => wanted.includes(k)), ...wanted.filter((k) => !prev.includes(k))]);
  }, [inView, dismissed, atBottom, small]);

  return (
    <>
      <div id="stickers">
        {STICKERS.map((s) => {
          const i = order.indexOf(s.key);
          const on = i >= 0;
          if (on) lastDepth.current[s.key] = order.length - 1 - i;
          return (
            <div key={s.key} className={`sticker${on ? " on" : ""}`} style={{ "--d": lastDepth.current[s.key] ?? 0 }} aria-hidden={!on}>
              <button className="x" aria-label="Close sticker" tabIndex={on ? 0 : -1} onClick={() => setDismissed((d) => ({ ...d, [s.key]: true }))}>
                ×
              </button>
              <img src={s.img} alt="" />
              <h4>{s.title}</h4>
              <p>{s.text}</p>
            </div>
          );
        })}
      </div>
      <AvailCard />
    </>
  );
}

/**
 * "Haris is online" card. It steps aside while the contact form is on screen (however the
 * visitor got there) and comes back when they scroll off it. Clicking it scrolls to the form
 * and hides it straight away, without waiting for the form to arrive.
 */
function AvailCard() {
  const [onForm, setOnForm] = useState(false);
  const [heading, setHeading] = useState(false); // clicked, still travelling to the form
  const away = onForm || heading;

  useEffect(() => {
    const form = document.getElementById("contact-form");
    if (!form) return;
    const io = new IntersectionObserver(
      ([e]) => {
        setOnForm(e.isIntersecting);
        if (e.isIntersecting) setHeading(false);
      },
      { rootMargin: "-35% 0px -35% 0px" } // "on the form" = form crosses the middle of the screen
    );
    io.observe(form);
    return () => io.disconnect();
  }, []);

  // if the visitor scrolls elsewhere before reaching the form, don't stay hidden forever
  useEffect(() => {
    if (!heading) return;
    const t = setTimeout(() => setHeading(false), 2500);
    return () => clearTimeout(t);
  }, [heading]);

  return (
    <a
      className={`avail${away ? " away" : ""}`}
      href="#contact-form"
      aria-label="Haris is online and usually replies within a day. Say hi"
      aria-hidden={away}
      tabIndex={away ? -1 : 0}
      onClick={() => !onForm && setHeading(true)}
    >
        <span className="avail-pic" aria-hidden="true">
          <span className="avail-face"><img src="/images/haris-avatar.png" alt="" /></span>
          <i className="adot" />
        </span>
        <span className="avail-txt" aria-hidden="true">
          <b>Haris is online</b>
          <small>Usually replies in a day</small>
        </span>
        <span className="avail-go" aria-hidden="true"><span>Say hi →</span></span>
    </a>
  );
}
