import { useRef } from "react";

/** A link whose letters bend away from the pointer. */
export default function WarpText({ text, className = "", href = "#top" }) {
  const spans = useRef([]);

  const onMove = (e) =>
    spans.current.forEach((s) => {
      if (!s) return;
      const r = s.getBoundingClientRect();
      const dx = e.clientX - (r.left + r.width / 2);
      const dy = e.clientY - (r.top + r.height / 2);
      const f = Math.max(0, 1 - Math.hypot(dx, dy) / 160);
      s.style.transform = `translate(${dx * f * 0.3}px,${dy * f * 0.3}px) skew(${dx * f * 0.06}deg) scale(${1 + f * 0.1})`;
    });
  const onLeave = () => spans.current.forEach((s) => s && (s.style.transform = ""));

  return (
    <a className={`${className} warp`} href={href} aria-label={text} onPointerMove={onMove} onPointerLeave={onLeave}>
      {[...text].map((ch, i) => (
        <span key={i} ref={(el) => (spans.current[i] = el)} aria-hidden="true">
          {ch}
        </span>
      ))}
    </a>
  );
}
