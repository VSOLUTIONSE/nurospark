import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ArrowRight, ChevronDown, Menu, X, Check, Phone, Mail } from "lucide-react";
import photo from "../assets/counselling.webp.asset.json";
import logo from "../assets/nurospark-logo.png.asset.json";
import expert from "../assets/kriti-kamal.jpeg.asset.json";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [
    { title: "Nurospark | Understand minds. Transform lives." },
    { name: "description", content: "Learn practical psychology or find compassionate counselling. Explore Nurospark's courses, expert support and mental health assessments." },
    { property: "og:title", content: "Nurospark | Understand minds. Transform lives." },
    { property: "og:description", content: "Two paths to a more meaningful tomorrow. Practical psychology education and compassionate counselling." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: Home,
});

const site = "https://www.nurospark.com";
const modules = ["Foundations of Psychology", "Depression, Anxiety & Stress Management", "Relationship & Family Counselling", "Child Psychology & Parenting", "Behavioral & Emotional Therapy Techniques", "Live Case Handling & Practical Sessions"];
const faqs = [
  ["Do I need a psychology background to learn?", "No. The program is designed for beginners, including students, working professionals and people restarting their careers. You can begin without prior psychology knowledge."],
  ["Can I learn alongside a full-time job?", "The program is designed to be flexible. Live class recordings are available so you can balance learning with your existing commitments. Ask the team about the schedule for your chosen course."],
  ["What does the learning experience include?", "The program combines psychology foundations, real-life case discussions, live interactive sessions and practical counselling skills. Certification is provided after the relevant modules and assessments are completed."],
  ["How do I find a counsellor?", "Visit the counsellor directory, explore the professionals and their areas of support, and view a profile to take the next step. You can also contact Nurospark's team for guidance."],
  ["Where can I find course fees and session details?", "Contact the Nurospark team for the fee structure, upcoming course schedules and counselling session information. They can help you understand the options before you decide."],
];

function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [ready, setReady] = useState(false);
  useEffect(() => { setReady(true); }, []);
  useEffect(() => {
    function close(event: KeyboardEvent) { if (event.key === "Escape") setMenuOpen(false); }
    document.addEventListener("keydown", close);
    return () => document.removeEventListener("keydown", close);
  }, []);
  return <>
    <a className="skip-link" href="#main">Skip to content</a>
    <header className="header">
      <a href="#" className="brand" aria-label="Nurospark home"><img src={logo.url} alt="Nurospark" /></a>
      <nav className="desktop-nav" aria-label="Main navigation">
        <a href="#learn">Learn psychology</a><a href="#counselling">Find support</a><a href="#approach">Our approach</a><a href="#questions">FAQs</a>
      </nav>
      <a className="header-contact" href={`${site}/contact-us`}>Let’s talk <ArrowRight size={17} /></a>
      {ready && <button className="menu-button" aria-label={menuOpen ? "Close menu" : "Open menu"} aria-expanded={menuOpen} aria-controls="mobile-navigation" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X/> : <Menu/>}</button>}
      {menuOpen && <nav id="mobile-navigation" className="mobile-nav" aria-label="Mobile navigation"><a onClick={() => setMenuOpen(false)} href="#learn">Learn psychology</a><a onClick={() => setMenuOpen(false)} href="#counselling">Find support</a><a onClick={() => setMenuOpen(false)} href="#approach">Our approach</a><a onClick={() => setMenuOpen(false)} href="#questions">FAQs</a><a href={`${site}/contact-us`}>Let’s talk</a></nav>}
    </header>
    <main id="main">
      <section className="hero section-wrap">
        <div className="hero-copy">
          <h1>Understand<br/>minds.<br/><em>Transform</em><br/><em>lives.</em></h1>
          <p className="hero-intro">Whether you want to help others or find support for yourself, your next chapter starts here.</p>
          <div className="hero-choices">
            <a href="#learn" className="intent-link"><span>I want to learn psychology</span><ArrowRight size={21}/></a>
            <a href="#counselling" className="intent-link"><span>I’m looking for counselling</span><ArrowRight size={21}/></a>
          </div>
        </div>
        <div className="hero-visual">
          <div className="hero-photo"><img src={photo.url} alt="A counselling conversation, from Nurospark’s existing website" fetchPriority="high" /></div>
          <div className="photo-caption"><span>Real understanding.<br/>Meaningful change.</span><span>Psychology for<br/>everyday life.</span></div>
        </div>
        <a className="discover" href="#paths">Find your way forward <ChevronDown size={16}/></a>
      </section>
      <div className="principles"><span>Practical psychology education</span><span>Experienced professionals</span><span>Human-first support</span></div>
      <section id="paths" className="paths section-wrap">
        <div className="section-heading"><h2>Different journeys.<br/><em>The same human purpose.</em></h2><p>Learning to understand others. Taking time to understand yourself. There is a place for both at Nurospark.</p></div>
        <div className="path-columns">
          <article id="learn" className="path learning-path"><div className="path-title"><h3>Learn to make<br/>a difference.</h3><span className="path-symbol" aria-hidden="true">Aa</span></div><p>Build practical psychology and counselling skills through expert-led learning, real-life cases and live interactive sessions.</p><ul><li><Check size={16}/>Beginner-friendly psychology courses</li><li><Check size={16}/>Live classes and practical case discussions</li><li><Check size={16}/>Certification after completion and assessment</li></ul><a className="button primary-button" href={`${site}/courses`}>Explore psychology courses <ArrowRight size={18}/></a><a className="text-link" href={`${site}/contact-us`}>Ask about courses and fees</a></article>
          <article id="counselling" className="path support-path"><div className="path-title"><h3>You don’t have to<br/>figure it out alone.</h3><span className="path-symbol support-symbol" aria-hidden="true">“</span></div><p>Connect with a counselling professional for guidance with your emotional wellbeing, relationships and personal growth.</p><ul><li><Check size={16}/>Explore professionals and their specialisms</li><li><Check size={16}/>Find support for your individual needs</li><li><Check size={16}/>Take the next step at your own pace</li></ul><a className="button forest-button" href={`${site}/counsellors`}>Find your counsellor <ArrowRight size={18}/></a><a className="text-link" href={`${site}/contact-us`}>Talk to our team about support</a></article>
        </div>
      </section>
      <section className="curriculum" id="approach"><div className="section-wrap curriculum-inner"><div className="curriculum-copy"><h2>Beyond theory.<br/><em>Closer to real life.</em></h2><p>Psychology becomes meaningful when you can put it into practice. Our curriculum connects understanding with the skills to help people.</p><a className="light-link" href={`${site}/courses`}>Discover what you’ll learn <ArrowRight size={18}/></a></div><div className="syllabus">{modules.map((module) => <div className="syllabus-row" key={module}><span>{module}</span><Check size={17}/></div>)}<p>Live learning · Case discussions · Practical sessions</p></div></div></section>
      <section className="expert-section section-wrap"><div className="expert-photo"><img src={expert.url} alt="Kriti Kamal, counselling psychology professional at Nurospark" loading="lazy"/><div className="expert-photo-caption"><strong>Kriti Kamal</strong><span>Counselling Psychology · 10+ years experience</span></div></div><div className="expert-copy"><h2>Human connection.<br/><em>Expert guidance.</em></h2><p>Learn from people who work with people. Connect with professionals who bring experience, empathy and real-world understanding to every conversation.</p><p>Our faculty and counsellors support learning and wellbeing across clinical, counselling and child psychology.</p><a className="text-link" href={`${site}/counsellors`}>Meet our counselling professionals <ArrowRight size={18}/></a><blockquote>“Every session felt like a creative journey. The way NuroSpark used visuals, case-based drawings, and infographics made me fall in love with psychology.”<footer>Nanditha, Tamil Nadu <span>Nurospark student</span></footer></blockquote></div></section>
      <section className="assessment section-wrap"><div><h2>A little understanding<br/><em>is a good place to start.</em></h2><p>Explore mental health assessments, or discover which psychology career path may suit your interests.</p></div><div className="assessment-links"><a href={`${site}/assessment`}>Explore mental health assessments <ArrowRight size={20}/></a><a href={`${site}/nurospark-eligibility-test`}>Take the free career assessment <ArrowRight size={20}/></a><span>A starting point for reflection, not a clinical diagnosis.</span></div></section>
      <section className="faq-section section-wrap" id="questions"><div><h2>A few things<br/><em>you may be wondering.</em></h2><p>More questions? We’re here to help.</p><a className="text-link" href={`${site}/contact-us`}>Talk to the Nurospark team <ArrowRight size={18}/></a></div><div className="faq-list">{faqs.map(([question, answer]) => <details key={question}><summary>{question}<ChevronDown size={19}/></summary><p>{answer}</p></details>)}</div></section>
      <section className="closing section-wrap"><h2>Your next chapter.<br/><em>On your terms.</em></h2><div><p>A meaningful career. A more supported you.<br/>Let’s find the right way forward, together.</p><a className="button primary-button" href={`${site}/contact-us`}>Let’s have a conversation <ArrowRight size={18}/></a></div></section>
    </main>
    <footer className="footer section-wrap"><div className="footer-top"><div className="footer-brand"><img src={logo.url} alt="Nurospark"/><p>Understanding minds.<br/>Supporting lives.</p></div><div><h3>Find your path</h3><a href={`${site}/courses`}>Psychology courses</a><a href={`${site}/counsellors`}>Counselling support</a><a href={`${site}/assessment`}>Mental health assessments</a></div><div><h3>Explore Nurospark</h3><a href={`${site}/about-us`}>About us</a><a href={`${site}/blogs`}>Insights & articles</a><a href="#questions">Frequently asked questions</a></div><div><h3>Stay in touch</h3><a href="mailto:wecare@nurospark.com"><Mail size={15}/>wecare@nurospark.com</a><a href="tel:+919220391856"><Phone size={15}/>+91 92203 91856</a><p>GSN Infratech, D-80, Sector 2<br/>Noida, 201301</p></div></div><div className="footer-bottom"><span>© {new Date().getFullYear()} Nurospark. All rights reserved.</span><span>Psychology. With people at its heart.</span></div></footer>
  </>;
}
