import "./Services.css";

const SERVICES = [
  {
    title: "SaaS product design",
    text: "I design the whole thing, from the first user flow to the final screens your developers will build from.",
    items: ["User flows and app structure", "Wireframes and polished UI", "Files your developers will actually like"],
    icon: (
      <>
        <rect x="4" y="8" width="48" height="36" rx="8" />
        <path d="M4 18h48M14 52h28M28 44v8" />
        <circle cx="11" cy="13" r="1.5" fill="currentColor" />
        <circle cx="17" cy="13" r="1.5" fill="currentColor" />
      </>
    ),
  },
  {
    title: "Dashboards & data UI",
    text: "Lots of numbers can feel overwhelming. I turn them into screens people can read quickly and actually use.",
    items: ["KPI and analytics dashboards", "Tables, filters and admin panels", "Charts that are easy to read"],
    icon: (
      <>
        <rect x="4" y="4" width="48" height="48" rx="8" />
        <path d="M14 40V30M24 40V20M34 40V26M44 40V14" />
      </>
    ),
  },
  {
    title: "Web app interfaces",
    text: "Clean and consistent screens made from reusable components, so everything stays neat as your product grows.",
    items: ["Component libraries and design systems", "Layouts that work on every screen size", "Small interactions that feel nice to use"],
    icon: <path d="M20 16 8 28l12 12M36 16l12 12-12 12M31 10l-6 36" />,
  },
];

export const STEPS = [
  ["Listen", "We chat about your users, your goals and what isn't working right now."],
  ["Map", "I sketch out the flows and wireframes first so we agree on the structure early."],
  ["Design", "Then I design the real screens, build a prototype and we go back and forth on feedback."],
  ["Hand off", "You get clean files and clear specs, and I'm around if your developers have questions."],
];

export default function Services() {
  return (
    <section className="svc-sec" id="services">
      <div className="wrap">
        <span className="label rv">What I do</span>
        <h2 className="rv">Here's what I can help you with</h2>
        <div className="svc">
          {SERVICES.map((s) => (
            <article className="rv" key={s.title}>
              <svg className="ico" viewBox="0 0 56 56" fill="none" stroke="currentColor" strokeWidth="3" aria-hidden="true">
                {s.icon}
              </svg>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
              <ul>
                {s.items.map((it) => <li key={it}>{it}</li>)}
              </ul>
            </article>
          ))}
        </div>
        <div className="how rv" aria-label="How I work">
          {STEPS.map(([title, text]) => (
            <div key={title}><b>{title}</b><p>{text}</p></div>
          ))}
        </div>
      </div>
    </section>
  );
}
