import { PROJECTS } from "../data.js";
import { pad2 } from "../utils.js";
import "./Work.css";

// Shared by the home Work section and the Projects page.
// A project with a slug opens its own case study page; others open the sheet.
// Pass limit to show only the first few (the home page shows 3).
export default function ProjectRows({ onOpenCase, limit }) {
  const list = limit ? PROJECTS.slice(0, limit) : PROJECTS;
  return (
    <div>
      {list.map((p, i) => {
        const inner = (
          <>
            <span className="n">{pad2(i + 1)}</span>
            <h3>{p.title}</h3>
            <span className="cat">{p.cat}</span>
            <span className={`thumb${p.thumb ? " has-img" : ""}`}>
              {p.thumb ? <img src={p.thumb} alt="" width="640" height="480" loading="lazy" /> : "take a look"}
            </span>
          </>
        );
        if (p.slug) return <a key={i} className="row rv" href={`#/project/${p.slug}`}>{inner}</a>;
        return <button key={i} className="row rv" type="button" onClick={() => onOpenCase(i)}>{inner}</button>;
      })}
    </div>
  );
}
