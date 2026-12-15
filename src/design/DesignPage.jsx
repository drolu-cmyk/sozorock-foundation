import { useEffect, useState } from "react";
import { leaders } from "../siteData";
import { Header, Footer } from "./Navigation";
import { ActionBand, Event, Hero, Person, ProgramFeature, Quote, ResearchFeature, Source, Stat, Still } from "./Components";
import { DataExhibit } from "./Evidence";
import { FormGallery } from "./Forms";
import { ClassExample } from "./ClassExample";

const openings = [
  {
    name: "Home", art: "counties", alt: "Raised county boundaries form a map of the contiguous United States.",
    title: <><span>Healthier communities.</span>{" "}<span>Stronger systems.</span>{" "}<em>A say in what's next.</em></>,
    intro: "We open doors to primary care, build the people who run and protect health systems, and give communities a voice on AI.",
    action: ["Explore our work", "/platforms"],
  },
  {
    name: "Health", art: "counties", alt: "County boundaries in the contiguous United States.", eyebrow: "Health Access",
    title: <>Where is primary care in short supply?</>,
    intro: "SozoRock Health helps counties compare local needs, works with libraries to expand access to technology and seeks sponsors for a year of primary care.",
    action: ["Explore SozoRock Health", "https://health.sozorockfoundation.org/"],
  },
  {
    name: "Research", art: "edition", alt: "The December 2026 SozoRock Outlook examines health care costs in 2027.", eyebrow: "Research",
    title: "Research for decisions about public systems",
    intro: "Explore health systems assurance, rural health, workforce capacity and public trust in AI.",
    action: ["Read the latest research", "/publication/security-review-no-1"],
  },
];

function Openings() {
  const [active, setActive] = useState(0);
  return <Hero {...openings[active]}>
    <div className="views" role="group" aria-label="Opening examples">
      {openings.map(({ name }, i) => <button key={name} type="button" aria-pressed={active === i}
        onClick={() => setActive(i)}>{name}</button>)}
    </div>
  </Hero>;
}

const parts = [
  ["Openings", "openings"], ["Type and color", "type"], ["Evidence", "evidence"],
  ["Programs", "programs"], ["Research", "research"], ["People", "people"],
  ["Quotations", "quote"], ["Events", "events"], ["Film", "film"], ["Forms", "forms"],
];
const scale = [
  ["Display", "display", "64/72", "40/46", <>Healthier <em>communities.</em></>],
  ["Page title", "h1", "52/60", "34/40", "A say in what's next."],
  ["Section", "h2", "38/46", "28/34", "Where is primary care in short supply?"],
  ["Subheading", "h3", "26/34", "26/34", "What gets in the way of care?"],
  ["Lead", "lead", "22/32", "19/29", "A care plan starts with a way to get there."],
  ["Body", "body", "19/30", "17/27", "An appointment across town can be out of reach for someone without a car."],
  ["Caption", "small", "15/22", "15/22", "The SozoRock Foundation"],
];
const colors = [
  ["navy", "#071D3B"], ["royal", "#0B2F6E"], ["cobalt", "#0644AD"], ["chart", "#6E9BDF"],
  ["chart-2", "#A9C6F0"], ["ice-2", "#DCEAFF"], ["ice", "#EFF5FF"], ["white", "#FFFFFF"],
];

function Foundations({ paused, reduced, toggle }) {
  return <>
    <section className="section wrap grid guide" id="foundations">
      <div className="stack">
        <p className="label">The SozoRock Foundation</p>
        <h2 className="h1">Design system</h2>
        <p>See how a story opens, how evidence supports it and how readers can act.</p>
        {reduced ? <p className="small">Your device has reduced motion turned on.</p> :
          <button type="button" className="action" onClick={toggle}>{paused ? "Resume motion" : "Pause motion"}</button>}
      </div>
      <nav aria-label="Design system">{parts.map(([name, id]) => <a href={"#" + id} key={id}>{name}</a>)}</nav>
    </section>
    <section className="section pale" id="type">
      <div className="wrap">
        <div className="grid type-intro">
          <h2>Type and color</h2>
          <p>Source Serif 4 sets the headlines. Instrument Sans carries the story, labels and controls. Sizes show type and line height in pixels.</p>
        </div>
        <dl className="scale">
          {scale.map(([label, style, desktop, phone, example]) => <div className="grid" key={style}>
            <dt className="small"><strong>{label}</strong><span>Desktop {desktop} · Mobile {phone}</span></dt>
            <dd className={style}>{example}</dd>
          </div>)}
        </dl>
        <ul aria-label="Brand colors" className="palette">
          {colors.map(([token, hex]) => <li className="small" key={token}><span style={{ backgroundColor: "var(--" + token + ")" }} />{hex}</li>)}
        </ul>
      </div>
    </section>
  </>;
}

function Evidence() {
  return <section className="section" id="evidence">
    <div className="wrap grid evidence">
      <div className="stack">
        <p className="label">Primary care access</p>
        <h2>Shortages affect millions of people</h2>
        <Stat value="102 million" source={<Source href="https://data.hrsa.gov/Default/GenerateHPSAQuarterlyReport">Health Resources and Services Administration, September 30, 2026. Rounded to the nearest million.</Source>}>
          people lived in US areas designated as having a shortage of primary care professionals.
        </Stat>
      </div>
      <DataExhibit title="Health care drove outsized job growth"
        subject="Health care as a share of US nonfarm employment"
        rows={[
          { label: "Share of all jobs in health care", period: "October 2026", percent: 11.7 },
          { label: "Health care’s share of net jobs added", period: "October 2025 to October 2026", percent: 42.6 },
        ]}
        publisher="US Bureau of Labor Statistics, November 6, 2026. Foundation calculations using preliminary October figures."
        href="https://www.bls.gov/news.release/archives/empsit_11062026.htm" />
    </div>
  </section>;
}

export function DesignPage() {
  const [paused, setPaused] = useState(false);
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduced(preference.matches);
    sync();
    preference.addEventListener("change", sync);
    return () => preference.removeEventListener("change", sync);
  }, []);
  const director = leaders.find(person => person.name === "Dr. Oluwabiyi Adeyemo");
  return <Still.Provider value={paused || reduced}>
    <div className="sr" data-still={paused || reduced} id="openings">
      <a className="skip" href="#main-content">Skip to content</a>
      <a className="skip" href="#foundations">Skip to the design system</a>
      <Header />
      <main id="main-content" tabIndex={-1}>
        <Openings />
        <Foundations paused={paused} reduced={reduced} toggle={() => setPaused(value => !value)} />
        <Evidence />
        <ProgramFeature id="programs" tone="dark" label="Health Access" title="Where could a library make a difference?"
          image="/media/health-access.webp" description="Two people use a tablet in a library."
          action={["Explore Health Access", "/platforms/health"]}>
          <p>SozoRock Health helps counties compare local needs, works with libraries to expand access to technology and seeks sponsors for a year of primary care.</p>
        </ProgramFeature>
        <ResearchFeature id="research" label="SozoRock Outlook" title="What will care cost in 2027?"
          cover="/design-media/edition-small.webp" description="The December edition of SozoRock Outlook examines health care costs."
          action={["Read the December Outlook", "/publication/economic-outlook-december-2026"]}>
          <p>What could higher premiums and prices mean for families, employers and public budgets? The December Outlook examines the choices ahead.</p>
          <Source>The SozoRock Foundation, December 2026</Source>
        </ResearchFeature>
        <Person person={director} description="Dr. Oluwabiyi Adeyemo wears a navy suit and blue tie."><p>{director.bio}</p></Person>
        <section className="section dark" id="quote">
          <Quote credit="The SozoRock Foundation" href="/about">Funding never buys a conclusion.</Quote>
        </section>
        <section className="section" id="events">
          <Event name="Who decides how AI affects you?" date="Date to be announced"
            location="Albany, New York State" action={["Register interest", "/events#register"]}>
            <p>When AI shapes a decision at work, in class or in health care, who gets a say? Tell us which question you want the next forum to address.</p>
          </Event>
        </section>
        <ClassExample />
        <FormGallery />
        <ActionBand title="Fund a year of primary care" action={["Discuss sponsorship", "/support#inquiry"]}>
          Help someone reach a licensed provider and cover the cost of getting there.
        </ActionBand>
      </main>
      <Footer />
    </div>
  </Still.Provider>;
}
