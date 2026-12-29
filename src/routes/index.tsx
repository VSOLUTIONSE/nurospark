import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { ArrowRight, BookOpen, BriefcaseBusiness, Globe2, MessagesSquare, NotebookPen, Pause, Play, Plus, Video, type LucideIcon } from "lucide-react";
import forestPhoto from "../assets/real-forest.webp";
import learnPhoto from "../assets/real-study.webp";
import roomPhoto from "../assets/real-therapy.webp";
import reflectionPhoto from "../assets/real-reflection.webp";
import groupPhoto from "../assets/real-group.webp";
import { Ln, ScrollWords, useReveal } from "../components/site";
import { NeuroMotif } from "../components/neuro";
import { counsellorSlug, methods, people } from "../lib/nurospark";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Nurospark | Understand minds. Change lives." },
      { name: "description", content: "Learn practical psychology and counselling skills, or find a counsellor for yourself. Courses, expert support and mental health assessments from Nurospark." },
      { property: "og:title", content: "Nurospark | Understand minds. Change lives." },
      { property: "og:description", content: "Two ways in: learn practical psychology, or talk to a counsellor. Both start here." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Home,
});

const learnRows: [string, string][] = [
  ["Basics to advanced counselling skills", "All levels"],
  ["Live interactive classes", "Live"],
  ["Real-life case discussions", "Practical"],
  ["Internship and practice opportunities", "Hands-on"],
  ["Certification after assessment", "On completion"],
];
const supportRows: [string, string][] = [
  ["Relationship and couple counselling", "Hindi · English · Punjabi"],
  ["Emotional wellness and personal growth", "Hindi · English · Punjabi"],
  ["Trauma recovery and PTSD", "Hindi · English"],
  ["Anxiety, panic and stress", "Hindi · English"],
  ["Child and adolescent mental health", "Hindi · English"],
];
const modules = ["Foundations of Psychology", "Depression, Anxiety & Stress Management", "Relationship & Family Counselling", "Child Psychology & Parenting", "Behavioral & Emotional Therapy Techniques", "Live Case Handling & Practical Sessions"];
const audiences: [string, string][] = [
  ["Students", "Exploring psychology as a career and wanting a practical head start."],
  ["Working professionals", "Looking for more meaningful, purpose-driven work."],
  ["Career restarters", "Returning to work with a skill that creates real impact."],
  ["Mental health enthusiasts", "Passionate about mental health and helping others heal."],
];
const faqs: [string, string][] = [
  ["Do I need a psychology background to learn?", "No. The program is designed for beginners, including students, working professionals and people restarting their careers. You can begin without prior psychology knowledge."],
  ["Can I learn alongside a full-time job?", "The program is designed to be flexible. Live class recordings are available so you can balance learning with your existing commitments. Ask the team about the schedule for your chosen course."],
  ["What does the learning experience include?", "The program combines psychology foundations, real-life case discussions, live interactive sessions and practical counselling skills. Certification is provided after the relevant modules and assessments are completed."],
  ["How do I find a counsellor?", "Open the Counselling page, explore the professionals and their areas of support, and view a profile to take the next step. You can also contact Nurospark's team for guidance."],
  ["Where can I find course fees and session details?", "Contact the Nurospark team for the fee structure, upcoming course schedules and counselling session information. They can help you understand the options before you decide."],
];
function Ampersand() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const rotate = useTransform(scrollYProgress, [0, 1], [-14, 14]);
  const y = useTransform(scrollYProgress, [0, 1], [70, -70]);
  return <div ref={ref} className="amp" aria-hidden="true"><motion.span style={{ rotate, y }}>&amp;</motion.span></div>;
}

const methodIcons: Record<string, LucideIcon> = {
  "Practical learning": NotebookPen,
  "Real-life case discussions": MessagesSquare,
  "Live interactive classes": Video,
  "Internship and practice": BriefcaseBusiness,
  "Indian context": Globe2,
};

type HeroRoute = "/courses" | "/counsellors" | "/assessments" | "/career-assessment";
type HeroSlide = {
  id: string;
  tab: string;
  lines: [string, string][];
  copy: string;
  links: { label: string; to: HeroRoute }[];
  photo: string;
  width: number;
  height: number;
  pos: string;
  posMobile: string;
};
const HERO_INTERVAL = 6000;
const heroSlides: HeroSlide[] = [
  {
    id: "overview",
    tab: "Overview",
    lines: [["Understand", "minds."], ["Change", "lives."]],
    copy: "Nurospark teaches practical psychology and counselling skills, and connects you with counsellors when you need someone to talk to.",
    links: [],
    photo: forestPhoto,
    width: 1800,
    height: 1019,
    pos: "60% center",
    posMobile: "55% center",
  },
  {
    id: "courses",
    tab: "Courses",
    lines: [["Learn", "psychology"], ["you can", "use."]],
    copy: "Practical psychology and counselling courses, taught live with real case discussions and internship practice.",
    links: [{ label: "See all courses", to: "/courses" }],
    photo: learnPhoto,
    width: 1800,
    height: 1200,
    pos: "62% 48%",
    posMobile: "70% 42%",
  },
  {
    id: "counselling",
    tab: "Counselling",
    lines: [["Someone", ""], ["to talk to.", ""]],
    copy: "Confidential counselling for anxiety, relationships, trauma and whatever else feels heavy, online or in person.",
    links: [{ label: "Meet the counsellors", to: "/counsellors" }],
    photo: roomPhoto,
    width: 1800,
    height: 1200,
    pos: "center 42%",
    posMobile: "50% 38%",
  },
  {
    id: "assessments",
    tab: "Assessments",
    lines: [["Start with", ""], ["a question.", ""]],
    copy: "Short mental health assessments and a free career assessment can help you reflect on how you feel, or find the path that suits you.",
    links: [
      { label: "Explore assessments", to: "/assessments" },
      { label: "Career assessment", to: "/career-assessment" },
    ],
    photo: reflectionPhoto,
    width: 1200,
    height: 1800,
    pos: "52% 42%",
    posMobile: "56% 40%",
  },
];

/** Hero loop: full-bleed real photographs with offering-based context, a quiet crossfade and an explicit pause. */
function Hero() {
  const reduced = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || reduced) return;
    const timer = window.setInterval(() => setIndex((current) => (current + 1) % heroSlides.length), HERO_INTERVAL);
    return () => window.clearInterval(timer);
  }, [paused, reduced, index]);

  return (
    <section className="hero hero-cinematic wrap" aria-label="Your next chapter starts here">
      <div className="hero-backdrops" aria-hidden="true">
        {heroSlides.map((slide, i) => (
          <img
            key={slide.id}
            className="hero-backdrop"
            data-active={i === index}
            src={slide.photo}
            width={slide.width}
            height={slide.height}
            fetchPriority={i === 0 ? "high" : "auto"}
            decoding="async"
            style={{ "--hero-pos": slide.pos, "--hero-pos-mobile": slide.posMobile } as CSSProperties}
            alt=""
          />
        ))}
      </div>
      <div className="hero-content">
        <div className="hero-slides">
          {heroSlides.map((slide, i) => (
            <div key={slide.id} className="hero-slide" data-active={i === index} aria-hidden={i !== index}>
              <h1>
                {slide.lines.map(([left, right], lineIndex) => (
                  <Ln key={left}>
                    {lineIndex === 1 ? (
                      <span className="dim">{right ? <>{left} <br className="m-br" />{right}</> : left}</span>
                    ) : right ? (
                      <>{left} <br className="m-br" />{right}</>
                    ) : (
                      left
                    )}
                  </Ln>
                ))}
              </h1>
            </div>
          ))}
        </div>
        <div className="hero-foot">
          <div className="hero-context">
            <div className="hero-copy-stack">
              {heroSlides.map((slide, i) => (
                <div key={slide.id} className="hero-copy" data-active={i === index} aria-hidden={i !== index}>
                  <p>{slide.copy}</p>
                  {slide.links.length > 0 && (
                    <div className="hero-context-links">
                      {slide.links.map((link) => (
                        <Link key={link.to} to={link.to} tabIndex={i === index ? undefined : -1}>
                          <span>{link.label}</span>
                          <ArrowRight size={16} aria-hidden="true" />
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
            <div className="hero-controls">
              <div className="hero-tabs" role="group" aria-label="Choose hero story">
                {heroSlides.map((slide, i) => (
                  <button key={slide.id} type="button" aria-pressed={i === index} onClick={() => setIndex(i)}>
                    {slide.tab}
                  </button>
                ))}
              </div>
              <button
                type="button"
                className="hero-pause"
                aria-label={paused ? "Play hero photo loop" : "Pause hero photo loop"}
                onClick={() => setPaused((current) => !current)}
              >
                {paused ? <Play size={14} aria-hidden="true" /> : <Pause size={14} aria-hidden="true" />}
              </button>
            </div>
          </div>
          <div className="hero-choices">
            <a href="#learn"><small>Courses</small><span>I want to learn psychology</span><i><ArrowRight size={20} /></i></a>
            <a href="#counselling"><small>Support</small><span>I’m looking for counselling</span><i><ArrowRight size={20} /></i></a>
          </div>
        </div>
      </div>
    </section>
  );
}

/** Desktop: the section pins and the panels travel sideways with the scroll. Mobile and reduced motion: a plain swipeable row. */
function Methods() {
  const section = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const distance = useRef(0);
  const [pin, setPin] = useState(false);
  const [height, setHeight] = useState<number | null>(null);
  const { scrollYProgress } = useScroll({ target: section, offset: ["start start", "end end"] });
  const x = useTransform(scrollYProgress, (v) => -v * distance.current);
  const bar = useTransform(scrollYProgress, [0, 1], [0.04, 1]);
  useEffect(() => {
    const query = window.matchMedia("(min-width: 900px) and (prefers-reduced-motion: no-preference)");
    const update = () => setPin(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);
  // Measured after the pinned layout is on screen, so the travel distance matches the real row width.
  useEffect(() => {
    function measure() {
      distance.current = pin && track.current ? Math.max(0, track.current.scrollWidth - window.innerWidth) : 0;
      setHeight(pin ? window.innerHeight + distance.current : null);
      x.set(-scrollYProgress.get() * distance.current);
    }
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [pin, x, scrollYProgress]);
  return (
    <section ref={section} className="methods" data-pin={pin} style={height ? { height } : undefined} aria-labelledby="methods-title">
      <div className="methods-sticky">
        <NeuroMotif variant="neural" />
        <motion.div ref={track} className="methods-track" style={{ x }}>
          <div className="methods-intro">
            <BookOpen className="methods-intro-icon" size={56} strokeWidth={1.4} aria-hidden="true" />
            <h2 id="methods-title">We don’t just teach psychology. <span className="dim">We train you to apply it in real life.</span></h2>
            <p>The focus is never only a certificate. It is on making you a capable, confident counsellor.</p>
          </div>
          {methods.map(([title, text]) => {
            const Icon = methodIcons[title] ?? BookOpen;
            return <article className="method" key={title}><div className="method-heading"><span className="method-icon" aria-hidden="true"><Icon size={38} strokeWidth={1.5} /></span><h3>{title}</h3></div><p>{text}</p></article>;
          })}
        </motion.div>
        <div className="methods-progress" aria-hidden="true"><motion.i style={{ scaleX: bar }} /></div>
      </div>
    </section>
  );
}

function QuoteBand() {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-12%", "12%"]);
  return (
    <section ref={ref} className="quote-band">
      <motion.img style={reduced ? {} : { y }} src={groupPhoto} width={1792} height={1008} loading="lazy" alt="Adults sharing in a group discussion, shown in a stock photograph" />
      <figure className="wrap" data-reveal="lines">
        <blockquote><Ln>“Every session felt like</Ln><Ln>a creative journey. Visuals,</Ln><Ln>case-based drawings and</Ln><Ln>infographics made me fall</Ln><Ln>in love with psychology.”</Ln></blockquote>
        <figcaption><span>Nanditha, Tamil Nadu</span><span>Nurospark student</span></figcaption>
      </figure>
    </section>
  );
}

function Home() {
  useReveal();
  return (
    <main id="main">
      <Hero />

      <section className="statement wrap">
        <NeuroMotif variant="brain" />
        <ScrollWords text="At Nurospark you don’t just learn theory. You learn how to actually help people: to understand human behaviour deeply, practise counselling step by step, and build the confidence to guide others. And when you need support yourself, someone here is ready to listen." />
      </section>

      <section className="duo wrap" aria-label="Choose your path">
        <article id="learn" className="duo-col" data-reveal="rows">
          <h2>Learn</h2>
          <ul className="rows">{learnRows.map(([label, tag]) => <li key={label}><span>{label}</span><small>{tag}</small></li>)}</ul>
          <p className="duo-note">Designed for beginners. No psychology background needed.</p>
          <div className="duo-actions"><Link className="btn" to="/courses"><span>Explore psychology courses</span></Link><Link className="link" to="/contact">Ask about courses and fees</Link></div>
        </article>
        <Ampersand />
        <article id="counselling" className="duo-col" data-reveal="rows">
          <h2>Be heard</h2>
          <ul className="rows">{supportRows.map(([label, tag]) => <li key={label}><span>{label}</span><small>{tag}</small></li>)}</ul>
          <p className="duo-note">Confidential sessions, online or in person, on your schedule.</p>
          <div className="duo-actions"><Link className="btn" to="/counsellors"><span>Find your counsellor</span></Link><Link className="link" to="/contact">Talk to our team about support</Link></div>
        </article>
      </section>

      <Methods />

      <section id="curriculum" className="curriculum wrap">
        <div className="curriculum-photo" data-reveal="clip"><img src={learnPhoto} width={1800} height={1200} loading="lazy" alt="Students taking notes and studying together at a table" /></div>
        <div className="curriculum-body">
          <h2 data-reveal="lines"><Ln>From basics</Ln><Ln>to advanced</Ln><Ln><span className="dim">counselling skills.</span></Ln></h2>
          <ol className="modules" data-reveal="rows">{modules.map((module) => <li key={module}><span>{module}</span><Plus size={16} aria-hidden="true" /></li>)}</ol>
          <div className="audiences" data-reveal="rows">
            <h3>This program is for you if you are</h3>
            <dl>{audiences.map(([who, why]) => <div key={who}><dt>{who}</dt><dd>{why}</dd></div>)}</dl>
          </div>
          <Link className="btn" to="/courses"><span>See all courses</span></Link>
        </div>
      </section>

      <QuoteBand />

      <section id="team" className="team wrap">
        <div className="team-head">
          <h2 data-reveal="lines"><Ln>People who work</Ln><Ln><span className="dim">with people.</span></Ln></h2>
          <p>Faculty and counsellors across clinical, counselling and child psychology. Read a profile, then book when you are ready.</p>
        </div>
        <ul className="people">
          {people.map((person) => <li key={person.name} data-reveal="clip"><Link to="/counsellors/$slug" params={{ slug: counsellorSlug(person.name) }}>
            <div className="portrait"><img src={person.src} style={{ objectPosition: person.pos }} loading="lazy" width={600} height={750} alt={`${person.name}, ${person.role} at Nurospark`} /></div>
            <h3>{person.name}</h3><p>{person.role}</p><small>{person.meta}</small><p className="focus">{person.focus}</p>
          </Link></li>)}
        </ul>
        <Link className="link" to="/counsellors">Meet all counselling professionals <ArrowRight size={16} /></Link>
      </section>

      <section className="assess">
        <div className="assess-photo" data-reveal="clip"><img src={roomPhoto} width={1100} height={1375} loading="lazy" alt="A psychologist and client talking in a counselling room" /></div>
        <div className="assess-body">
          <NeuroMotif variant="brain" />
          <h2 data-reveal="lines"><Ln>Not sure where</Ln><Ln>to begin?</Ln><Ln><span className="dim">Start with a question.</span></Ln></h2>
          <p>Short assessments can help you reflect on how you are feeling, or on which psychology path may suit you.</p>
          <div className="assess-links" data-reveal="rows">
            <Link to="/assessments"><span>Explore mental health assessments</span><ArrowRight size={18} /></Link>
            <Link to="/career-assessment"><span>Take the free career assessment</span><ArrowRight size={18} /></Link>
          </div>
          <small>A starting point for reflection, not a clinical diagnosis.</small>
        </div>
      </section>

      <section className="faq wrap" id="questions">
        <h2 data-reveal="lines"><Ln>Before you</Ln><Ln><span className="dim">decide.</span></Ln></h2>
        <div className="faq-list" data-reveal="rows">{faqs.map(([question, answer]) => <details key={question}><summary>{question}<Plus size={18} aria-hidden="true" /></summary><p>{answer}</p></details>)}</div>
      </section>
    </main>

  );
}
