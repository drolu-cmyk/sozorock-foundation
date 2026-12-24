import {Fragment} from 'react';
import {to, type Page} from '@/lib/site';
import no1 from '../reviews/no-1.json';
import no2 from '../reviews/no-2.json';

// The complete text of a Security Review, with its data tables and sources. The summary page links here.
type Labelled = {label: string; text: string};
type Section = {id: string; heading: string; paragraphs: string[]; cases?: Labelled[]; questions?: string[]; items?: Labelled[]; quote?: {text: string; cite: string}; after?: string[]; exhibits?: number[]};
type Exhibit = {headline: string; metric: string; source: string; refs: number[]; formula?: string[]; columns: string[]; rows: string[][]};
type Review = {title: string; issue: string; date: string; readMinutes: number; abstract: string; citation: string; glance: Labelled[]; sections: Section[]; exhibits: Record<string, Exhibit>; glossary: {term: string; text: string}[]; sources: {n: number; text: string; urls: string[]}[]};

const book = 'UnReady to Lead: How America\'s Leaders Are Built';
const curl = (t: string) => t.replace(/(^|[\s([])"/g, '$1“').replace(/"/g, '”').replace(/'/g, '’');

// [[4]] in the text is a link to source 4, and the book's title is set in italics.
function Rich({text}: {text: string}) {
  return text.split(/\[\[(\d+)\]\]/).map((part, i) => i % 2
    ? <sup key={i}><a href={`#source-${part}`} aria-label={`Source ${part}`}>{part}</a></sup>
    : <Fragment key={i}>{part.split(book).map((t, j) => <Fragment key={j}>{j > 0 && <em>{curl(book)}</em>}{curl(t)}</Fragment>)}</Fragment>);
}
const Points = ({list}: {list?: Labelled[]}) => list && <ul>{list.map(p => <li key={p.label}><b>{curl(p.label)}.</b> <Rich text={p.text} /></li>)}</ul>;

function Table({n, exhibit: x}: {n: number; exhibit: Exhibit}) {
  return (
    <figure className="exhibit">
      <figcaption><b>Exhibit {n}. {curl(x.headline)}</b>{curl(x.metric)}</figcaption>
      <table>
        <thead><tr>{x.columns.map(c => <th key={c} scope="col">{curl(c)}</th>)}</tr></thead>
        <tbody>{x.rows.map((row, i) => <tr key={i}>{row.map((cell, j) => j ? <td key={j} data-l={x.columns[j]}>{curl(cell)}</td> : <th key={j} scope="row">{curl(cell)}</th>)}</tr>)}</tbody>
      </table>
      {x.formula && <p>{x.formula.map(curl).join('; ')}</p>}
      <p className="fine">{curl(x.source)} {x.refs.map(r => <a key={r} href={`#source-${r}`} aria-label={`Source ${r}`}>{r} </a>)}</p>
    </figure>
  );
}

function FullReview({review: r, summary}: {review: Review; summary: Page}) {
  const parts = [['glance', 'At a glance'], ...r.sections.map(s => [s.id, s.heading]), ['terms', 'Plain words'], ['cite', 'Cite this review'], ['sources', 'Sources']];
  return (<>
    <section className="hero flat ice">
      <div className="say">
        <nav className="crumbs" aria-label="Breadcrumb"><ol><li><a href={to('home')}>Home</a></li><li><a href={to('research')}>Insights &amp; Research</a></li><li><a href={to(summary)}>Security Review {r.issue}</a></li><li aria-current="page">Full review</li></ol></nav>
        <h1>{r.title}</h1>
        <p>{curl(r.abstract)}</p>
        <p className="by">SozoRock Security Review, {r.issue}, {r.date}. By Dr. Oluwabiyi Adeyemo. {r.readMinutes}-minute read.</p>
      </div>
    </section>
    <section className="band">
      <div className="policy">
        <nav aria-label="On this page"><b>On this page</b>{parts.map(([id, name]) => <a key={id} href={`#${id}`}>{curl(name)}</a>)}</nav>
        <div className="legalese reading">
          <section id="glance"><h2>At a glance</h2><Points list={r.glance} /></section>
          {r.sections.map(s => (
            <section key={s.id} id={s.id}>
              <h2>{curl(s.heading)}</h2>
              <Points list={s.cases} />
              {s.questions && <ul>{s.questions.map(q => <li key={q}>{curl(q)}</li>)}</ul>}
              {s.paragraphs.map(p => <p key={p}><Rich text={p} /></p>)}
              <Points list={s.items} />
              {s.quote && <blockquote><p>“{curl(s.quote.text)}”</p><footer><Rich text={s.quote.cite} /></footer></blockquote>}
              {s.after?.map(p => <p key={p}><Rich text={p} /></p>)}
              {s.exhibits?.map(n => <Table key={n} n={n} exhibit={r.exhibits[n]} />)}
            </section>
          ))}
          <section id="terms"><h2>Plain words</h2><Points list={r.glossary.map(g => ({label: g.term, text: g.text}))} /></section>
          <section id="cite"><h2>Cite this review</h2><p>{curl(r.citation)}</p></section>
          <section id="sources"><h2>Sources</h2><ol>{r.sources.map(s => <li key={s.n} id={`source-${s.n}`}><Rich text={s.text} />{s.urls.map(u => <Fragment key={u}> <a rel="noopener noreferrer" href={u}>{new URL(u).hostname.replace('www.', '')}</a></Fragment>)}</li>)}</ol></section>
          <p className="act"><a className="btn" href={to('contact')}>Request a readiness session</a></p>
        </div>
      </div>
    </section>
  </>);
}

export const FullReview1 = () => <FullReview review={no1 as unknown as Review} summary="security-review-1" />;
export const FullReview2 = () => <FullReview review={no2 as unknown as Review} summary="security-review-2" />;
