import { createFileRoute, Link, notFound, useRouter, type ErrorComponentProps } from "@tanstack/react-router";
import { ArrowRight, Clock, GraduationCap, Languages, MonitorPlay, Plus, Wallet } from "lucide-react";
import { Blocks, Ln, PageError, PageMissing, useReveal } from "../components/site";
import { loadCourse, twoTone } from "../lib/content";
import { allCourses, site } from "../lib/nurospark";

export const Route = createFileRoute("/courses/$slug")({
  loader: async ({ params }) => {
    const course = allCourses.find((item) => item.slug === params.slug);
    const content = course ? await loadCourse(course.slug) : null;
    if (!course || !content) throw notFound();
    return { course, content };
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? [
          { title: `${loaderData.course.name} | Nurospark` },
          { name: "description", content: loaderData.content.intro.slice(0, 155) },
          { property: "og:title", content: `${loaderData.course.name} | Nurospark` },
          { property: "og:description", content: loaderData.content.intro.slice(0, 155) },
          { property: "og:type", content: "website" },
          { name: "twitter:card", content: "summary_large_image" },
        ]
      : [{ title: "Course not found | Nurospark" }, { name: "robots", content: "noindex" }],
  }),
  component: CoursePage,
  notFoundComponent: () => <PageMissing what="course" to="/courses" label="See all courses" />,
  errorComponent: CourseError,
});

function CourseError({ reset }: ErrorComponentProps) {
  const router = useRouter();
  return <PageError reset={() => { void router.invalidate(); reset(); }} />;
}

function CoursePage() {
  const { course, content } = Route.useLoaderData();
  useReveal();
  const [ink, dim] = twoTone(course.name);
  const applyHref = `${site}${course.path}`;
  const others = allCourses.filter((item) => item.groupId === course.groupId && item.slug !== course.slug).slice(0, 4);
  const spec = [
    { label: "Duration", value: content.duration, Icon: Clock },
    { label: "How it runs", value: content.mode, Icon: MonitorPlay },
    { label: "Who can join", value: content.eligibility, Icon: GraduationCap },
    { label: "Fee", value: content.fee, Icon: Wallet },
    { label: "Taught in", value: content.language, Icon: Languages },
  ].filter((item) => item.value);

  return (
    <main id="main">
      <section className="page-hero detail-hero wrap">
        <nav className="crumb" aria-label="Breadcrumb"><Link to="/courses">Courses</Link><span aria-hidden="true">/</span><Link to="/courses" hash={course.groupId}>{course.groupTitle}</Link></nav>
        <h1><Ln>{ink} <span className="dim">{dim}</span></Ln></h1>
        <div className="hero-foot">
          <p>{content.intro}</p>
          <div className="detail-actions">
            <div className="split-actions"><a className="btn" href={applyHref}><span>Apply for this course</span></a><Link className="link" to="/contact">Ask about fees and schedules</Link></div>
            <small>Applications are completed on nurospark.com.</small>
          </div>
        </div>
      </section>

      <dl className="spec" data-reveal="rows">
        {spec.map(({ label, value, Icon }) => <div key={label}><dt><Icon size={18} aria-hidden="true" />{label}</dt><dd>{value}</dd></div>)}
      </dl>

      {content.overview.length > 0 && (
        <section className="wrap two-col tight-top">
          <h2 className="sticky-head" data-reveal="lines"><Ln>What this</Ln><Ln><span className="dim">course gives you.</span></Ln></h2>
          <Blocks blocks={content.overview} />
        </section>
      )}

      {content.modules.length > 0 && (
        <section className="band-green">
          <div className="wrap two-col">
            <div className="sticky-head band-copy">
              <h2 data-reveal="lines"><Ln>What you</Ln><Ln><span className="dim">will study.</span></Ln></h2>
              <p>{content.modules.length} parts, taught live with case discussions and practice. Open a part to see its topics.</p>
            </div>
            <div className="faq-list modules">
              {content.modules.map((module, i) => <details key={module.title + i} open={i === 0}><summary>{module.title}<Plus size={18} aria-hidden="true" /></summary><Blocks blocks={module.blocks} heading="h4" /></details>)}
            </div>
          </div>
        </section>
      )}

      <section className="wrap two-col">
        <h2 data-reveal="lines"><Ln>Ready when</Ln><Ln><span className="dim">you are.</span></Ln></h2>
        <div className="assess-links" data-reveal="rows">
          <a href={applyHref}><span>Apply for {course.name}</span><ArrowRight size={18} /></a>
          <Link to="/career-assessment"><span>Check which path suits you first</span><ArrowRight size={18} /></Link>
          <Link to="/contact"><span>Talk to the team</span><ArrowRight size={18} /></Link>
        </div>
      </section>

      {others.length > 0 && (
        <section className="wrap catalog-group more">
          <div className="catalog-head"><h2 data-reveal="lines"><Ln>More {course.groupTitle.toLowerCase()}</Ln></h2><Link className="link" to="/courses">See all courses</Link></div>
          <ul className="ledger" data-reveal="rows">
            {others.map((item) => <li key={item.slug}><Link to="/courses/$slug" params={{ slug: item.slug }}><span>{item.name}</span>{item.tag ? <small>{item.tag}</small> : <i />}<ArrowRight size={18} aria-hidden="true" /></Link></li>)}
          </ul>
        </section>
      )}
    </main>
  );
}
