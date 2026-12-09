import { SKILLS } from "../data.js";
import { extLinkProps } from "../utils.js";
import { STEPS } from "./Services.jsx";
import Journey from "./Journey.jsx";
import "./About.css";
import "./AboutPage.css";

const VALUES = [
  ["Easy to get", "People should understand your product without anyone explaining it. If they have to stop and squint, I go back and fix it."],
  ["Calm with lots of data", "Dashboards and tables get busy fast. I keep them calm so people find the number they need without digging."],
  ["Easy to build", "I hand off tidy files and clear specs, so your developers aren't left guessing what I meant."],
];

export default function AboutPage() {
  return (
    <>
      <section className="light-sec about-intro" id="about-me">
        <div className="wrap">
          <a className="page-back rv" href="#about">← Back to home</a>
          <div className="about-intro-grid">
            <div>
              <span className="label rv">About me</span>
              <h1 className="rv">Hey, I'm Haris</h1>
              <p className="rv">I'm a UI/UX designer from Hyderabad, Pakistan, and I've been at it for 3+ years. I mostly work on SaaS products, dashboards and web apps, for teams here at home and for clients in France and the USA.</p>
              <p className="rv">I studied Software Engineering at the University of Sindh, so I know what happens to a design once it reaches the developers.</p>
              <p className="rv">I like taking something complicated and making it feel simple. If someone opens your product and gets it straight away, with no tutorial and no help doc, that's a win for me.</p>
            </div>
            <div className="me me-sticker rv">
              <div className="card">
                <img src="/images/haris-about.png" alt="Haris, smiling a little, as a sticker with sparkles around him" width="1000" height="962" />
              </div>
              <span className="tag">// yep, still me</span>
            </div>
          </div>
        </div>
      </section>

      <section className="about-values">
        <div className="wrap">
          <span className="label rv">What I care about</span>
          <h2 className="rv">The stuff I keep coming back to</h2>
          <div className="values">
            {VALUES.map(([title, text], i) => (
              <article className="rv" key={title}>
                <span className="num">0{i + 1}</span>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="blue-sec about-work">
        <div className="wrap">
          <span className="label rv">How I work</span>
          <h2 className="rv">Four steps, no surprises</h2>
          <ol className="work-steps">
            {STEPS.map(([title, text], i) => (
              <li className="rv" key={title}>
                <span>{i + 1}</span>
                <b>{title}</b>
                <p>{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="about-skills">
        <div className="wrap">
          <span className="label rv">What I'm good at</span>
          <h2 className="rv">Things I bring to the table</h2>
          <ul className="skill-cloud rv">
            {[...SKILLS, "SaaS", "Dashboards", "Web and mobile", "Design systems", "Wireframing", "Prototyping", "User research", "Usability testing", "Figma", "Adobe XD", "Photoshop"].map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
        </div>
      </section>

      <Journey />

      <section className="about-cta">
        <div className="wrap">
          <h2 className="rv">That's me. Now tell me about you!</h2>
          <div className="about-cta-acts rv">
            <a className="btn" href="#contact-form">Say hello →</a>
            <a className="btn inv" {...extLinkProps("linkedin")}>Find me on LinkedIn ↗</a>
          </div>
        </div>
      </section>
    </>
  );
}
