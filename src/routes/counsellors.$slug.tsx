import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Ln, PageMissing, useReveal } from "../components/site";
import { twoTone } from "../lib/content";
import { profiles } from "../lib/counsellors";
import { counsellors, sessionFacts, site } from "../lib/nurospark";

export const Route = createFileRoute("/counsellors/$slug")({
  loader: ({ params }) => {
    const person = counsellors.find((item) => item.slug === params.slug);
    if (!person) throw notFound();
    return { person, profile: (person.old ? profiles[person.old] : undefined) ?? null };
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? [
          { title: `${loaderData.person.name}, ${loaderData.person.role} | Nurospark` },
          { name: "description", content: `${loaderData.person.name} is a ${loaderData.person.role} at Nurospark. ${loaderData.person.focus}.`.slice(0, 158) },
          { property: "og:title", content: `${loaderData.person.name} | Nurospark counselling` },
          { property: "og:description", content: `${loaderData.person.role}. ${loaderData.person.focus}.`.slice(0, 158) },
          { property: "og:type", content: "profile" },
          { name: "twitter:card", content: "summary_large_image" },
        ]
      : [{ title: "Counsellor not found | Nurospark" }, { name: "robots", content: "noindex" }],
  }),
  component: Profile,
  notFoundComponent: () => <PageMissing what="counsellor" to="/counsellors" label="See all counsellors" />,
  errorComponent: () => <PageMissing what="counsellor" to="/counsellors" label="See all counsellors" />,
});

function Profile() {
  const { person, profile } = Route.useLoaderData();
  useReveal();
  const [ink, dim] = twoTone(person.name);
  const [experience = "", languages = ""] = person.meta.split(" · ");
  // Booking stays with the existing site; a counsellor without a working page there goes to its list.
  const bookHref = person.old && profile ? `${site}/counsellor/${person.old}` : `${site}/counsellors`;
  const specialities = profile && profile.specialities.length > 0 ? profile.specialities : person.focus.split(", ").map((item) => item.charAt(0).toUpperCase() + item.slice(1));
  const others = counsellors.filter((item) => item.slug !== person.slug).slice(0, 4);
  const opening = (
    <>
      <nav className="crumb" aria-label="Breadcrumb"><Link to="/counsellors">Counselling</Link><span aria-hidden="true">/</span><span>{person.role}</span></nav>
      <h1><Ln>{ink}</Ln>{dim && <Ln><span className="dim">{dim}</span></Ln>}</h1>
    </>
  );
  const actions = (
    <div className="detail-actions">
      <div className="split-actions"><a className="btn" href={bookHref}><span>Book a session</span></a><Link className="link" to="/contact">Talk to our team first</Link></div>
      <small>Booking is completed on nurospark.com.</small>
    </div>
  );

  return (
    <main id="main">
      {person.src ? (
        <section className="split-hero profile-hero wrap">
          <div className="split-copy">{opening}<p>{profile?.about ?? `${person.role} at Nurospark, working with ${person.focus.charAt(0).toLowerCase()}${person.focus.slice(1)}.`}</p>{actions}</div>
          <div className="split-photo"><img src={person.src} style={{ objectPosition: person.pos }} width={600} height={750} fetchPriority="high" alt={`${person.name}, ${person.role} at Nurospark`} /></div>
        </section>
      ) : (
        <section className="page-hero detail-hero profile-hero wrap">
          {opening}
          <div className="hero-foot"><p>{profile?.about ?? `${person.role} at Nurospark, working with ${person.focus.charAt(0).toLowerCase()}${person.focus.slice(1)}.`}</p>{actions}</div>
        </section>
      )}

      <section className="wrap two-col tight-top profile-body">
        <dl className="deflist" data-reveal="rows">
          <div><dt>Experience</dt><dd>{experience.replace("yrs", "years")}</dd></div>
          <div><dt>Languages</dt><dd>{languages}</dd></div>
          {profile?.qualification && <div><dt>Qualification</dt><dd>{profile.qualification}</dd></div>}
        </dl>
        <div>
          <h2 data-reveal="lines"><Ln>Works</Ln><Ln><span className="dim">with.</span></Ln></h2>
          <ul className="topics" data-reveal="rows">{specialities.map((item) => <li key={item}>{item}</li>)}</ul>
        </div>
      </section>

      <section className="band-green">
        <div className="wrap two-col">
          <h2 data-reveal="lines"><Ln>What a session</Ln><Ln><span className="dim">is like.</span></Ln></h2>
          <dl className="deflist" data-reveal="rows">{sessionFacts.map(([title, text]) => <div key={title}><dt>{title}</dt><dd>{text}</dd></div>)}</dl>
        </div>
      </section>

      <section className="team wrap">
        <div className="team-head"><h2 data-reveal="lines"><Ln>Other</Ln><Ln><span className="dim">counsellors.</span></Ln></h2><p>Fit matters. If someone else feels closer to what you need, read their profile too.</p></div>
        <ul className="directory" data-reveal="rows">
          {others.map((item) => <li key={item.slug}><Link to="/counsellors/$slug" params={{ slug: item.slug }}><strong>{item.name}</strong><span>{item.role}</span><span>{item.focus}</span><small>{item.meta}</small><ArrowRight size={16} aria-hidden="true" /></Link></li>)}
        </ul>
        <Link className="link more-link" to="/counsellors" hash="directory">See all counsellors</Link>
      </section>
    </main>
  );
}
