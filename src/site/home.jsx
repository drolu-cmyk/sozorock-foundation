import { Method } from "../design/Motion";
import { Reveal } from "../design/Components";
import { Roundtable } from "./Roundtable";
import { Action, ActionBand, Source, Stat } from "../design/Components";
import { ClassExample } from "../design/ClassExample";
import { Opening, Spread } from "./press";

export const programs = [
  ["Access", "Health Access", "Counties can compare gaps in primary care. Libraries can offer a private place for virtual visits. Sponsors can help pay for a year of care.", "/platforms/health"],
  ["Capacity", "Workforce Capacity", "Students work on supervised projects in cloud security and AI governance. They practice the skills health systems need to protect patient information.", "/workforce"],
  ["Trust", "AI & Society", "When AI affects a job, a grade or a health decision, people deserve a say. Our public forums start with their questions.", "/ai-society"],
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
  return <>
    <Opening tone="foundation-opening" title={<><span>Healthier communities.</span>{" "}<span>Stronger systems.</span>{" "}<em>A say in what's next.</em></>}
      intro="We open doors to primary care, build the people who run and protect health systems, and give communities a voice on AI."
      action={["Explore our work", "/platforms"]} secondary={["Partner with us", "/partner"]}>
      <a className="witness" href="#film">
        <img fetchPriority="high" src="/media/ai-lab/ai-lab-film-poster.webp" alt="Eric and Edward at a SozoRock AI Lab class in Albany, New York State." />
        <span className="label">SozoRock AI Lab</span>
        <span className="h3">At 85, Eric used AI to compare roofing estimates.</span>
        <span>Hear from Eric and Edward ↓</span>
      </a>
    </Opening>
    <Roundtable />
    <Spread id="why" label="Primary care access" title="What can a county do when there are too few clinicians?"
      intro={<><p>A shortage designation tells a county it needs more clinicians. It leaves another question open. Which communities are also missing preventive care?</p>
      <p>With SozoRock Health’s Place Intelligence tool, county teams can compare two counties, check the sources and download the data for local planning.</p>
      <p><a href="https://health.sozorockfoundation.org/explore">Compare counties</a></p></>}>
      <Stat value="102 million" source={<Source href="https://data.hrsa.gov/Default/GenerateHPSAQuarterlyReport">Health Resources and Services Administration, September 30, 2026. Rounded to the nearest million.</Source>}>
        people lived in US areas with a designated shortage of primary care professionals.
      </Stat>
      <Method id="county-arc" />
    </Spread>
    <section id="programs" aria-label="Our programs">
      <div className="section dark">
        <div className="wrap flows">
          {programs.map(([area, name, copy, path]) => <Reveal className="grid" key={area}>
            <div className="stack"><p className="label">{area}</p><h2><a href={path}>{name}</a></h2></div>
            <p>{copy}</p>
          </Reveal>)}
        </div>
      </div>
      <ClassExample />
    </section>
    <Participation />
    <Spread id="latest" tone="pale" label="SozoRock Global Institute" title="How quickly can institutions respond?"
      intro={<>
        <p>When public services go offline, families can lose access to benefits. The first SozoRock Security Review examines how leaders can test their response before a disruption.</p>
        <Source>The SozoRock Foundation, December 11, 2026</Source>
        <p><a href="/shelf-life">How long must your data stay private? Try the Shelf Life Test.</a></p>
        <Action to={["Read the Security Review", "/publication/security-review-no-1"]} />
      </>}>
      <div className="reading stack">
        <img src="/design-media/edition-small.webp" width="645" height="657" loading="lazy" alt="The December SozoRock Outlook examines health care costs." />
        <p><a href="/publication/economic-outlook-december-2026">Read the December Outlook</a></p>
        <p className="small"><a href="/media/outlooks/december-2026/sozorock-outlook-december-2026.pdf" download>Download the December PDF</a></p>
      </div>
    </Spread>
    <ActionBand title="Fund a year of primary care" action={["Support access to care", "/support"]}>
      The Primary Care Access Program seeks sponsors for up to 25 New Yorkers starting in January 2027. Enrollment depends on funding.
    </ActionBand>
  </>;
}
