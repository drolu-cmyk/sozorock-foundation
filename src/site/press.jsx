import { useEffect, useRef, useState } from "react";
import { Action, Reveal, Still } from "../design/Components";
import { Header, Footer } from "../design/Navigation";
import { BriefingForm } from "../BriefingForm";

export function Frame({ children }) {
  const newsletter = useRef(null);
  useEffect(() => {
    function openBriefing() {
      if (window.location.hash === "#briefing" && newsletter.current) newsletter.current.open = true;
    }
    openBriefing();
    window.addEventListener("hashchange", openBriefing);
    return () => window.removeEventListener("hashchange", openBriefing);
  }, []);
  const [reduced, reduce] = useState(false);
  const [paused, pause] = useState(false);
  useEffect(() => {
    const pref = matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => reduce(pref.matches);
    update();
    pref.addEventListener("change", update);
    return () => pref.removeEventListener("change", update);
  }, []);
  return <Still.Provider value={paused || reduced}>
    <div className="sr press" data-still={paused || reduced}>
      <a href="#main-content" className="skip">Skip to content</a>
      <Header />
      <main id="main-content" tabIndex={-1}>{children}</main>
      {!reduced && <div className="motion-switch dark">
        <button type="button" onClick={() => pause(!paused)}>{paused ? "Resume motion" : "Pause motion"}</button>
      </div>}
      <div className="endpaper">
      <aside className="wrap subscription" id="briefing" aria-label="Newsletter">
        <details ref={newsletter}>
          <summary>Subscribe to The SozoRock Briefing</summary>
          <div className="grid">
            <h2>Get research and events by email</h2>
            <div className="fields"><BriefingForm /></div>
          </div>
        </details>
      </aside>
      <Footer />
      </div>
    </div>
  </Still.Provider>;
}

// Openings with live type and data stay readable with CSS zoom and without scripts.
export function Opening({ label, title, intro, action, children, secondary, compact, id, tone = "", detail }) {
  return <section className={"opening dark " + tone + (compact ? " compact" : "")}>
    <div className="wrap grid">
      <div className="stack">
        {label && <p className="label">{label}</p>}
        <h1 id={id}>{title}</h1>
        <p className="lead">{intro}</p>
        {action && <div className="actions"><Action to={action} />{secondary && <a href={secondary[1]}>{secondary[0]}</a>}</div>}
        {detail}
      </div>
      {children && <div className="visual">{children}</div>}
    </div>
  </section>;
}

export function Spread({ id, label, title, intro, children, tone = "", action, reverse }) {
  return <section id={id} className={"section " + tone}>
    <div className={"wrap grid feature spread" + (reverse ? " reverse" : "")}>
      <Reveal className="stack feature-copy">
        {label && <p className="label">{label}</p>}<h2>{title}</h2>{intro}
        {action && <Action to={action} />}
      </Reveal>
      <div className="stack feature-media">{children}</div>
    </div>
  </section>;
}

export function Passage({ items }) {
  return <dl className="passage">{items.map(([term, detail]) =>
    <div key={term}><dt>{term}</dt><dd>{detail}</dd></div>
  )}</dl>;
}

export function FormSpread({ id, label, title, intro, children }) {
  return <Spread id={id} label={label} title={title} intro={<p>{intro}</p>}>
    <div className="fields">{children}</div>
  </Spread>;
}
