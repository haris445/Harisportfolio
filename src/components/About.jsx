import "./About.css";

const TRAITS = ["Product thinking", "Interaction design", "AI design", "Brand"];

export default function About() {
  return (
    <section className="light-sec" id="about">
      <div className="wrap">
        <div className="about">
          <h2 className="rv ab-h">Hey, I'm Haris. Nice to meet you!</h2>
          <div className="me rv">
            <div className="card">
              <img src="/images/haris.webp" alt="Haris at his laptop, deep in thought" />
            </div>
            <span className="tag">// me, thinking too hard</span>
          </div>
          <div className="rv">
            <span className="label">About me</span>
            <p>I'm a UI/UX designer and I've been doing this for more than three years. Most of my work is SaaS products, dashboards and web apps.</p>
            <p>The thing I care about most is pretty simple. People should get how your product works without anyone explaining it to them. If they have to stop and figure things out, something's off and I want to fix it.</p>
            <ul className="traits">
              {TRAITS.map((t) => <li key={t}>{t}</li>)}
            </ul>
            <a className="btn" href="#/about">Get to know me deeper →</a>
          </div>
        </div>
      </div>
    </section>
  );
}
