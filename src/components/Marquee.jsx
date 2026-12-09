import { SKILLS } from "../data.js";
import "./Marquee.css";

const ITEMS = [...SKILLS, "SaaS", "Dashboards", "Web apps"];

export default function Marquee() {
  // Rendered twice so the -50% loop is seamless.
  const doubled = [...ITEMS, ...ITEMS];
  return (
    <div className="marq" aria-hidden="true">
      <div className="marq-track">
        {doubled.map((s, i) => (
          <span key={i}>{s}</span>
        ))}
      </div>
    </div>
  );
}
