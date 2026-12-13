import { Film } from "./Film";
import { Fragment } from "react";
import { Link } from "../router";
import { CopyText, ShareTools } from "./outlook";
import { Opening } from "./press";
import { ReviewPlot } from "./plots";

const BOOK = "UnReady to Lead: How America's Leaders Are Built";

// Paragraph text marks endnotes as [[n]] and names the book in full; both render here.
function Rich({ text }) {
  return text.split(/(\[\[\d+\]\])/u).map((part, i) => {
    const ref = part.match(/^\[\[(\d+)\]\]$/u);
    if (ref) return <sup key={i} className="review-ref"><a href={`#source-${ref[1]}`} aria-label={`Source ${ref[1]}`}>{ref[1]}</a></sup>;
    return part.split(BOOK).map((piece, j, all) => <Fragment key={`${i}-${j}`}>{piece}{j < all.length - 1 && <em>{BOOK}</em>}</Fragment>);
  });
}

function Exhibit({ review, number }) {
  const exhibit = review.exhibits[number];
  return <figure className="outlook-exhibit exhibit stack" aria-labelledby={`exhibit-${number}-title`}>
    <figcaption><h3 id={`exhibit-${number}-title`}>{exhibit.headline}</h3><p>{exhibit.metric}</p></figcaption>
    <ReviewPlot number={Number(number)} rows={exhibit.rows} />
    <p className="outlook-source">{exhibit.source} {exhibit.refs.map((n, i) => <Fragment key={n}>{i > 0 && " "}<a href={`#source-${n}`}>[{n}]</a></Fragment>)}</p>
    <details>
      <summary>View exhibit data</summary>
      {exhibit.formula && <p className="review-formula">{exhibit.formula.join(" · ")}</p>}
      <div className="outlook-table" role="region" tabIndex={0} aria-label={`Exhibit ${number} data`}>
        <table>
          <caption>{exhibit.metric}</caption>
          <thead><tr>{exhibit.columns.map(col => <th scope="col" key={col}>{col}</th>)}</tr></thead>
          <tbody>{exhibit.rows.map((row, i) => <tr key={i}>{row.map((cell, j) => j === 0 ? <th scope="row" key={j}>{cell}</th> : <td key={j}>{cell}</td>)}</tr>)}</tbody>
        </table>
      </div>
    </details>
  </figure>;
}

function Section({ review, section }) {
  return <section id={"review-" + section.id}>
    <h2>{section.heading}</h2>
    {section.paragraphs.map(p => <p key={p}><Rich text={p} /></p>)}
    {section.exhibits?.map(n => <Exhibit key={n} review={review} number={n} />)}
  </section>;
}

// A web briefing accompanies the publication record. Keep the original edition
// intact. The book quotations and page references await source verification.
function firstIssue(issue) {
  const exhibits = { ...issue.exhibits };
  const titles = [
    "Separate disruptions unfolded in the same week",
    "The incidents affected different public services",
    "Each clock measures a different interval",
    "Confidence and remediation rates both fell",
    "Leaders can test readiness before an incident",
  ];
  for (const [key, exhibit] of Object.entries(exhibits)) {
    exhibits[key] = { ...exhibit, headline: titles[Number(key) - 1] };
  }
  exhibits[3].metric = "An observed interval, a federal deadline, a median and a separate detection period. The populations differ.";
  exhibits[5] = {
    ...exhibits[5], metric: "The Foundation’s recommendations for leaders",
    source: "The SozoRock Foundation, December 11, 2026.", refs: [],
    columns: ["When", "Leadership question"],
    rows: [["Before an alert", "Who can authorize a response?"], ["During a disruption", "How will people get essential services?"], ["After recovery", "Who will confirm that the changes worked?"]],
  };
  return { ...issue, exhibits, sources: issue.sources.filter(s => s.n !== 13),
    sections: [
      { id: "portal", heading: "A disruption can interrupt a family’s income", paragraphs: [
        "A worker waiting for benefits needs to know whether a payment will arrive. When state unemployment sites went offline in December 2026, residents faced a practical question. How could they reach the service another way?[[4]][[5]]",
      ], exhibits: [1] },
      { id: "both-sides", heading: "The time to respond can be short", paragraphs: [
        "Kaspersky reported automated attacks within a day of Microsoft’s December 8 fix. The reports describe observed activity. They do not establish that every affected organization lost data.[[1]][[2]][[3]]",
      ] },
      { id: "three-doors", heading: "Separate incidents call for separate evidence", paragraphs: [
        "The web server incident and the state service outages occurred in the same week. No public evidence connects them. Nevada’s 2025 recovery offers a separate example of how long a disruption can last.[[4]][[9]][[10]]",
      ], exhibits: [2] },
      { id: "assumption", heading: "Who confirms the service is ready?", paragraphs: [
        "A plan can assign a task without establishing that it worked. Leaders can ask what the team checked, what remains uncertain and who can decide whether a service is ready to reopen.",
      ] },
      { id: "money", heading: "Budgets shape the choices leaders face", paragraphs: [
        "In the 2026 survey by Deloitte and NASCIO, 16 percent of state security chiefs reported budget cuts. Only 26 percent were very or extremely confident about their state’s protection.[[7]]",
        "Federal funding for unemployment system modernization and estimates of pandemic fraud address different questions. Neither measures the prevention costs or losses from these incidents.[[11]][[12]]",
      ], exhibits: [3, 4] },
      { id: "habits", heading: "Test decisions before services go offline", paragraphs: [
        "Invite the people responsible for operations, communications and public service to rehearse the same disruption. Record which decisions have an owner and which still require approval.",
      ], exhibits: [5] },
      { id: "practice", heading: "Measure the time to confirmation", paragraphs: [
        "Ask the team to record when it received an alert, when a responsible person acted and when someone confirmed the outcome. Review the gaps with the people who depend on the service.",
      ] },
      { id: "business-case", heading: "Recovery costs extend beyond the first response", paragraphs: [
        "Nevada spent more than $1.3 million on outside assistance. A national or global average cannot establish what a particular agency would have saved by acting earlier.[[9]][[10]]",
      ] },
      { id: "questions", heading: "What should a board ask?", paragraphs: [
        "Who is responsible? Who can make a decision when the usual contact is unavailable? How will the public hear about a change? How long does it take to confirm that the service is safe to use?",
      ] },
    ] };
}

export function SecurityReviewPage({ review: original }) {
  const review = original.slug === "security-review-no-1" ? firstIssue(original) : original;
  return <article className="reader">
    <Opening label={<Link href="/security-review">{review.series} · {review.issue}</Link>}
      title="How quickly can institutions respond?"
      intro="Separate incidents show why leaders need to test how quickly their teams can act."
      action={["Read the analysis", "#review-analysis"]}>
      <div className="stack">
        <p className="h1">Under a day</p>
        <p>Time from a Microsoft fix to reported attacks in December 2026.</p>
        <p className="small"><a href="#source-1">Kaspersky, December 2026</a></p>
      </div>
    </Opening>
    <div className="outlook-reading" id="review-analysis">
      <h2>{review.displayTitle}</h2>
      {review.slug === "security-review-no-1" && <Film name="security-review" />}
      <p className="small">Web briefing · <Link href="/leadership">{review.author}</Link> · The SozoRock Foundation · {review.date}</p>
      <ShareTools outlook={review} />
      {review.sections.map(section => <Section key={section.id} review={review} section={section} />)}
      <section aria-labelledby="review-terms">
        <h2 id="review-terms">Terms used in this review</h2>
        <dl className="review-terms">{review.glossary.map(item => <div key={item.term}><dt>{item.term}</dt><dd>{item.text}</dd></div>)}</dl>
      </section>
      <section className="outlook-about" aria-labelledby="review-about">
        <h2 id="review-about">About this analysis</h2>
        <h3>About the author</h3>
        <p><Link href="/leadership">{review.author}</Link> leads strategic initiatives at The SozoRock Foundation.</p>
        <h3>About {review.series}</h3>
        <p>{review.seriesNote}</p>
        <h3>Cite this review</h3>
        <p>{review.citation}</p>
        <div className="outlook-citation-links"><CopyText text={`${review.citation} ${review.canonicalUrl}`}>Copy citation</CopyText></div>
        <h3 id="review-sources">Sources</h3>
        <ul className="review-sources">{review.sources.map(source => <li key={source.n} id={`source-${source.n}`}><Rich text={source.text} />{source.urls.map(url => <Fragment key={url}> <a href={url}>{new URL(url).hostname.replace(/^www\./u, "")}</a></Fragment>)}</li>)}</ul>
      </section>
    </div>
  </article>;
}
