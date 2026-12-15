import { Exhibit } from "./Motion";
import { useId } from "react";
import { Source } from "./Components";

// Labels stay at the document text size while the accessible bars resize.
export function DataExhibit({ title, subject, rows, publisher, href }) {
  const id = useId();
  return <figure className="exhibit stack" aria-labelledby={id}>
    <h3 id={id}>{title}</h3>
    <Exhibit>
      {rows.map(({ label, period, percent }, i) => <div key={label + period}>
        <div className="measure"><span>{label}</span><strong>{percent}%</strong></div>
        <svg role="img" aria-labelledby={`${id}-bar-${i}`} width="100%" height="24">
          <title id={`${id}-bar-${i}`}>{[subject, label, period, percent + " percent."].join(", ")}</title>
          <rect width="100%" height="24" fill="var(--ice-2)" />
          <rect width={percent + "%"} height="24" fill="var(--cobalt)" />
        </svg>
        <p className="small">{period}</p>
      </div>)}
    </Exhibit>
    <figcaption className="stack">
      <Source href={href}>{publisher}</Source>
      <details>
        <summary>View the data</summary>
        <table>
          <caption>{subject}</caption>
          <thead><tr><th scope="col">Measure</th><th scope="col">Period</th><th scope="col">Share</th></tr></thead>
          <tbody>{rows.map(({ label, period, percent }) =>
            <tr key={label + period}><th scope="row">{label}</th><td>{period}</td><td>{percent}%</td></tr>)}</tbody>
        </table>
      </details>
    </figcaption>
  </figure>;
}

export function FilmPlayer({ title, poster, sources, captions, transcript, credit }) {
  return <figure className="film">
    <video controls playsInline preload="none" aria-label={title} poster={poster}>
      {sources.map(({ src, type, media }) => <source key={src} src={src} type={type} media={media} />)}
      <track kind="captions" srcLang="en" label="English" src={captions} default />
    </video>
    <figcaption className="stack">
      <p className="small">{credit}</p>
      <details>
        <summary>Transcript</summary>
        <div className="stack">{transcript.map((line, i) => <p key={i}>{line}</p>)}</div>
      </details>
    </figcaption>
  </figure>;
}
