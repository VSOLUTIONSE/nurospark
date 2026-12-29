import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Ln, useReveal } from "../components/site";
import { articles } from "../lib/articles";

export const Route = createFileRoute("/insights/")({
  head: () => ({
    meta: [
      { title: "Insights and articles | Nurospark" },
      { name: "description", content: "Articles from Nurospark on psychology, counselling, careers in mental health and everyday wellbeing." },
      { property: "og:title", content: "Insights and articles | Nurospark" },
      { property: "og:description", content: "Psychology, counselling, careers in mental health and everyday wellbeing." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Insights,
});

const shortDate = (iso: string) => new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });

function Insights() {
  useReveal();
  const [latest, ...rest] = articles;
  const years = [...new Set(rest.map((article) => article.date.slice(0, 4)))];
  return (
    <main id="main">
      <section className="page-hero wrap">
        <h1><Ln>Insights</Ln><Ln><span className="dim">and articles.</span></Ln></h1>
        <div className="hero-foot"><p>Writing from the Nurospark team on psychology, counselling, careers in mental health and everyday wellbeing.</p></div>
      </section>

      {latest && (
        <section className="feature-band">
          <Link className="feature wrap" to="/insights/$slug" params={{ slug: latest.slug }}>
            <div><small>Latest · {shortDate(latest.date)}</small><h2>{latest.title}</h2></div>
            <div><p>{latest.summary}</p><span className="link">Read the article <ArrowRight size={16} aria-hidden="true" /></span></div>
          </Link>
        </section>
      )}

      <section className="catalog wrap" aria-label="All articles">
        {years.map((year) => (
          <div className="catalog-group" key={year}>
            <div className="catalog-head"><h2 data-reveal="lines"><Ln>{year}</Ln></h2></div>
            <ul className="ledger" data-reveal="rows">
              {rest.filter((article) => article.date.startsWith(year)).map((article) => <li key={article.slug}><Link to="/insights/$slug" params={{ slug: article.slug }}><span>{article.title}</span><small>{shortDate(article.date).slice(0, -5)}</small><ArrowRight size={18} aria-hidden="true" /></Link></li>)}
            </ul>
          </div>
        ))}
      </section>
    </main>
  );
}
