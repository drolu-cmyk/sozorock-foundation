import { Action, ActionBand } from "../design/Components";
import { Spread } from "./press";

const programs = [
  ["Health Access", "Compare local needs with the staff and services available.", "/platforms/health"],
  ["Workforce Capacity", "See how students test safeguards on supervised projects.", "/workforce"],
  ["AI & Society", "Help shape how schools, employers and health systems use AI.", "/ai-society"],
];

const reports = [
  ["Health Systems Assurance", "How can a hospital tell whether its safeguards work?", "hsa-v1-2026"],
  ["Rethinking Rural Governance", "What can a county deliver with the staff and funding it has?", "rrg-v1-2025"],
  ["Rural Equity Blueprint", "Who will staff local services, and how will communities measure progress?", "rebs-v1-2025"],
];

const terms = [
  ["Capella University", "6 learners", "October 2025 to March 2026", 0],
  ["Athabasca University", "1 learner", "February to July 2026", 4],
  ["Capella University", "5 learners", "April to September 2026", 6],
];

export function Timeline() {
  return <figure className="terms stack">
    {terms.map(([name, count, period, start]) => <div key={period}>
      <p><strong>{name}</strong> <span>{count}</span></p>
      <svg width="100%" height="14" aria-hidden="true">
        <rect x={start / 12 * 100 + "%"} width="50%" height="14" fill="currentColor" />
      </svg>
      <p className="small">{period}</p>
    </div>)}
    <figcaption className="small">The SozoRock Foundation, participation records, December 2026.</figcaption>
  </figure>;
}

export function Participation() {
  return <Spread id="results" label="Workforce Capacity" title="What students worked on"
    intro={<>
      <p>At Athabasca University in Alberta, Canada, an undergraduate worked on a security framework for community health sites.</p>
      <p>Across two six-month projects, 11 graduate learners practiced cloud security and access reviews through Capella University, which retains academic oversight and grading.</p>
    </>}>
    <Timeline />
  </Spread>;
}

export function HomePage() {
  return <div className="foundation">
    <section className="landscape" aria-label="The SozoRock Foundation">
      <div className="mission">
        <h1><span>Healthier communities.</span>{" "}<span>Stronger systems.</span>{" "}<span>A say in what's next.</span></h1>
        <p>We help counties plan for gaps in care, train students to protect health systems and give communities a say in how institutions use AI.</p>
        <div className="actions"><Action to={["Explore our work", "/platforms"]} /><a href="/partner">Partner with us</a></div>
      </div>
      <div className="valley">
        <img src="/media/rrg-cover.webp" fetchPriority="high" width="1100" height="1424" alt="A winding road connects homes and farmland in a wooded valley." />
      </div>
    </section>
    <nav className="priorities" aria-label="Our work">
      {programs.map(([name,copy,path]) => <a key={path} href={path}>
        <strong>{name}<span aria-hidden="true" /></strong>
        <p>{copy}</p>
      </a>)}
    </nav>
    <section className="section wrap journal" aria-labelledby="journal-title">
      <div className="journal-heading">
        <div><p className="label">SozoRock Global Institute</p><h2 id="journal-title">Research for public decisions</h2></div>
        <a href="/publications">All research</a>
      </div>
      <div className="studies">
        {reports.map(([name,question,slug]) => <a key={slug} href={"/publication/"+slug}>
          <p className="label">{name}</p><h3>{question}</h3>
        </a>)}
      </div>
    </section>
    <section className="section dark county">
      <div className="wrap">
        <figure>
          <strong>102 million</strong>
          <figcaption>people lived in US areas with a designated shortage of primary care professionals.</figcaption>
          <a className="small" href="https://data.hrsa.gov/Default/GenerateHPSAQuarterlyReport">Health Resources and Services Administration, September 30, 2026. Rounded to the nearest million.</a>
        </figure>
        <div className="stack">
          <p className="label">Place Intelligence</p>
          <h2>Where are people missing preventive care?</h2>
          <p>County teams can compare local health conditions, screening rates and barriers to care. Each measure links to its source.</p>
          <div><Action to={["Compare counties", "https://health.sozorockfoundation.org/explore"]} /></div>
        </div>
      </div>
    </section>
    <Participation />
    <section className="section pale">
      <div className="wrap dispatches">
        <article className="stack">
          <p className="label">SozoRock Security Review</p>
          <h2>How quickly can a public agency respond to a cyberattack?</h2>
          <a href="/publication/security-review-no-1">Read the Security Review</a>
        </article>
        <article className="stack">
          <p className="label">SozoRock Outlook</p>
          <h2>What will rising health costs mean for families in 2027?</h2>
          <a href="/publication/economic-outlook-december-2026">Read the December Outlook</a>
          <a className="small" href="/media/outlooks/december-2026/sozorock-outlook-december-2026.pdf" download>Download the December PDF</a>
        </article>
      </div>
    </section>
    <ActionBand title="Fund a year of primary care" action={["Explore sponsorship", "/support"]}>
      The Primary Care Access Program seeks sponsors for up to 25 New Yorkers starting in January 2027. Enrollment depends on funding.
    </ActionBand>
  </div>;
}
