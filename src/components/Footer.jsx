import { useState } from "react";
import { ME, EMAILJS } from "../data.js";
import { extLinkProps } from "../utils.js";
import WarpText from "./WarpText.jsx";
import "./Footer.css";

const NEEDS = ["SaaS product", "Dashboard", "Web app", "Redesign", "Not sure yet"];
const DEFAULT_NOTE = "It lands straight in my inbox. I usually reply within a day.";
// Messages go out through EmailJS's REST API (same thing their SDK calls), to the
// inbox connected to the EmailJS service. IDs live in data.js.
const EMAILJS_URL = "https://api.emailjs.com/api/v1.0/email/send";
const EMAILJS_READY = Boolean(EMAILJS.serviceId && EMAILJS.templateId && EMAILJS.publicKey);
const EMPTY = { name: "", email: "", msg: "" };

function ContactForm() {
  const [form, setForm] = useState(EMPTY);
  const [needs, setNeeds] = useState([]);
  const [note, setNote] = useState(DEFAULT_NOTE);
  const [sending, setSending] = useState(false);

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));
  const toggleNeed = (n) => setNeeds((cur) => (cur.includes(n) ? cur.filter((x) => x !== n) : [...cur, n]));

  const onSubmit = async (e) => {
    e.preventDefault();
    if (sending) return;
    const name = form.name.trim(), email = form.email.trim(), msg = form.msg.trim();
    if (!name || !/^\S+@\S+\.\S+$/.test(email) || !msg) {
      setNote("Please fill in your name, your email and a short message.");
      return;
    }
    const need = needs.join(", ") || "Not specified";
    // Spam trap: a hidden checkbox only bots tick. (Not a text box: Chrome autofill fills those.)
    if (e.target.botcheck.checked) return;
    if (!EMAILJS_READY) {
      console.warn("Contact form: add your EmailJS serviceId, templateId and publicKey in src/data.js");
      setNote(`The form isn't connected yet. Please email me at ${ME.email}`);
      return;
    }

    setSending(true);
    setNote("Sending…");
    // Never leave people stuck on "Sending…": give up after 30 seconds.
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 30000);
    const slow = setTimeout(() => setNote("Still sending, hang on a sec…"), 8000);
    try {
      const res = await fetch(EMAILJS_URL, {
        signal: ctrl.signal,
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          service_id: EMAILJS.serviceId,
          template_id: EMAILJS.templateId,
          user_id: EMAILJS.publicKey,
          // These names match the {{variables}} in the EmailJS template.
          template_params: {
            title: `New project enquiry from ${name}`, // → {{title}}
            name,                                     // → {{name}}
            email,                                    // → {{email}}
            reply_to: email,                          // → {{reply_to}}
            needs: need,                              // → {{needs}}
            time: new Date().toLocaleString(),        // → {{time}}
            message: msg,                             // → {{message}}
          },
        }),
      });
      if (!res.ok) throw new Error(await res.text().catch(() => "Send failed"));
      setForm(EMPTY);
      setNeeds([]);
      setNote(`Thanks ${name.split(" ")[0]}, got it! I'll get back to you within a day.`);
    } catch (err) {
      console.warn("Contact form failed:", err?.message || err);
      setNote(`Hmm, that didn't go through. Try again, or email me at ${ME.email}`);
    } finally {
      clearTimeout(timer);
      clearTimeout(slow);
      setSending(false);
    }
  };

  return (
    <form id="contact-form" className="rv" noValidate onSubmit={onSubmit}>
      {/* Hidden from people; spam bots tick it and get ignored. */}
      <input type="checkbox" name="botcheck" className="hp" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <label>Your name<input name="name" autoComplete="name" required value={form.name} onChange={set("name")} /></label>
      <label>Your email<input name="email" type="email" autoComplete="email" required value={form.email} onChange={set("email")} /></label>
      <fieldset className="needs">
        <legend>What do you need?</legend>
        <div className="chips">
          {NEEDS.map((n) => (
            <label key={n}>
              <input type="checkbox" checked={needs.includes(n)} onChange={() => toggleNeed(n)} />
              <span>{n}</span>
            </label>
          ))}
        </div>
      </fieldset>
      <label>Tell me about your project<textarea name="msg" required placeholder="What are you building and who is it for?" value={form.msg} onChange={set("msg")} /></label>
      <button className="btn" type="submit" style={{ justifySelf: "start" }} disabled={sending} aria-busy={sending}>{sending ? "Sending…" : "Say hello →"}</button>
      <p className="form-note" role="status">{note}</p>
    </form>
  );
}

export default function Footer() {
  const [copied, setCopied] = useState("");

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(ME.email);
      setCopied("Copied!");
    } catch {
      setCopied("Select the address to copy it");
    }
    setTimeout(() => setCopied(""), 2200);
  };

  return (
    <footer id="contact">
      <div className="wrap">
        <WarpText text="Haris." className="big" href="#top" />
        <h2 className="rv foot-h">Got a project in mind? Let's talk!</h2>
        <div className="contact">
          <div>
            <div className="mail rv">
              <code>{ME.email}</code>
              <button className="btn" type="button" onClick={copyEmail}>Copy email</button>
              <span className={`copied${copied ? " show" : ""}`} role="status">{copied}</span>
            </div>
            <p className="rv" style={{ maxWidth: "40ch", margin: 0 }}>
              You can also find me on <a {...extLinkProps("linkedin")}>LinkedIn</a>. I usually reply within a day.
            </p>
            <ol className="next rv">
              <li><b>You send a message</b><span>Just a few lines about what you're building and who it's for.</span></li>
              <li><b>We hop on a call</b><span>We talk about your goals, your timeline and what you need.</span></li>
              <li><b>I start designing</b><span>Flows first, then screens, and I keep you posted the whole way.</span></li>
            </ol>
          </div>
          <ContactForm />
        </div>
        <div className="flinks">
          <div>
            <a href="#top">Home</a><a href="#/about">About</a><a href="#work">Work</a><a href="#/project">Projects</a><a href="#journey">Journey</a>
          </div>
          <div>
            <a {...extLinkProps("linkedin")}>LinkedIn ↗</a>
            <span>© {new Date().getFullYear()} Haris</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
