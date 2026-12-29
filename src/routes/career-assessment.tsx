import { createFileRoute, Link } from "@tanstack/react-router";
import { Compass, HandHeart, HeartPulse, MessagesSquare, Plus, TrendingUp, UserRound } from "lucide-react";
import { Ln, useReveal } from "../components/site";
import { site } from "../lib/nurospark";

export const Route = createFileRoute("/career-assessment")({
  head: () => ({
    meta: [
      { title: "Free psychology career assessment | Nurospark" },
      { name: "description", content: "A free assessment that looks at your personality, emotional intelligence and communication style to suggest a path in psychology and mental health." },
      { property: "og:title", content: "Free psychology career assessment | Nurospark" },
      { property: "og:description", content: "Find the psychology path that suits you. Free, and it takes a few minutes." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: CareerAssessment,
});

const looksAt = [
  { title: "Personality type", text: "Understand your personality traits and how they shape your strengths as a psychologist or counsellor.", Icon: UserRound },
  { title: "Emotional intelligence", text: "Get a clear picture of your self-awareness, empathy and emotional regulation.", Icon: HeartPulse },
  { title: "Communication style", text: "Learn how you naturally communicate and connect with people in sessions and conversations.", Icon: MessagesSquare },
  { title: "Empathy", text: "See how deeply you relate to and support others, a core skill for every counsellor.", Icon: HandHeart },
  { title: "Strengths and growth areas", text: "Pinpoint where you excel and what to work on as a psychology professional.", Icon: TrendingUp },
  { title: "Career match", text: "Get matched with the psychology career path that best suits your personality and skills.", Icon: Compass },
];
const steps: [string, string][] = [
  ["Basic info", "Tell us a little about yourself to get started."],
  ["Career interest", "Share what excites you most about psychology."],
  ["Assessment", "Answer a short set of questions."],
  ["Career recommendation", "Receive your personalised career match."],
  ["Counsellor recommendation", "Get matched with a counsellor for guidance."],
  ["Free career counselling", "Talk it through on a free one-to-one counselling call."],
];
const faqs: [string, string][] = [
  ["Is the assessment really free?", "Yes. It takes a few minutes and gives you a personalised career recommendation along with a free counselling call."],
  ["How long does it take?", "Usually 5 to 10 minutes for all sections, including personality, emotional intelligence and communication style."],
  ["Will I get a report?", "Yes. You receive a personality and career-fit report with recommended psychology career paths and courses suited to you."],
  ["Do I need a background in psychology?", "No. The assessment is designed for students, working professionals and people restarting their careers alike."],
  ["What is it based on?", "The framework is built on established psychology models for personality, emotional intelligence and communication."],
  ["Can I retake it?", "Yes, any time. Waiting a few weeks gives more accurate, reflective results."],
];

function CareerAssessment() {
  useReveal();
  const startHref = `${site}/start-free-assessment`;
  return (
    <main id="main">
      <section className="page-hero wrap">
        <h1><Ln>Find your place</Ln><Ln><span className="dim">in psychology.</span></Ln></h1>
        <div className="hero-foot">
          <p>A free career assessment that maps your personality, emotional intelligence and communication style to a path in psychology and mental health.</p>
          <div className="detail-actions">
            <div className="split-actions"><a className="btn" href={startHref}><span>Start the free assessment</span></a><Link className="link" to="/courses">Explore the courses</Link></div>
            <small>The questions and your result open on nurospark.com.</small>
          </div>
        </div>
      </section>

      <section className="looks wrap" aria-label="What the assessment looks at">
        <h2 className="section-title" data-reveal="lines"><Ln>What it <span className="dim">looks at.</span></Ln></h2>
        <ul data-reveal="rows">{looksAt.map(({ title, text, Icon }) => <li key={title}><span className="row-icon"><Icon size={20} aria-hidden="true" /></span><h3>{title}</h3><p>{text}</p></li>)}</ul>
      </section>

      <section className="steps steps-six wrap band-green">
        <h2 data-reveal="lines"><Ln>From first question</Ln><Ln><span className="dim">to a clear path.</span></Ln></h2>
        <ol data-reveal="rows">{steps.map(([title, text]) => <li key={title}><h3>{title}</h3><p>{text}</p></li>)}</ol>
      </section>

      <section className="faq wrap">
        <h2 data-reveal="lines"><Ln>Before</Ln><Ln><span className="dim">you begin.</span></Ln></h2>
        <div className="faq-list" data-reveal="rows">{faqs.map(([question, answer]) => <details key={question}><summary>{question}<Plus size={18} aria-hidden="true" /></summary><p>{answer}</p></details>)}</div>
      </section>
    </main>
  );
}
