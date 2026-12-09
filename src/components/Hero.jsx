import { useEffect, useState } from "react";
import { TYPED_WORDS } from "../data.js";
import { prefersReducedMotion } from "../utils.js";
import "./Hero.css";

function useTyped(words) {
  const [text, setText] = useState(() => (prefersReducedMotion() ? words[0] : ""));
  // (reduced motion shows only the first line, so keep the most important one first)

  useEffect(() => {
    if (prefersReducedMotion()) return;
    let wi = 0, ci = 0, del = false, timer;
    const tick = () => {
      const w = words[wi];
      if (!del) {
        ci++;
        setText(w.slice(0, ci));
        if (ci === w.length) {
          del = true;
          return (timer = setTimeout(tick, 1600));
        }
      } else {
        ci--;
        setText(w.slice(0, ci));
        if (ci === 0) {
          del = false;
          wi = (wi + 1) % words.length;
          return (timer = setTimeout(tick, 400));
        }
      }
      timer = setTimeout(tick, del ? 50 : 110);
    };
    tick();
    return () => clearTimeout(timer);
  }, [words]);

  return text;
}

export default function Hero() {
  const typed = useTyped(TYPED_WORDS);

  return (
    <header className="hero wrap" id="top">
      <h1>
        <span className="ln"><span>Making products <em>easy to use.</em></span></span>
        <span className="ln"><span><em className="type">{typed}</em><i className="caret" /></span></span>
      </h1>
      <div className="sub">
        <p>I design SaaS products, dashboards and web apps that people actually enjoy using. I've been doing it for 3+ years now and I still love it.</p>
        <div className="acts">
          <a className="btn inv" href="#work">See my work →</a>
          <a className="btn" href="#contact-form">Let's talk →</a>
        </div>
      </div>
      <div className="facts">
        <div><b>3+ years</b><span>of designing products</span></div>
        <div><b>SaaS</b><span>products and platforms</span></div>
        <div><b>Dashboards</b><span>for products with lots of data</span></div>
        <div><b>Web apps</b><span>from first idea to final screen</span></div>
      </div>
    </header>
  );
}
