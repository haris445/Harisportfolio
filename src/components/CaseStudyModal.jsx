import { useEffect, useRef } from "react";
import { PROJECTS } from "../data.js";
import { pad2 } from "../utils.js";
import "./CaseStudyModal.css";

export default function CaseStudyModal({ open, index, onClose }) {
  const closeBtn = useRef(null);
  const lastFocus = useRef(null);
  const p = PROJECTS[index];

  useEffect(() => {
    if (!open) return;
    lastFocus.current = document.activeElement;
    document.body.classList.add("locked");
    const t = setTimeout(() => closeBtn.current?.focus(), 50);
    const onKey = (e) => e.key === "Escape" && onClose();
    addEventListener("keydown", onKey);
    return () => {
      clearTimeout(t);
      removeEventListener("keydown", onKey);
      document.body.classList.remove("locked");
      lastFocus.current?.focus?.();
    };
  }, [open, onClose]);

  const sections = [
    ["The problem", p.problem],
    ["My approach", p.approach],
    ["The outcome", p.outcome],
  ].filter(([, text]) => text);
  const meta = [p.cat, p.role, p.year].filter(Boolean);

  return (
    <div className={`modal${open ? " open" : ""}`} role="dialog" aria-modal="true" aria-labelledby="csTitle" aria-hidden={!open}>
      <div className="bg" onClick={onClose} />
      <div className="sheet">
        <button ref={closeBtn} className="close" aria-label="Close case study" onClick={onClose}>×</button>
        <div className="inner">
          <span className="label">Case study {pad2(index + 1)}</span>
          <h2 id="csTitle">{p.title}</h2>
          <div className="meta">{meta.map((m) => <span key={m}>{m}</span>)}</div>
          {p.lede && <p className="lede">{p.lede}</p>}
          {sections.length > 0 && (
            <div className="cs-grid">
              {sections.map(([h, text]) => (
                <div key={h}><h4>{h}</h4><p>{text}</p></div>
              ))}
            </div>
          )}
          {p.images?.length > 0 && (
            <div className="shots">
              {p.images.map((src) => <img key={src} src={src} alt={`${p.title} screen`} loading="lazy" />)}
            </div>
          )}
          {sections.length === 0 && (
            <div className="soon">
              <p>I'm still writing this one up. Book a call and I'll walk you through the screens and why I designed them the way I did.</p>
              <a className="btn" href="#contact" onClick={onClose}>Book a walkthrough →</a>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
