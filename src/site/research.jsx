import { publications } from "../siteData";
import { economicOutlooks, latestOutlook } from "../outlooks";
import { securityReviews } from "../reviews";
import { PublicationAccessPage } from "../PublicationAccessPage";
import { Action, Hero, ActionBand, Source } from "../design/Components";
import { Opening, Passage, Spread } from "./press";
import { OutlookPage, CopyText } from "./outlook";
import { SecurityReviewPage } from "./security-review";

export const seriesInfo = {
  "hsa-v1-2026": {
    series: "Health Systems Assurance Series", year: "2026", program: null, tone: "",
    question: "What evidence should support trust in digital health systems?",
    who: "Health system leaders, security and compliance teams, regulators.",
    informs: "How to review obligations, controls, risks and exceptions.",
    why: "Health systems run on digital tools that people must be able to trust.",
    scope: "Analytical tools offered for testing and a research agenda. Not a validated standard, certification, audit or professional advice.",
  },
  "rrg-v1-2025": {
    series: "Rethinking Rural Governance Series", year: "2025", program: "Modernization and Resilience Program", tone: "alt",
    question: "How can rural institutions move from fragmented response to coordinated public action?",
    who: "County leaders, public agencies, regional planners.",
    informs: "Institutional roles, local capacity and coordination across public services.",
    why: "Rural institutions carry more responsibility with fewer people and tools.",
    scope: "A governance framework for testing. The Delaware County, New York State reference case does not establish adoption, validation or measured outcomes.",
  },
  "rebs-v1-2025": {
    series: "Rural Equity Blueprint Series", year: "2025", program: null, tone: "",
    question: "What makes health access work when care is nearby but still out of reach?",
    who: "Providers, libraries, community groups, funders.",
    informs: "Where health literacy, technology, workforce and local capacity meet access.",
    why: "Care can exist nearby and still be out of reach.",
    scope: "Models in development, not evidence of operating services or measured health outcomes. Implementation depends on partners, capacity and licensed providers.",
  },
};

const questions = {
  "hsa-v1-2026": ["What evidence supports digital health decisions?", "A policy says who may see a record. What evidence shows whether the system enforced that rule, and who reviewed exceptions?"],
  "rrg-v1-2025": ["How can counties plan across departments?", "The Delaware County, New York, case examines how staffing, budgets and community priorities shape what public agencies can deliver."],
  "rebs-v1-2025": ["Why is nearby care still hard to reach?", "The Access Day framework links local services, workforce training and public accountability. It asks who will deliver care and how a community will know whether access improved."],
};

function Cover({ publication, lead = false }) {
  const image = { "hsa-v1-2026": "/design-media/hsa-cover.webp", "rrg-v1-2025": "/design-media/rrg-cover.webp" }[publication.slug] || publication.cover;
  return <img className="volume" width="600" height="776" alt={"The cover of " + publication.bibliographicTitle + "."} src={image} decoding="async" loading={lead ? "eager" : "lazy"} fetchPriority={lead ? "high" : "auto"} />;
}

function ResearchPage() {
  const issue = securityReviews[0];
  return <>
    <Hero art="edition" alt="The December SozoRock Outlook examines health care costs in 2027."
      title="Research for decisions about public systems" eyebrow="Research"
      intro="Explore health systems assurance, rural health, workforce capacity and public trust in AI."
      action={["Read the latest research", issue.path]} />
    <Spread label={issue.series + ", " + issue.issue} title="How quickly can institutions respond?"
      intro={<><p>When a public service goes offline, people can lose access to benefits. The Security Review examines how leaders can test their response.</p>
        <Source>{issue.author} · The SozoRock Foundation · {issue.date}</Source></>}
      action={["Explore the Security Review", "/security-review"]}>
      <h3>How long must your data stay private?</h3>
      <p>Compare the time needed to protect a record with the time it could take to change encryption.</p>
      <a href="/shelf-life">Try the Shelf Life Test</a>
    </Spread>
    <Spread tone="pale" label="SozoRock Outlook" title="What will care cost in 2027?"
      intro={<><p>Compare household costs, employment and cybersecurity risks across editions.</p>
      <Source>The SozoRock Foundation, December 2026</Source>
      <p><a href={latestOutlook.publicPdf} download>Download the December PDF</a></p></>}
      action={["Read the December Outlook", latestOutlook.path]}>
      <Passage items={economicOutlooks.map(o => [o.date, <a key={o.slug} href={o.path}>{o.displayTitle}</a>])} />
    </Spread>
    {publications.map((p, i) => <Spread key={p.slug} reverse={i % 2 === 0} tone={i % 2 ? "pale" : ""} label={p.title}
      title={questions[p.slug][0]} action={["Explore the volume", p.path]}
      intro={<><p>{questions[p.slug][1]}</p><Source>{p.author} · The SozoRock Foundation · {p.date}</Source></>}>
      <Cover publication={p} />
    </Spread>)}
    <ActionBand title="Sponsor a volume or a forum" action={["Discuss sponsorship", "/support"]}>
      Authors retain responsibility for the findings.
    </ActionBand>
  </>;
}

function SeriesPage() {
  const [current, ...archive] = securityReviews;
  return <>
    <Opening label={<a href="/publications">Research</a>} title="SozoRock Security Review"
      intro="Read how institutions respond to cybersecurity failures and what leaders can learn from the evidence."
      action={[archive.length ? "Read the latest issue" : "Read the first issue", current.path]}>
      <div className="stack">
        <p className="label">{current.issue} · {current.date}</p>
        <p className="h2">{current.displayTitle}</p><p>{current.author} · The SozoRock Foundation</p>
      </div>
    </Opening>
    <section className="section wrap stack"><h2>Issues in this series</h2>
      {[current, ...archive].map(issue => <article className="issue stack" key={issue.slug}>
        <Source>The SozoRock Foundation · {issue.date} · {issue.author}</Source>
        <h3><a href={issue.path}>{issue.issue} · {issue.displayTitle}</a></h3>
        <p>{issue.slug === "security-review-no-1" ? "What do the response times in two public incidents tell us about institutional readiness?" : issue.metaDescription}</p>
      </article>)}
    </section>
    <Spread label="Evidence" title="How we check each issue" tone="pale" action={["Read our standards", "/standards"]} intro={<p>Each issue separates reported events from our analysis. The source list lets you check the evidence.</p>}>
      <h3>Report a correction</h3><p>Send the issue title, the passage and a supporting source to <a href="mailto:contact@sozorockfoundation.org">contact@sozorockfoundation.org</a>.</p>
      <a href="/publications">Explore related research</a>
    </Spread>
    <ActionBand title="Bring a question to the editors" action={["Contact the Foundation", "/contact"]}>Ask about a source, a finding or a topic for a future edition.</ActionBand>
  </>;
}

// Keep the registered abstract in order, breaking only between sentences.
function Abstract({ text }) {
  const paragraphs = [];
  for (const sentence of text.split(/(?<=\.) (?=[A-Z])/u)) {
    const last = paragraphs.at(-1);
    if (last && (last + " " + sentence).split(/\s+/u).length <= 45) paragraphs[paragraphs.length - 1] += " " + sentence;
    else paragraphs.push(sentence);
  }
  return paragraphs.map(block => <p key={block}>{block}</p>);
}

function PublicationPage({ publication: p }) {
  const info = seriesInfo[p.slug];
  return <>
    <Opening id="pub-title" label={<a href="/publications">{info.series}</a>}
      title={questions[p.slug][0]} intro={questions[p.slug][1]} action={["Request the PDF", p.accessPath]}
      detail={<p className="small">Free PDF with email verification.</p>}>
      <Cover publication={p} lead />
    </Opening>
    <Spread label={p.title} title={p.bibliographicTitle} intro={<>
      <p>{p.author}</p>{p.contributor && <p>{"Contributor: " + p.contributor}</p>}
      <Source>{p.publisher || "The SozoRock Foundation, Inc."} · {p.date}</Source>
      <a href="#citation">Find the citation</a></>}>
      <div className="ns-abstract stack"><h3>Abstract</h3><Abstract text={p.abstract} /></div>
    </Spread>
    <Spread tone="pale" title="Where the findings apply" label="Scope" intro={<p>{info.scope}</p>}>
      <Passage items={[["Who can use it", info.who], ["What it informs", info.informs]]} />
    </Spread>
    <Spread id="citation" label="Publication record" title="Citation"
      intro={<><p>{p.volume} · {info.year}</p>
        {info.program && <p>{info.program}</p>}
        {p.isbn && <p>ISBN {p.isbn}</p>}
        {p.doi && <p><a href={"https://doi.org/" + p.doi}>DOI {p.doi}</a></p>}</>}>
      <p>{p.citation}</p><CopyText text={p.citation}>Copy citation</CopyText>
    </Spread>
    <ActionBand title="Get the full volume" action={["Request the PDF", p.accessPath]}>We will send you a verification link by email.</ActionBand>
  </>;
}

function AccessPage({ publication: p }) {
  const direct = Boolean(p.publicPdf);
  return <>
    <Opening compact id="access-title" label={<a href={p.path}>Return to the analysis</a>}
      title={direct ? "Open the December Outlook" : p.kind ? "Get the October Outlook by email" : "Get the volume by email"}
      intro={direct ? "Read the full report on health costs, employment and cybersecurity. No email is required." : "Enter your name and email for a verification link. Publication updates are optional."}
      action={direct ? ["Open the report", p.publicPdf] : ["Go to the form", "#access-form"]}>
      <div className="stack"><p className="h3">{p.bibliographicTitle || p.title}</p><Source>{p.author} · {p.date}</Source></div>
    </Opening>
    {direct ? <section className="section wrap stack"><h2>Keep a copy</h2><a href={p.publicPdf} download>Download PDF</a></section> :
      <Spread id="access-form" label="Email verification" title="Where should we send your link?"
        intro={<p>You can request a copy without subscribing to updates or sharing details about your work.</p>}>
        <div className="fields"><PublicationAccessPage embedded publication={p} /></div>
      </Spread>}
  </>;
}

export function researchScreen(path) {
  if (path === "/publications") return <ResearchPage />;
  if (path === "/security-review") return <SeriesPage />;
  const issue = securityReviews.find(item => item.path === path);
  if (issue) return <SecurityReviewPage review={issue} />;
  const item = [...publications, ...economicOutlooks].find(p => p.path === path || p.accessPath === path);
  if (!item) return null;
  if (item.accessPath === path) return <AccessPage publication={item} />;
  return item.kind === "economic-outlook" ? <OutlookPage outlook={item} /> : <PublicationPage publication={item} />;
}
