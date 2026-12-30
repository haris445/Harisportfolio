import { CASES } from "../cases.js";
import { PROJECTS } from "../data.js";
import { pad2 } from "../utils.js";
import "./AboutPage.css";
import "./CaseStudy.css";

export default function CaseStudy({ slug }) {
  const c = CASES[slug];
  // the next project that has its own page, wrapping round to the first
  const withPages = PROJECTS.filter((p) => p.slug && CASES[p.slug]);
  const at = withPages.findIndex((p) => p.slug === slug);
  const next = withPages.length > 1 && at >= 0 ? withPages[(at + 1) % withPages.length] : null;

  if (!c) {
    return (
      <section className="case-hero">
        <div className="wrap">
          <a className="page-back" href="#/project">← All projects</a>
          <h1>Hmm, can't find that one</h1>
          <p className="case-sub">That case study doesn't exist (yet). Have a look at the rest of my work instead.</p>
          <a className="btn" href="#/project">See all projects →</a>
        </div>
      </section>
    );
  }

  return (
    <article className="case" id="case">
      <section className="case-hero">
        <div className="wrap">
          <a className="page-back rv" href="#/project">← All projects</a>
          <span className="label rv">Case study</span>
          <h1 className="rv">{c.title}</h1>
          <p className="case-sub rv">{c.subtitle}</p>
          <dl className="case-meta rv">
            {c.meta.map(([k, v]) => (
              <div key={k}><dt>{k}</dt><dd>{v}</dd></div>
            ))}
          </dl>
          {c.link && (
            <a className="btn case-live rv" href={c.link.href} target="_blank" rel="noopener">{c.link.label}</a>
          )}
        </div>
      </section>

      {c.cover && (
        <div className="wrap">
          <figure className="case-shot case-cover rv">
            <img src={c.cover.src} alt={c.cover.alt} width={c.cover.w} height={c.cover.h} fetchPriority="high" />
          </figure>
        </div>
      )}

      <section className="blue-sec case-story">
        <div className="wrap">
          <span className="label rv">The short version</span>
          <div className="case-story-grid">
            {c.story.map(([h, text]) => (
              <div className="rv" key={h}>
                <h3>{h}</h3>
                <p>{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="case-chapters">
        <div className="wrap">
          {c.chapters.map((ch, i) => (
            <div className="case-chapter" key={ch.src}>
              <header className="rv">
                <span className="case-num">{pad2(i + 1)}</span>
                <h2>{ch.title}</h2>
                <p>{ch.note}</p>
              </header>
              <figure className="case-shot rv">
                <a href={ch.src} target="_blank" rel="noopener" aria-label={`Open ${ch.title} full size`}>
                  <img src={ch.src} alt={ch.alt} width={ch.w} height={ch.h} loading="lazy" decoding="async" />
                </a>
                <figcaption>Tap to open full size ↗</figcaption>
              </figure>
            </div>
          ))}
        </div>
      </section>

      <section className="light-sec case-end">
        <div className="wrap">
          <h2 className="rv">Want something like this for your product?</h2>
          <div className="about-cta-acts rv">
            <a className="btn" href="#contact-form">Let's talk →</a>
            <a className="btn inv" href="#/project">See all projects</a>
          </div>
          {next && (
            <a className="case-next rv" href={`#/project/${next.slug}`}>
              <span>Next project</span>
              <b>{next.title} →</b>
            </a>
          )}
        </div>
      </section>
    </article>
  );
}
