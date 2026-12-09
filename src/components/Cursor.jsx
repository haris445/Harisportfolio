import { useEffect, useRef, useState } from "react";
import "./Cursor.css";

const HOVER_TARGETS = "a:not(.logo):not(.big),button,.stk,.chips span";

export default function Cursor() {
  const ref = useRef(null);
  const [big, setBig] = useState(false);

  useEffect(() => {
    let x = 0, y = 0, cx = 0, cy = 0, raf;
    const onMove = (e) => {
      x = e.clientX;
      y = e.clientY;
    };
    const onOver = (e) => setBig(!!e.target.closest(HOVER_TARGETS));
    const loop = () => {
      cx += (x - cx) * 0.18;
      cy += (y - cy) * 0.18;
      if (ref.current) ref.current.style.transform = `translate(${cx}px,${cy}px)`;
      raf = requestAnimationFrame(loop);
    };
    addEventListener("pointermove", onMove);
    document.addEventListener("pointerover", onOver);
    loop();
    return () => {
      removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerover", onOver);
      cancelAnimationFrame(raf);
    };
  }, []);

  return <div ref={ref} className={`cur${big ? " big" : ""}`} aria-hidden="true" />;
}
