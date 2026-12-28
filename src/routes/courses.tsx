import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import coursesPhoto from "../assets/ns-courses.webp.asset.json";
import { ExpandingPhoto, Ln, ScrollWords, useReveal } from "../components/site";
import { courseGroups, methods, site } from "../lib/nurospark";

export const Route = createFileRoute("/courses")({
  head: () => ({
    meta: [
      { title: "Psychology courses | Nurospark" },
      { name: "description", content: "Certificates, short courses, diplomas and a master's programme in psychology and counselling, taught live with real case discussions." },
      { property: "og:title", content: "Psychology courses | Nurospark" },
      { property: "og:description", content: "Certificates, short courses, diplomas and a master's programme, taught live with real cases." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Courses,
});

function Courses() {
  useReveal();
  return (
    <main id="main">
      <section className="page-hero wrap">
        <h1><Ln>Learn psychology</Ln><Ln><span className="dim">you can use.</span></Ln></h1>
        <div className="hero-foot">
          <p>Certificates, short courses, diplomas and a master’s programme. Designed for beginners, taught live, and built around real cases.</p>
          <nav className="hero-choices" aria-label="Course categories">
            {courseGroups.map((group) => <a key={group.id} href={`#${group.id}`}><span>{group.title}</span><small>{group.courses.length === 1 ? "1 course" : `${group.courses.length} courses`}</small><ArrowRight size={18} /></a>)}
          </nav>
        </div>
      </section>
      <ExpandingPhoto src={coursesPhoto.url} position="50% 45%" alt="Two learners sketching a case study together in a notebook" />

      <section className="catalog wrap" aria-label="All courses">
        {courseGroups.map((group) => (
          <div className="catalog-group" id={group.id} key={group.id}>
            <div className="catalog-head">
              <h2 data-reveal="lines"><Ln>{group.title}</Ln></h2>
              <p>{group.note}</p>
              <a className="link" href={`${site}${group.path}`}>Open this category</a>
            </div>
            <ul className="ledger" data-reveal="rows">
              {group.courses.map((course) => <li key={course.path}><a href={`${site}${course.path}`}><span>{course.name}</span>{course.tag ? <small>{course.tag}</small> : <i />}<ArrowRight size={18} aria-hidden="true" /></a></li>)}
            </ul>
          </div>
        ))}
      </section>

      <section className="band-night">
        <div className="wrap two-col">
          <h2 data-reveal="lines"><Ln>How every</Ln><Ln>course <span className="dim">is taught.</span></Ln></h2>
          <dl className="deflist" data-reveal="rows">{methods.map(([title, text]) => <div key={title}><dt>{title}</dt><dd>{text}</dd></div>)}</dl>
        </div>
      </section>

      <section className="statement wrap">
        <figure>
          <blockquote><ScrollWords text="“Before joining Nuro Spark’s Counseling Psychology Diploma, I was unsure if I could ever make a career in this field. The trainers not only taught psychology but also helped me understand how to connect with people. Today, I feel more confident and motivated to start my own practice.”" /></blockquote>
          <figcaption className="credit"><span>Rohit S., Delhi</span><span>Nurospark student</span></figcaption>
        </figure>
      </section>

      <section className="wrap two-col tight-top">
        <h2 data-reveal="lines"><Ln>Not sure</Ln><Ln><span className="dim">which one fits?</span></Ln></h2>
        <div className="assess-links" data-reveal="rows">
          <a href={`${site}/nurospark-eligibility-test`}><span>Take the free career assessment</span><ArrowRight size={18} /></a>
          <Link to="/contact"><span>Ask about fees and schedules</span><ArrowRight size={18} /></Link>
          <Link to="/about"><span>Read about how Nurospark teaches</span><ArrowRight size={18} /></Link>
        </div>
      </section>
    </main>
  );
}
