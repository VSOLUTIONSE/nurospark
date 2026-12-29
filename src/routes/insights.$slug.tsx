import { createFileRoute, Link, notFound, useRouter, type ErrorComponentProps } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Blocks, Ln, PageError, PageMissing, useReveal } from "../components/site";
import { articles } from "../lib/articles";
import { loadArticle } from "../lib/content";

export const Route = createFileRoute("/insights/$slug")({
  loader: async ({ params }) => {
    const article = articles.find((item) => item.slug === params.slug);
    const content = article ? await loadArticle(article.slug) : null;
    if (!article || !content) throw notFound();
    return { article, content };
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? [
          { title: `${loaderData.article.title} | Nurospark` },
          { name: "description", content: loaderData.article.summary.slice(0, 158) },
          { property: "og:title", content: loaderData.article.title },
          { property: "og:description", content: loaderData.article.summary.slice(0, 158) },
          { property: "og:type", content: "article" },
          { name: "twitter:card", content: "summary_large_image" },
        ]
      : [{ title: "Article not found | Nurospark" }, { name: "robots", content: "noindex" }],
  }),
  component: ArticlePage,
  notFoundComponent: () => <PageMissing what="article" to="/insights" label="See all articles" />,
  errorComponent: ArticleError,
});

function ArticleError({ reset }: ErrorComponentProps) {
  const router = useRouter();
  return <PageError reset={() => { void router.invalidate(); reset(); }} />;
}

const longDate = (iso: string) => new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

function ArticlePage() {
  const { article, content } = Route.useLoaderData();
  useReveal();
  const at = articles.findIndex((item) => item.slug === article.slug);
  const next = [...articles.slice(at + 1), ...articles.slice(0, at)].slice(0, 3);
  return (
    <main id="main">
      <section className="page-hero detail-hero article-hero wrap">
        <nav className="crumb" aria-label="Breadcrumb"><Link to="/insights">Insights</Link><span aria-hidden="true">/</span><time dateTime={article.date}>{longDate(article.date)}</time></nav>
        <h1><Ln>{article.title}</Ln></h1>
      </section>

      <article className="article wrap">
        <aside className="article-aside">
          <small>By the Nurospark team</small>
          <Link className="link" to="/counsellors">Talk to a counsellor</Link>
          <Link className="link" to="/courses">Study psychology with us</Link>
        </aside>
        <Blocks blocks={content.blocks} heading="h2" />
      </article>

      <section className="band-green">
        <div className="wrap two-col">
          <h2 data-reveal="lines"><Ln>Keep</Ln><Ln><span className="dim">reading.</span></Ln></h2>
          <div className="assess-links" data-reveal="rows">
            {next.map((item) => <Link key={item.slug} to="/insights/$slug" params={{ slug: item.slug }}><span>{item.title}</span><ArrowRight size={18} /></Link>)}
          </div>
        </div>
      </section>
    </main>
  );
}
