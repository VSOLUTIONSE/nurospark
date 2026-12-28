import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import assessPhoto from "../assets/ns-assess.webp.asset.json";
import { Ln, useReveal } from "../components/site";
import { assessments, site } from "../lib/nurospark";

export const Route = createFileRoute("/assessments")({
  head: () => ({
    meta: [
      { title: "Mental health assessments | Nurospark" },
      { name: "description", content: "Short self-assessments on stress, mood, sleep, work-life balance, parenting and more. Five minutes each. A starting point for reflection, not a diagnosis." },
      { property: "og:title", content: "Mental health assessments | Nurospark" },
      { property: "og:description", content: "Five-minute self-assessments on stress, mood, sleep and more. For reflection, not diagnosis." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Assessments,
});

function Assessments() {
  useReveal();
  return (
    <main id="main">
      <section className="split-hero wrap">
        <div className="split-copy">
          <h1><Ln>Start with</Ln><Ln><span className="dim">a question.</span></Ln></h1>
          <p>Short self-assessments to help you reflect on how you are feeling. Each takes about five minutes. They are a starting point for reflection, not a clinical diagnosis.</p>
          <div className="split-actions"><a className="btn" href="#tests"><span>Choose an assessment</span><ArrowRight size={17} /></a><Link className="link" to="/counsellors">Prefer to talk to someone?</Link></div>
        </div>
        <div className="split-photo"><img src={assessPhoto.url} width={1100} height={1375} fetchPriority="high" alt="A woman sitting by a window, reflecting, with a notebook beside her" /></div>
      </section>

      <section id="tests" className="tests wrap" aria-label="Assessments">
        <ul data-reveal="rows">
          {assessments.map(([name, text, id]) => <li key={id}><a href={`${site}/assessment/start/${id}`}><h2>{name}</h2><p>{text}</p><small>5 min</small><ArrowRight size={20} aria-hidden="true" /></a></li>)}
        </ul>
        <small>Assessments open on nurospark.com.</small>
      </section>

      <section className="band-night">
        <div className="wrap two-col">
          <h2 data-reveal="lines"><Ln>Thinking of</Ln><Ln><span className="dim">studying psychology?</span></Ln></h2>
          <div className="band-copy">
            <p>The free career assessment helps you reflect on which psychology path may suit you before you choose a course.</p>
            <a className="btn btn-light" href={`${site}/nurospark-eligibility-test`}><span>Take the free career assessment</span><ArrowRight size={17} /></a>
          </div>
        </div>
      </section>

      <section className="wrap two-col">
        <h2 data-reveal="lines"><Ln>After</Ln><Ln><span className="dim">your result.</span></Ln></h2>
        <div className="assess-links" data-reveal="rows">
          <Link to="/counsellors"><span>Talk it through with a counsellor</span><ArrowRight size={18} /></Link>
          <Link to="/courses"><span>Learn the psychology behind it</span><ArrowRight size={18} /></Link>
          <Link to="/contact"><span>Ask the team a question</span><ArrowRight size={18} /></Link>
        </div>
      </section>
    </main>
  );
}
