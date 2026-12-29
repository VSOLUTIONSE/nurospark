import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowRight, BookOpen, CalendarDays, CircleCheck, Scale } from "lucide-react";
import { Ln, PageMissing, useReveal } from "../components/site";
import { assessments, site } from "../lib/nurospark";

export const Route = createFileRoute("/assessments/$id")({
  loader: ({ params }) => {
    const test = assessments.find(([, , id]) => String(id) === params.id);
    if (!test) throw notFound();
    return { name: test[0], text: test[1], id: test[2] };
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? [
          { title: `${loaderData.name} | Nurospark assessments` },
          { name: "description", content: `${loaderData.text} A five minute self-assessment, not a clinical diagnosis.`.slice(0, 158) },
          { property: "og:title", content: `${loaderData.name} | Nurospark` },
          { property: "og:description", content: loaderData.text.slice(0, 158) },
          { property: "og:type", content: "website" },
          { name: "twitter:card", content: "summary_large_image" },
        ]
      : [{ title: "Assessment not found | Nurospark" }, { name: "robots", content: "noindex" }],
  }),
  component: TestIntro,
  notFoundComponent: () => <PageMissing what="assessment" to="/assessments" label="See all assessments" />,
  errorComponent: () => <PageMissing what="assessment" to="/assessments" label="See all assessments" />,
});

const reminders = [
  { text: "Read each statement carefully", Icon: BookOpen },
  { text: "Think about your last two weeks", Icon: CalendarDays },
  { text: "Choose the response you relate to most", Icon: CircleCheck },
  { text: "There are no right or wrong answers", Icon: Scale },
];

function TestIntro() {
  const test = Route.useLoaderData();
  useReveal();
  const others = assessments.filter(([, , id]) => id !== test.id).slice(0, 3);
  return (
    <main id="main">
      <section className="page-hero detail-hero wrap">
        <nav className="crumb" aria-label="Breadcrumb"><Link to="/assessments">Assessments</Link><span aria-hidden="true">/</span><span>About 5 minutes</span></nav>
        <h1><Ln>{test.name}</Ln></h1>
        <div className="hero-foot">
          <p>{test.text}</p>
          <div className="detail-actions">
            <div className="split-actions"><a className="btn" href={`${site}/start-5-min-assisnment/${test.id}`}><span>Start the assessment</span></a><Link className="link" to="/counsellors">Prefer to talk to someone?</Link></div>
            <small>The questions and your result open on nurospark.com.</small>
          </div>
        </div>
      </section>

      <section className="band-green band-gap">
        <div className="wrap two-col">
          <div className="band-copy">
            <h2 data-reveal="lines"><Ln>Before</Ln><Ln><span className="dim">you start.</span></Ln></h2>
            <p>This is not a diagnosis tool. For a professional evaluation, book a session with one of our counsellors.</p>
          </div>
          <ul className="reminders" data-reveal="rows">{reminders.map(({ text, Icon }) => <li key={text}><span className="row-icon"><Icon size={20} aria-hidden="true" /></span>{text}</li>)}</ul>
        </div>
      </section>

      <section className="tests wrap more-tests" aria-label="Other assessments">
        <h2 className="section-title" data-reveal="lines"><Ln>Other <span className="dim">assessments.</span></Ln></h2>
        <ul data-reveal="rows">
          {others.map(([name, text, id]) => <li key={id}><Link to="/assessments/$id" params={{ id: String(id) }}><h3>{name}</h3><p>{text}</p><small>5 min</small><ArrowRight size={20} aria-hidden="true" /></Link></li>)}
        </ul>
      </section>
    </main>
  );
}
