import { Link, useLocation } from "@tanstack/react-router";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { motion, useMotionValueEvent, useReducedMotion, useScroll, useTransform, type MotionValue } from "motion/react";
import { ArrowRight, Mail, Phone } from "lucide-react";
import logo from "../assets/nurospark-logo.png";
import { contact } from "../lib/nurospark";
import type { Block } from "../lib/content";
import { NeuroMotif } from "./neuro";

/** One masked line of a heading; slides up from behind its own baseline. */
export function Ln({ children }: { children: ReactNode }) {
  return <span className="ln"><span>{children}</span></span>;
}

/** Entrance reveals for the page that calls it: anything already on screen shows at once, the rest as it arrives. */
export function useReveal(scope = "main") {
  useEffect(() => {
    // Scoped to the caller's own part of the page: touching another part before it has hydrated breaks hydration.
    const items = Array.from(document.querySelectorAll<HTMLElement>(`${scope} [data-reveal]:not(.is-in)`));
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) if (entry.isIntersecting) { entry.target.classList.add("is-in"); observer.unobserve(entry.target); }
    }, { rootMargin: "0px 0px -12% 0px" });
    document.documentElement.classList.add("reveal-ready");
    // Read positions on the next frame so the hidden starting state is painted first and the reveal is seen.
    const frame = requestAnimationFrame(() => {
      for (const item of items) {
        if (item.getBoundingClientRect().top < window.innerHeight * 0.88) item.classList.add("is-in"); else observer.observe(item);
      }
    });
    return () => { cancelAnimationFrame(frame); observer.disconnect(); };
  }, [scope]);
}

function Word({ progress, range, children }: { progress: MotionValue<number>; range: [number, number]; children: string }) {
  const opacity = useTransform(progress, range, [0.16, 1]);
  return <motion.span style={{ opacity }}>{children} </motion.span>;
}

/** Paragraph whose words darken one by one as the reader scrolls through it. */
export function ScrollWords({ text }: { text: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.9", "end 0.45"] });
  const words = text.split(" ");
  return (
    <p ref={ref} className="statement-text">
      {words.map((word, i) => <Word key={i} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]}>{word}</Word>)}
    </p>
  );
}

/** Opening photograph that widens to the full width of the page as it scrolls into place. */
export function ExpandingPhoto({ src, alt, position = "50% 40%", captions }: { src: string; alt: string; position?: string; captions?: [string, string] }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "start 0.12"] });
  const clipPath = useTransform(scrollYProgress, [0, 1], ["inset(0% 5% 0% 5% round 14px)", "inset(0% 0% 0% 0% round 0px)"]);
  const scale = useTransform(scrollYProgress, [0, 1], [1.18, 1]);
  return (
    <div ref={ref} className="hero-media">
      <motion.div className="hero-media-frame" style={{ clipPath }}>
        <motion.img style={{ scale, objectPosition: position }} src={src} width={1792} height={1008} fetchPriority="high" alt={alt} />
        {captions && <div className="hero-media-caption"><span>{captions[0]}</span><span>{captions[1]}</span></div>}
      </motion.div>
    </div>
  );
}

const nav = [
  { label: "Home", to: "/" },
  { label: "Courses", to: "/courses" },
  { label: "Counselling", to: "/counsellors" },
  { label: "Assessments", to: "/assessments" },
  { label: "About", to: "/about" },
] as const;

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [hydrated, setHydrated] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = useLocation({ select: (location) => location.pathname });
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
    return () => document.removeEventListener("keydown", close);
  }, []);
  useEffect(() => { setMenuOpen(false); setHidden(false); }, [pathname]);

  return (
    <header className="header" data-hidden={hidden} data-scrolled={scrolled}>
      <Link to="/" className="brand" aria-label="Nurospark home"><img src={logo} alt="Nurospark" width={1600} height={450} /></Link>
      <nav className="desktop-nav" aria-label="Main navigation">
        {nav.map((item) => <Link key={item.to} to={item.to} activeProps={{ className: "is-active" }}>{item.label}</Link>)}
      </nav>
      <Link className="header-contact" to="/contact" activeProps={{ className: "is-active" }}>Talk to us</Link>
      {hydrated && <button className="menu-button" aria-label={menuOpen ? "Close menu" : "Open menu"} aria-expanded={menuOpen} aria-controls="mobile-navigation" onClick={() => setMenuOpen(!menuOpen)}><span aria-hidden="true" /><span aria-hidden="true" /></button>}
      {menuOpen && (
        <nav id="mobile-navigation" className="mobile-nav" aria-label="Mobile navigation">
          {nav.map((item) => <Link key={item.to} to={item.to} activeProps={{ className: "is-active" }} onClick={() => setMenuOpen(false)}><span>{item.label}</span><ArrowRight size={22} aria-hidden="true" /></Link>)}
          <Link to="/contact" activeProps={{ className: "is-active" }} onClick={() => setMenuOpen(false)}><span>Talk to us</span><ArrowRight size={22} aria-hidden="true" /></Link>
        </nav>
      )}
    </header>
  );
}

export function SiteFooter() {
  const pathname = useLocation({ select: (location) => location.pathname });
  useReveal("footer");
  return (
    <footer className="footer">
      {pathname !== "/contact" && (
        <div className="wrap closing">
          <NeuroMotif variant="neural" />
          <h2 data-reveal="lines"><Ln>Your next chapter,</Ln><Ln><span className="dim">on your terms.</span></Ln></h2>
          <div><p>Tell us whether you want to study or to talk to someone. We will point you to the right next step.</p><Link className="btn btn-light" to="/contact"><span>Start a conversation</span></Link></div>
        </div>
      )}
      <div className="wrap footer-grid">
        <div><h3>Find your path</h3><Link to="/courses">Psychology courses</Link><Link to="/counsellors">Counselling support</Link><Link to="/assessments">Mental health assessments</Link></div>
        <div><h3>Nurospark</h3><Link to="/about">About us</Link><Link to="/insights">Insights and articles</Link><Link to="/contact">Contact</Link></div>
        <div><h3>Contact</h3><a href={`mailto:${contact.email}`}><Mail size={14} />{contact.email}</a><a href={contact.phoneHref}><Phone size={14} />{contact.phone}</a><p>{contact.address[0]}<br />{contact.address[1]}</p></div>
      </div>
      <details className="photo-credits wrap"><summary>Photography credits</summary><p>Scene photographs are stock images, not Nurospark staff, students or premises. <a href="https://unsplash.com/photos/pathway-between-tall-trees-CILXoSRzvmc">Forest: Milan Seitler / Unsplash</a>. <a href="https://www.pexels.com/photo/focused-diverse-students-studying-at-table-6237964/">Learning: Monstera Production</a>. <a href="https://www.pexels.com/photo/a-psychologist-talking-to-her-patient-5336963/">Counselling</a> and <a href="https://www.pexels.com/photo/people-sharing-in-a-group-therapy-5711168/">group discussion: Tima Miroshnichenko</a>. <a href="https://www.pexels.com/photo/a-woman-holding-a-pen-and-a-notebook-9159661/">Reflection: Mikhail Nilov</a>. <a href="https://www.pexels.com/photo/a-woman-wearing-a-headset-7709198/">Contact: MART PRODUCTION</a>. All non-forest scenes via Pexels.</p></details>
      <div className="wordmark" data-reveal="lines" aria-hidden="true"><Ln>Nurospark</Ln></div>
      <div className="wrap footer-bottom"><span>© {new Date().getFullYear()} Nurospark. All rights reserved.</span><span>Psychology for better life</span></div>
    </footer>
  );
}

/** Copied long-form content (course outlines, articles): headings, paragraphs and lists in reading order. */
export function Blocks({ blocks, heading: Heading = "h3" }: { blocks: Block[]; heading?: "h2" | "h3" | "h4" }) {
  const groups: ({ kind: "h" | "p"; text: string } | { kind: "ul"; items: string[] })[] = [];
  for (const [kind, text] of blocks) {
    const last = groups.at(-1);
    if (kind !== "li") groups.push({ kind, text });
    else if (last?.kind === "ul") last.items.push(text);
    else groups.push({ kind: "ul", items: [text] });
  }
  return (
    <div className="prose">
      {groups.map((group, i) => group.kind === "ul" ? <ul key={i}>{group.items.map((item, j) => <li key={j}>{item}</li>)}</ul> : group.kind === "h" ? <Heading key={i}>{group.text}</Heading> : <p key={i}>{group.text}</p>)}
    </div>
  );
}

/** Shown when a course, profile, test or article address matches nothing. */
export function PageMissing({ what, to, label }: { what: string; to: "/courses" | "/counsellors" | "/assessments" | "/insights"; label: string }) {
  return (
    <main id="main">
      <section className="page-hero detail-hero wrap">
        <h1><Ln>We could not find <span className="dim">that {what}.</span></Ln></h1>
        <div className="hero-foot"><p>It may have moved or been renamed.</p><div className="split-actions"><Link className="btn" to={to}><span>{label}</span></Link></div></div>
      </section>
    </main>
  );
}

/** Shown when a page's content fails to load. */
export function PageError({ reset }: { reset: () => void }) {
  return (
    <main id="main">
      <section className="page-hero detail-hero wrap">
        <h1><Ln>This page <span className="dim">did not load.</span></Ln></h1>
        <div className="hero-foot"><p>Please try again in a moment.</p><div className="split-actions"><button type="button" className="btn" onClick={reset}><span>Try again</span></button></div></div>
      </section>
    </main>
  );
}
