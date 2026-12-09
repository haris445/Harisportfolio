import ProjectRows from "./ProjectRows.jsx";
import "./Work.css";

export default function Work({ onOpenCase }) {
  return (
    <section className="work-sec" id="work">
      <div className="wrap">
        <h2 className="rv">Some stuff I've worked on</h2>
        <ProjectRows onOpenCase={onOpenCase} limit={3} />
        <div className="viewall rv">
          <a className="btn" href="#/project">View all projects →</a>
          <a className="btn inv" href="#contact-form">Ask for the full deck →</a>
          <p>Some of my client work is under NDA so I can't post it here. Happy to show you more on a call though.</p>
        </div>
      </div>
    </section>
  );
}
