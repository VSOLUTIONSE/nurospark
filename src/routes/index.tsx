import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { motion, useMotionValueEvent, useReducedMotion, useScroll, useTransform, type MotionValue } from "motion/react";
import { ArrowRight, Menu, Plus, X, Phone, Mail } from "lucide-react";
import heroPhoto from "../assets/ns-hero.webp.asset.json";
import learnPhoto from "../assets/ns-learn.webp.asset.json";
import roomPhoto from "../assets/ns-room.webp.asset.json";
import groupPhoto from "../assets/ns-group.webp.asset.json";
import logo from "../assets/nurospark-logo.png.asset.json";
import kriti from "../assets/kriti-kamal.jpeg.asset.json";
import varnica from "../assets/varnica-kotnala-singh.jpg.asset.json";
import manish from "../assets/manish-arora.jpg.asset.json";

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

const site = "https://www.nurospark.com";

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
const methods: [string, string][] = [
  ["Practical learning", "Every lesson is grounded in real-world application and case studies you can use straight away."],
  ["Real-life case discussions", "Analyse genuine scenarios and learn to handle complex emotional situations with confidence and empathy."],
  ["Live interactive classes", "Work directly with instructors in live sessions. Ask questions, practise skills and grow in real time."],
  ["Internship and practice", "Build hands-on experience through curated internship programs that add to your professional portfolio."],
  ["Indian context", "A curriculum designed around Indian cultural dynamics, because psychology is tied to context and culture."],
];
const modules = ["Foundations of Psychology", "Depression, Anxiety & Stress Management", "Relationship & Family Counselling", "Child Psychology & Parenting", "Behavioral & Emotional Therapy Techniques", "Live Case Handling & Practical Sessions"];
const audiences: [string, string][] = [
  ["Students", "Exploring psychology as a career and wanting a practical head start."],
  ["Working professionals", "Looking for more meaningful, purpose-driven work."],
  ["Career restarters", "Returning to work with a skill that creates real impact."],
  ["Mental health enthusiasts", "Passionate about mental health and helping others heal."],
];
const people = [
  { name: "Kriti Kamal", role: "Counselling Psychologist", meta: "10 yrs · Hindi, English, Punjabi", focus: "Relationship and couple counselling, emotional wellness and personal growth", src: kriti.url, pos: "50% 20%" },
  { name: "Varnica Kotnala Singh", role: "Clinical Psychologist", meta: "7 yrs · Hindi, English", focus: "CBT, trauma therapy, child development and adolescent mental health", src: varnica.url, pos: "50% 20%" },
  { name: "Manish Arora", role: "Trauma & PTSD Specialist", meta: "10 yrs · Hindi, English", focus: "Trauma recovery, panic disorders, anxiety and emotional regulation", src: manish.url, pos: "50% 15%" },
];
const faqs: [string, string][] = [
  ["Do I need a psychology background to learn?", "No. The program is designed for beginners, including students, working professionals and people restarting their careers. You can begin without prior psychology knowledge."],
  ["Can I learn alongside a full-time job?", "The program is designed to be flexible. Live class recordings are available so you can balance learning with your existing commitments. Ask the team about the schedule for your chosen course."],
  ["What does the learning experience include?", "The program combines psychology foundations, real-life case discussions, live interactive sessions and practical counselling skills. Certification is provided after the relevant modules and assessments are completed."],
  ["How do I find a counsellor?", "Visit the counsellor directory, explore the professionals and their areas of support, and view a profile to take the next step. You can also contact Nurospark's team for guidance."],
  ["Where can I find course fees and session details?", "Contact the Nurospark team for the fee structure, upcoming course schedules and counselling session information. They can help you understand the options before you decide."],
];
const navLinks: [string, string][] = [["Learn", "#learn"], ["Counselling", "#counselling"], ["Curriculum", "#curriculum"], ["Counsellors", "#team"], ["FAQs", "#questions"]];

/** One masked line of a heading; slides up from behind its own baseline. */
function Ln({ children }: { children: ReactNode }) {
  return <span className="ln"><span>{children}</span></span>;
}

function Word({ progress, range, children }: { progress: MotionValue<number>; range: [number, number]; children: string }) {
  const opacity = useTransform(progress, range, [0.16, 1]);
  return <motion.span style={{ opacity }}>{children} </motion.span>;
}

/** Paragraph whose words darken one by one as the reader scrolls through it. */
function ScrollWords({ text }: { text: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.9", "end 0.45"] });
  const words = text.split(" ");
  return (
    <p ref={ref} className="statement-text">
      {reduced ? text : words.map((word, i) => <Word key={i} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]}>{word}</Word>)}
    </p>
  );
}

function HeroMedia() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "start 0.12"] });
  const clipPath = useTransform(scrollYProgress, [0, 1], ["inset(0% 5% 0% 5% round 14px)", "inset(0% 0% 0% 0% round 0px)"]);
  const scale = useTransform(scrollYProgress, [0, 1], [1.18, 1]);
  return (
    <div ref={ref} className="hero-media">
      <motion.div className="hero-media-frame" style={{ clipPath }}>
        <motion.img style={{ scale }} src={heroPhoto.url} width={1792} height={1008} fetchPriority="high" alt="A counsellor listening closely to a client in a sunlit room" />
        <div className="hero-media-caption"><span>Learn to listen</span><span>Or be listened to</span></div>
      </motion.div>
    </div>
  );
}

function Ampersand() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const rotate = useTransform(scrollYProgress, [0, 1], [-14, 14]);
  const y = useTransform(scrollYProgress, [0, 1], [70, -70]);
  return <div ref={ref} className="amp" aria-hidden="true"><motion.span style={{ rotate, y }}>&amp;</motion.span></div>;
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
        <motion.div ref={track} className="methods-track" style={{ x }}>
          <div className="methods-intro">
            <h2 id="methods-title">We don’t just teach psychology. <span className="dim">We train you to apply it in real life.</span></h2>
            <p>The focus is never only a certificate. It is on making you a capable, confident counsellor.</p>
          </div>
          {methods.map(([title, text]) => <article className="method" key={title}><h3>{title}</h3><p>{text}</p></article>)}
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
      <motion.img style={reduced ? {} : { y }} src={groupPhoto.url} width={1792} height={1008} loading="lazy" alt="Learners in a circle during a case discussion" />
      <figure className="wrap" data-reveal="lines">
        <blockquote><Ln>“Every session felt like</Ln><Ln>a creative journey. Visuals,</Ln><Ln>case-based drawings and</Ln><Ln>infographics made me fall</Ln><Ln>in love with psychology.”</Ln></blockquote>
        <figcaption><span>Nanditha, Tamil Nadu</span><span>Nurospark student</span></figcaption>
      </figure>
    </section>
  );
}

function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [hydrated, setHydrated] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { scrollY } = useScroll();
  useMotionValueEvent(scrollY, "change", (now) => {
    const before = scrollY.getPrevious() ?? 0;
    setScrolled(now > 24);
    setHidden(now > 160 && now > before && !menuOpen);
  });
  useEffect(() => {
    setHydrated(true);
    function close(event: KeyboardEvent) { if (event.key === "Escape") setMenuOpen(false); }
    document.addEventListener("keydown", close);
    // Entrance reveals: anything already on screen is shown at once, the rest as it arrives.
    const items = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) if (entry.isIntersecting) { entry.target.classList.add("is-in"); observer.unobserve(entry.target); }
    }, { rootMargin: "0px 0px -12% 0px" });
    for (const item of items) {
      if (item.getBoundingClientRect().top < window.innerHeight * 0.88) item.classList.add("is-in"); else observer.observe(item);
    }
    document.documentElement.classList.add("reveal-ready");
    return () => { document.removeEventListener("keydown", close); observer.disconnect(); };
  }, []);

  return <>
    <a className="skip-link" href="#main">Skip to content</a>
    <header className="header" data-hidden={hidden} data-scrolled={scrolled}>
      <a href="#" className="brand" aria-label="Nurospark home"><img src={logo.url} alt="Nurospark" width={1600} height={450} /></a>
      <nav className="desktop-nav" aria-label="Main navigation">{navLinks.map(([label, href]) => <a key={href} href={href}>{label}</a>)}</nav>
      <a className="header-contact" href={`${site}/contact-us`}>Talk to us <ArrowRight size={15} /></a>
      {hydrated && <button className="menu-button" aria-label={menuOpen ? "Close menu" : "Open menu"} aria-expanded={menuOpen} aria-controls="mobile-navigation" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button>}
      {menuOpen && <nav id="mobile-navigation" className="mobile-nav" aria-label="Mobile navigation">{navLinks.map(([label, href]) => <a key={href} onClick={() => setMenuOpen(false)} href={href}>{label}</a>)}<a href={`${site}/contact-us`}>Talk to us</a></nav>}
    </header>

    <main id="main">
      <section className="hero wrap">
        <h1><Ln>Understand <br className="m-br" />minds.</Ln><Ln><span className="dim">Change <br className="m-br" />lives.</span></Ln></h1>
        <div className="hero-foot">
          <p>Nurospark teaches practical psychology and counselling skills, and connects you with counsellors when you need someone to talk to.</p>
          <div className="hero-choices">
            <a href="#learn"><span>I want to learn psychology</span><small>Courses</small><ArrowRight size={18} /></a>
            <a href="#counselling"><span>I’m looking for counselling</span><small>Support</small><ArrowRight size={18} /></a>
          </div>
        </div>
      </section>
      <HeroMedia />

      <section className="statement wrap">
        <ScrollWords text="At Nurospark you don’t just learn theory. You learn how to actually help people: to understand human behaviour deeply, practise counselling step by step, and build the confidence to guide others. And when you need support yourself, someone here is ready to listen." />
      </section>

      <section className="duo wrap" aria-label="Choose your path">
        <article id="learn" className="duo-col" data-reveal="rows">
          <h2>Learn</h2>
          <ul className="rows">{learnRows.map(([label, tag]) => <li key={label}><span>{label}</span><small>{tag}</small></li>)}</ul>
          <p className="duo-note">Designed for beginners. No psychology background needed.</p>
          <div className="duo-actions"><a className="btn" href={`${site}/courses`}><span>Explore psychology courses</span><ArrowRight size={17} /></a><a className="link" href={`${site}/contact-us`}>Ask about courses and fees</a></div>
        </article>
        <Ampersand />
        <article id="counselling" className="duo-col" data-reveal="rows">
          <h2>Be heard</h2>
          <ul className="rows">{supportRows.map(([label, tag]) => <li key={label}><span>{label}</span><small>{tag}</small></li>)}</ul>
          <p className="duo-note">Confidential sessions, online or in person, on your schedule.</p>
          <div className="duo-actions"><a className="btn" href={`${site}/counsellors`}><span>Find your counsellor</span><ArrowRight size={17} /></a><a className="link" href={`${site}/contact-us`}>Talk to our team about support</a></div>
        </article>
      </section>

      <Methods />

      <section id="curriculum" className="curriculum wrap">
        <div className="curriculum-photo" data-reveal="clip"><img src={learnPhoto.url} width={1100} height={1375} loading="lazy" alt="A student taking notes during a live online psychology class" /></div>
        <div className="curriculum-body">
          <h2 data-reveal="lines"><Ln>From basics</Ln><Ln>to advanced</Ln><Ln><span className="dim">counselling skills.</span></Ln></h2>
          <ol className="modules" data-reveal="rows">{modules.map((module) => <li key={module}><span>{module}</span><Plus size={16} aria-hidden="true" /></li>)}</ol>
          <div className="audiences" data-reveal="rows">
            <h3>This program is for you if you are</h3>
            <dl>{audiences.map(([who, why]) => <div key={who}><dt>{who}</dt><dd>{why}</dd></div>)}</dl>
          </div>
          <a className="btn" href={`${site}/courses`}><span>See all courses</span><ArrowRight size={17} /></a>
        </div>
      </section>

      <QuoteBand />

      <section id="team" className="team wrap">
        <div className="team-head">
          <h2 data-reveal="lines"><Ln>People who work</Ln><Ln><span className="dim">with people.</span></Ln></h2>
          <p>Faculty and counsellors across clinical, counselling and child psychology. Read a profile, then book when you are ready.</p>
        </div>
        <ul className="people">
          {people.map((person) => <li key={person.name} data-reveal="clip">
            <div className="portrait"><img src={person.src} style={{ objectPosition: person.pos }} loading="lazy" width={600} height={750} alt={`${person.name}, ${person.role} at Nurospark`} /></div>
            <h3>{person.name}</h3><p>{person.role}</p><small>{person.meta}</small><p className="focus">{person.focus}</p>
          </li>)}
        </ul>
        <a className="link" href={`${site}/counsellors`}>Meet all counselling professionals <ArrowRight size={16} /></a>
      </section>

      <section className="assess">
        <div className="assess-photo" data-reveal="clip"><img src={roomPhoto.url} width={1100} height={1375} loading="lazy" alt="A quiet counselling room with two armchairs" /></div>
        <div className="assess-body">
          <h2 data-reveal="lines"><Ln>Not sure where</Ln><Ln>to begin?</Ln><Ln><span className="dim">Start with a question.</span></Ln></h2>
          <p>Short assessments can help you reflect on how you are feeling, or on which psychology path may suit you.</p>
          <div className="assess-links" data-reveal="rows">
            <a href={`${site}/assessment`}><span>Explore mental health assessments</span><ArrowRight size={18} /></a>
            <a href={`${site}/nurospark-eligibility-test`}><span>Take the free career assessment</span><ArrowRight size={18} /></a>
          </div>
          <small>A starting point for reflection, not a clinical diagnosis.</small>
        </div>
      </section>

      <section className="faq wrap" id="questions">
        <h2 data-reveal="lines"><Ln>Before you</Ln><Ln><span className="dim">decide.</span></Ln></h2>
        <div className="faq-list" data-reveal="rows">{faqs.map(([question, answer]) => <details key={question}><summary>{question}<Plus size={18} aria-hidden="true" /></summary><p>{answer}</p></details>)}</div>
      </section>
    </main>

    <footer className="footer">
      <div className="wrap closing">
        <h2 data-reveal="lines"><Ln>Your next chapter,</Ln><Ln><span className="dim">on your terms.</span></Ln></h2>
        <div><p>Tell us whether you want to study or to talk to someone. We will point you to the right next step.</p><a className="btn btn-light" href={`${site}/contact-us`}><span>Start a conversation</span><ArrowRight size={17} /></a></div>
      </div>
      <div className="wrap footer-grid">
        <div><h3>Find your path</h3><a href={`${site}/courses`}>Psychology courses</a><a href={`${site}/counsellors`}>Counselling support</a><a href={`${site}/assessment`}>Mental health assessments</a></div>
        <div><h3>Nurospark</h3><a href={`${site}/about-us`}>About us</a><a href={`${site}/blogs`}>Insights and articles</a><a href="#questions">Questions</a></div>
        <div><h3>Contact</h3><a href="mailto:wecare@nurospark.com"><Mail size={14} />wecare@nurospark.com</a><a href="tel:+919220391856"><Phone size={14} />+91 92203 91856</a><p>GSN Infratech, D-80, Sector 2<br />Noida, 201301</p></div>
      </div>
      <div className="wordmark" data-reveal="lines" aria-hidden="true"><Ln>Nurospark</Ln></div>
      <div className="wrap footer-bottom"><span>© {new Date().getFullYear()} Nurospark. All rights reserved.</span><span>Psychology for better life</span></div>
    </footer>
  </>;
}
