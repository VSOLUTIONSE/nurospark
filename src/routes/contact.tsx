import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import contactPhoto from "../assets/real-contact.webp.asset.json";
import { Ln, useReveal } from "../components/site";
import { contact } from "../lib/nurospark";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact Nurospark | Talk to us" },
      { name: "description", content: "Call or email Nurospark about psychology courses, fees, schedules or counselling sessions, or visit the office in Noida." },
      { property: "og:title", content: "Contact Nurospark" },
      { property: "og:description", content: "Call, email or visit Nurospark about courses or counselling." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Contact,
});

function Contact() {
  useReveal();
  return (
    <main id="main">
      <section className="page-hero wrap">
        <h1><Ln>Talk <span className="dim">to us.</span></Ln></h1>
        <div className="hero-foot"><p>Ask about courses, fees and schedules, or about finding a counsellor. A person on the Nurospark team will help you work out the next step.</p></div>
      </section>

      <section className="channels wrap" aria-label="Ways to reach Nurospark">
        <small>Call</small>
        <a href={contact.phoneHref}>{contact.phone}</a>
        <small>Write</small>
        <a href={`mailto:${contact.email}`}>{contact.email}</a>
      </section>

      <section className="contact-grid wrap band-green">
        <div className="curriculum-photo" data-reveal="clip"><img src={contactPhoto.url} width={1100} height={1375} loading="lazy" alt="A customer support professional wearing a headset" /></div>
        <div>
          <dl className="deflist" data-reveal="rows">
            <div><dt>Visit</dt><dd>{contact.address[0]}<br />{contact.address[1]}<br /><a className="link" href={contact.map}>Open in Google Maps</a></dd></div>
            <div><dt>Hours</dt><dd>{contact.hours}</dd></div>
          </dl>
          <h2 data-reveal="lines"><Ln>Or start</Ln><Ln><span className="dim">from here.</span></Ln></h2>
          <div className="assess-links" data-reveal="rows">
            <Link to="/courses"><span>I want to learn psychology</span><ArrowRight size={18} /></Link>
            <Link to="/counsellors"><span>I’m looking for counselling</span><ArrowRight size={18} /></Link>
            <Link to="/assessments"><span>I’m not sure yet</span><ArrowRight size={18} /></Link>
          </div>
        </div>
      </section>
    </main>
  );
}
