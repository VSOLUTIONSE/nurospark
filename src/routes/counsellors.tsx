import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowRight, Plus } from "lucide-react";
import roomPhoto from "../assets/real-therapy.webp.asset.json";
import { Ln, useReveal } from "../components/site";
import { areas, directory, people, site } from "../lib/nurospark";

export const Route = createFileRoute("/counsellors")({
  head: () => ({
    meta: [
      { title: "Counselling | Nurospark" },
      { name: "description", content: "Confidential counselling with Nurospark's psychologists, online or in person. Browse profiles, choose who feels right and book a session." },
      { property: "og:title", content: "Counselling | Nurospark" },
      { property: "og:description", content: "Confidential counselling, online or in person. Browse profiles and book a session." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Counsellors,
});

const facts: [string, string][] = [
  ["Confidential", "Your privacy comes first. What you share in a session stays between you and your counsellor."],
  ["On your schedule", "Book a time that suits you: early morning, evenings or weekends, online or in person."],
  ["Your format", "Video call, audio call or text chat. Pick what feels most comfortable and change it between sessions."],
];
const steps: [string, string][] = [
  ["Browse profiles", "Explore counsellors by specialisation, language and experience."],
  ["Choose your counsellor", "Read bios, check qualifications and pick the professional who feels right for you."],
  ["Book a session", "Select your preferred date, time and session type."],
  ["Begin", "Attend your confidential session and take your first step toward positive change."],
];
const faqs: [string, string][] = [
  ["Are the counsellors certified?", "Yes. Nurospark verifies each counsellor’s academic degrees, professional licences and relevant certifications before they join."],
  ["Is my information kept private?", "Yes. Sessions and personal information are covered by Nurospark’s privacy policy, and your data is never sold or shared with third parties."],
  ["How do I choose the right counsellor?", "Browse profiles by specialisation, language and experience. If you would like help choosing, contact the team and they will guide you."],
  ["Can I change my counsellor?", "Yes. Compatibility matters, and you can switch to a different counsellor if you are not comfortable."],
  ["What session formats are available?", "Video calls, audio calls and text-based chat. You can pick the format that makes you most comfortable, and switch between sessions."],
];

function Areas() {
  const [active, setActive] = useState(0);
  const area = areas[active] ?? areas[0];
  return (
    <section className="areas">
      <div className="wrap">
        <h2 data-reveal="lines"><Ln>Every mind is different.</Ln><Ln><span className="dim">So is our approach.</span></Ln></h2>
        <div className="areas-grid">
          <div className="areas-list" role="group" aria-label="Areas of support">
            {areas.map((item, i) => <button key={item.name} type="button" aria-pressed={i === active} onClick={() => setActive(i)}>{item.name}</button>)}
          </div>
          {area && (
            <div className="areas-panel" key={area.name} aria-live="polite">
              <p>{area.text}</p>
              <ul>{area.topics.map((topic) => <li key={topic}><small>{topic}</small></li>)}</ul>
              <a className="btn" href="#directory"><span>Find a counsellor</span><ArrowRight size={17} /></a>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

function Counsellors() {
  useReveal();
  return (
    <main id="main">
      <section className="split-hero wrap">
        <div className="split-copy">
          <h1><Ln>Someone</Ln><Ln>to <span className="dim">talk to.</span></Ln></h1>
          <p>You do not have to face this alone. Nurospark’s counsellors offer confidential, compassionate guidance, online or in person, on your schedule.</p>
          <div className="split-actions"><a className="btn" href="#directory"><span>Browse counsellors</span><ArrowRight size={17} /></a><Link className="link" to="/contact">Talk to our team first</Link></div>
        </div>
        <div className="split-photo"><img src={roomPhoto.url} width={1800} height={1200} fetchPriority="high" alt="A psychologist and client talking in a counselling room" /></div>
      </section>

      <dl className="facts" data-reveal="rows">{facts.map(([title, text]) => <div key={title}><dt>{title}</dt><dd>{text}</dd></div>)}</dl>

      <section className="steps wrap">
        <h2 data-reveal="lines"><Ln>From first look</Ln><Ln><span className="dim">to first session.</span></Ln></h2>
        <ol data-reveal="rows">{steps.map(([title, text]) => <li key={title}><h3>{title}</h3><p>{text}</p></li>)}</ol>
      </section>

      <Areas />

      <section id="directory" className="team wrap">
        <div className="team-head">
          <h2 data-reveal="lines"><Ln>Meet the</Ln><Ln><span className="dim">counsellors.</span></Ln></h2>
          <p>Open a profile to read more and book a session. Profiles and booking open on nurospark.com.</p>
        </div>
        <ul className="people">
          {people.map((person) => <li key={person.name} data-reveal="clip"><a href={person.href}>
            <div className="portrait"><img src={person.src} style={{ objectPosition: person.pos }} loading="lazy" width={600} height={750} alt={`${person.name}, ${person.role} at Nurospark`} /></div>
            <h3>{person.name}</h3><p>{person.role}</p><small>{person.meta}</small><p className="focus">{person.focus}</p>
          </a></li>)}
        </ul>
        <ul className="directory" data-reveal="rows">
          {directory.map(([name, role, meta, focus, slug]) => <li key={name}><a href={slug ? `${site}/counsellor/${slug}` : `${site}/counsellors`}>
            <strong>{name}</strong><span>{role}</span><span>{focus}</span><small>{meta}</small><ArrowRight size={16} aria-hidden="true" />
          </a></li>)}
        </ul>
      </section>

      <section className="faq wrap">
        <h2 data-reveal="lines"><Ln>Before your</Ln><Ln><span className="dim">first session.</span></Ln></h2>
        <div className="faq-list" data-reveal="rows">{faqs.map(([question, answer]) => <details key={question}><summary>{question}<Plus size={18} aria-hidden="true" /></summary><p>{answer}</p></details>)}</div>
      </section>
    </main>
  );
}
