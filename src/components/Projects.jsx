import ProjectRows from "./ProjectRows.jsx";
import "./Work.css";
import "./Projects.css";

export default function Projects({ onOpenCase }) {
  return (
    <section className="projects-page" id="project">
      <div className="wrap">
        <a className="projects-back rv" href="#work">← Back to home</a>
        <p className="label rv">Projects</p>
        <h2 className="rv">All my projects</h2>
        <p className="projects-lead rv">
          Everything I can show in one place. Open any project to see the full case study.
        </p>
        <ProjectRows onOpenCase={onOpenCase} />
      </div>
    </section>
  );
}
