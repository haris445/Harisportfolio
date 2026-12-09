import { useEffect, useRef } from "react";
import "./Journey.css";

// from the resume, oldest first, current job last: [when, role, where, what happened]
const STEPS = [
  ["Uni", "Software Engineering", "University of Sindh", "I did my Bachelor's in Software Engineering. Knowing how code works still helps every time I hand a design over to developers."],
  ["Jul 2023 to Oct 2023", "UI/UX Intern", "Hyderabad, Pakistan", "My first real taste of design work. Research, prototyping, a lot of Figma, and I finished as the top scorer of my internship batch."],
  ["Feb 2024 to Apr 2024", "Designer at Webmark", "France, remote", "Reworked website user flows and cut bounce rates by 20%. Also made branding assets and high fidelity prototypes, working straight with clients."],
  ["Aug 2024", "UI/UX Trainer at Comstech", "Hyderabad, Pakistan", "Got to teach UI/UX to others and was recognised as a top scorer for it."],
  ["Nov 2025 to Mar 2026", "UI/UX Designer at Firehorse Agent", "USA, part time remote", "Web and dashboard work for enterprise clients that made tasks 25% faster. Design systems with the product and dev teams, plus user research and usability testing."],
  // the current job closes the timeline
  ["Right now, since Apr 2024", "UI/UX Designer at Bitspro", "Hyderabad, Pakistan", "Responsive interfaces that stay consistent on every screen size, and design calls that balance what users need, what the business wants and what's possible to build."],
];

export default function Journey() {
  const listRef = useRef(null);

  // grow the vertical line as the list scrolls through the viewport
  useEffect(() => {
    const update = () => {
      const el = listRef.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const v = Math.min(1, Math.max(0, (innerHeight * 0.7 - r.top) / r.height));
      el.style.setProperty("--p", v);
    };
    addEventListener("scroll", update, { passive: true });
    update();
    return () => removeEventListener("scroll", update);
  }, []);

  return (
    <section className="light-sec" id="journey">
      <div className="wrap">
        <h2 className="rv">How I got here, one step at a time</h2>
        <p className="journey-lead rv">From my first internship in 2023 to dashboards for clients in the USA. Here's the short version.</p>
        <ol className="steps" ref={listRef}>
          {STEPS.map(([when, role, where, text]) => (
            <li className="rv" key={role}>
              <small>{when}</small>
              <h3>{role}</h3>
              <span className="where">{where}</span>
              <p>{text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
