import { Fragment } from "react";
import { Link } from "../router";
import { CopyText, ShareRail, ShareTools } from "./outlook";
import "../outlook.css";
import "../security-review.css";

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
  return <figure className="outlook-exhibit review-exhibit" aria-labelledby={`exhibit-${number}-title`}>
    <figcaption className="review-visually-hidden"><span id={`exhibit-${number}-title`}>Exhibit {number}. {exhibit.headline}</span></figcaption>
    <img src={`${review.assetBase}/${exhibit.file}`} alt={`Exhibit ${number}. ${exhibit.headline}. ${exhibit.metric}. The data follow below the image.`} width={exhibit.width} height={exhibit.height} loading="lazy" decoding="async" />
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
  return <section aria-labelledby={`review-${section.id}`}>
    <h2 id={`review-${section.id}`}>{section.heading}</h2>
    {section.cases && <div className="review-cases">{section.cases.map(item => <div key={item.label}><h3>{item.label}</h3><p>{item.text}</p></div>)}</div>}
    {section.questions && <ul className="review-questions">{section.questions.map(q => <li key={q}>{q}</li>)}</ul>}
    {section.paragraphs.map(p => <p key={p}><Rich text={p} /></p>)}
    {section.items && <div className="review-cases">{section.items.map(item => <div key={item.label}><h3>{item.label}</h3><p><Rich text={item.text} /></p></div>)}</div>}
    {section.quote && <blockquote className="review-quote"><p>&ldquo;{section.quote.text}&rdquo;</p><footer><Rich text={section.quote.cite} /></footer></blockquote>}
    {section.after?.map(p => <p key={p}><Rich text={p} /></p>)}
    {section.exhibits?.map(n => <Exhibit key={n} review={review} number={n} />)}
  </section>;
}

export function SecurityReviewPage({ review }) {
  const stat = review.heroStat;
  return <article className="ns outlook-page review-page">
    <header className="outlook-hero review-hero ns-shell">
      <div>
        <Link className="outlook-breadcrumb" href="/publications">Research</Link>
        <p className="outlook-label">{review.series} · {review.issue} · {review.date}</p>
        <h1>{review.displayTitle}</h1>
        <p className="outlook-deck">{review.abstract}</p>
        <p className="outlook-byline">By <Link href="/leadership">{review.author}</Link>{` · Analysis · ${review.readMinutes}-minute read`}</p>
        <div className="ns-actions"><a className="outlook-textlink" href="#review-analysis">Read the analysis</a></div>
        <ShareTools outlook={review} />
      </div>
      {stat && <div className="review-stat" aria-label="Key finding">
        <p className="outlook-stat-value">{stat.value}</p>
        <p className="outlook-stat-text">{stat.text}</p>
        <p className="ns-src">Source: <a href={`#source-${stat.ref}`}>{stat.source}</a></p>
      </div>}
    </header>
    <div className="outlook-reading" id="review-analysis">
      <ShareRail outlook={review} />
      <section className="review-glance" aria-labelledby="review-glance-title">
        <h2 id="review-glance-title">At a glance</h2>
        {review.glance.map(item => <div key={item.label}><h3>{item.label}</h3><p>{item.text}</p></div>)}
      </section>
      {review.sections.map(section => <Section key={section.id} review={review} section={section} />)}
      <section aria-labelledby="review-terms">
        <h2 id="review-terms">Plain words behind the keywords</h2>
        <dl className="review-terms">{review.glossary.map(item => <div key={item.term}><dt>{item.term}</dt><dd>{item.text}</dd></div>)}</dl>
      </section>
      {review.pathways && <section aria-labelledby="review-work">
        <h2 id="review-work">{review.pathways.heading}</h2>
        <p>{review.pathways.intro}</p>
        <div className="review-cases">{review.pathways.items.map(item => <div key={item.label}><h3>{item.label}</h3><p><Rich text={item.text} /></p><p><Link className="outlook-textlink" href={item.href}>{item.action}</Link></p></div>)}</div>
        <p>{review.pathways.closing}</p>
      </section>}
      <section className="outlook-about" aria-labelledby="review-about">
        <h2 id="review-about">About this analysis</h2>
        <h3>About the author</h3>
        <p><Link href="/leadership">{review.author}</Link><Rich text={review.authorProfile.slice(review.author.length)} /></p>
        <h3>About {review.series}</h3>
        <p>{review.seriesNote}</p>
        <h3>Cite this review</h3>
        <p>{review.citation}</p>
        <div className="outlook-citation-links"><CopyText text={`${review.citation} ${review.canonicalUrl}`}>Copy citation</CopyText></div>
        <h3 id="review-sources">Sources</h3>
        <ol className="review-sources">{review.sources.map(source => <li key={source.n} id={`source-${source.n}`}><Rich text={source.text} />{source.urls.map(url => <Fragment key={url}> <a href={url}>{new URL(url).hostname.replace(/^www\./u, "")}</a></Fragment>)}</li>)}</ol>
      </section>
    </div>
  </article>;
}
