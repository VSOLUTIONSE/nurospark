import { createFileRoute, Link } from "@tanstack/react-router";
import { useRef, type ReactNode } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { ArrowRight } from "lucide-react";
import groupPhoto from "../assets/real-group.webp.asset.json";
import { ExpandingPhoto, Ln, ScrollWords, useReveal } from "../components/site";
import { voices } from "../lib/nurospark";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Nurospark | Where learning meets transformation" },
      { name: "description", content: "Nurospark makes psychology education engaging, practical and impactful, and connects people with counsellors. Read our vision, mission and how we teach." },
      { property: "og:title", content: "About Nurospark" },
      { property: "og:description", content: "Psychology education that is engaging, practical and impactful. Our vision, mission and people." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: About,
});

const reasons: [string, string][] = [
  ["Develop emotional intelligence", "Manage emotions effectively, build strong relationships and cultivate self-awareness for a fulfilling and purposeful life."],
  ["Advance your psychology career", "Master human behaviour, enhance interpersonal skills and build a strong professional foundation."],
  ["Mentorship and placement support", "Access mentorship and placement opportunities through Nurospark’s network of hiring partners, psychologists and counsellors."],
];
const values: [string, string][] = [
  ["Innovation", "We blend psychology with modern learning to spark transformation. Every idea begins with a belief: change starts within."],
  ["Collaboration", "Together, we create impact. Your vision fuels our mission to build a stronger, emotionally aware and resilient world."],
  ["Growth", "Growth is more than success. It is healing and becoming. We rise together, one step at a time."],
];
const faculty: [string, string][] = [
  ["Sudha Bose", "Clinical Psychology · 10+ years"],
  ["Kritika Singh", "Counselling Psychologist · 12+ years"],
  ["Vineeth", "Counselling Psychology · 8 years"],
];

/** A giant word that drifts sideways as its section scrolls past; each one travels in its own direction. */
function Purpose({ word, from, to, title, children }: { word: string; from: string; to: string; title: string; children: ReactNode }) {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const x = useTransform(scrollYProgress, [0, 1], [from, to]);
  return (
    <article ref={ref} className="purpose-item">
      <motion.h2 className="purpose-word" style={reduced ? {} : { x }}>{word}</motion.h2>
      <div className="purpose-body wrap"><h3>{title}</h3><div>{children}</div></div>
    </article>
  );
}

function About() {
  useReveal();
  return (
    <main id="main">
      <section className="page-hero wrap">
        <h1><Ln>Where learning</Ln><Ln><span className="dim">meets transformation.</span></Ln></h1>
        <div className="hero-foot">
          <p>Nurospark is a practical psychology platform: counselling skills taught with structure, training and support, and counsellors for when you need someone to talk to.</p>
          <div className="hero-choices">
            <Link to="/courses"><span>Explore courses</span><small>Learn</small><ArrowRight size={18} /></Link>
            <Link to="/counsellors"><span>Meet counsellors</span><small>Support</small><ArrowRight size={18} /></Link>
          </div>
        </div>
      </section>
      <ExpandingPhoto src={groupPhoto.url} alt="Adults sharing in a group discussion, shown in a stock photograph" captions={["Learn by doing", "Not just by studying"]} />

      <section className="statement wrap">
        <ScrollWords text="We are committed to making psychology education engaging, practical and impactful. We embrace diversity and value every learner’s unique perspective. Through real-world applications and hands-on experience, we bridge the gap between theory and practice, so you gain the skills to make a meaningful impact." />
      </section>

      <section className="purpose" aria-label="Vision and mission">
        <Purpose word="Vision" from="-4%" to="22%" title="Inspiring minds, promoting well-being.">
          <p>To build a world where psychology is not just a subject. It is a way of life: a world where people understand their emotions, heal from their pain and rise with purpose.</p>
          <p>We aim to ignite a spark in individuals that lights up families, communities and, eventually, the world.</p>
        </Purpose>
        <Purpose word="Mission" from="34%" to="4%" title="Empowering minds, transforming lives.">
          <p>To create programmes that blend science, compassion and real-world application, turning learners into emotionally strong, self-aware and empathetic individuals.</p>
          <p>We don’t just teach psychology. We help people feel it, live it and grow through it. This is more than education. This is a journey of becoming.</p>
        </Purpose>
      </section>

      <section className="wrap two-col">
        <h2 data-reveal="lines"><Ln>Why people</Ln><Ln><span className="dim">study here.</span></Ln></h2>
        <dl className="deflist" data-reveal="rows">{reasons.map(([title, text]) => <div key={title}><dt>{title}</dt><dd>{text}</dd></div>)}</dl>
      </section>

      <section className="band-green">
        <div className="wrap two-col">
          <h2 data-reveal="lines"><Ln>What we</Ln><Ln><span className="dim">hold to.</span></Ln></h2>
          <dl className="deflist" data-reveal="rows">{values.map(([title, text]) => <div key={title}><dt>{title}</dt><dd>{text}</dd></div>)}</dl>
        </div>
      </section>

      <section className="wrap two-col">
        <div>
          <h2 data-reveal="lines"><Ln>Course</Ln><Ln><span className="dim">faculty.</span></Ln></h2>
          <Link className="link faculty-link" to="/counsellors">Meet the counsellors too <ArrowRight size={16} /></Link>
        </div>
        <dl className="deflist" data-reveal="rows">{faculty.map(([name, role]) => <div key={name}><dt>{name}</dt><dd>{role}</dd></div>)}</dl>
      </section>

      <section className="voices">
        <h2 className="wrap" data-reveal="lines"><Ln>In students’</Ln><Ln><span className="dim">own words.</span></Ln></h2>
        <div className="voices-row" role="region" aria-label="Student feedback, scroll sideways for more" tabIndex={0}>
          {voices.map(([quote, who]) => <figure key={who}><blockquote>“{quote}”</blockquote><figcaption>{who}</figcaption></figure>)}
        </div>
      </section>
    </main>
  );
}
