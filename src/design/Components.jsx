import { createContext, useContext, useEffect, useRef, useState } from "react";

export const Still = createContext(false);

// Leave content visible without scripts. Animate once on entry, never count
// through fictitious data or move surrounding text.
export function Reveal({ as: Tag = "div", children, ...props }) {
  const target = useRef(null);
  const played = useRef(false);
  const still = useContext(Still);
  useEffect(() => {
    const el = target.current;
    if (still || played.current || !el.animate || !window.IntersectionObserver) return;
    let flight;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      played.current = true;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const css = getComputedStyle(el);
      flight = el.animate(
        [{ transform: "translateY(9px)" }, { transform: "translateY(0)" }],
        { duration: parseFloat(css.getPropertyValue("--enter")), easing: css.getPropertyValue("--ease").trim() },
      );
    });
    observer.observe(el);
    return () => { observer.disconnect(); flight?.cancel(); };
  }, [still]);
  return <Tag {...props} ref={target}>{children}</Tag>;
}

export function Action({ to }) {
  return <a className="action" href={to[1]}>{to[0]}</a>;
}

function Loop({ src, poster }) {
  const video = useRef(null);
  const [paused, setPaused] = useState(true);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    const el = video.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    el.play().catch(() => setPaused(true));
    return () => el.pause();
  }, []);
  if (failed) return null;
  return <>
    <video className="loop" ref={video} aria-hidden="true" muted playsInline loop poster={poster}
      src={src} onError={() => setFailed(true)} onPause={() => setPaused(true)} onPlay={() => setPaused(false)} />
    <button className="pause" type="button" onClick={() => {
      const el = video.current;
      if (el.paused) el.play().catch(() => setFailed(true));
      else el.pause();
    }}>{paused ? "Play" : "Pause"}</button>
  </>;
}

export function Hero({ title, intro, eyebrow, action, art, alt, children, loop }) {
  const still = useContext(Still);
  const poster = `/design-media/${art}.webp`;
  return <section className={`hero dark hero-${art}`} aria-label="Opening">
    <picture className="art">
      <source media="(max-width: 42rem)" srcSet={`/design-media/${art}-small.webp`} />
      <img fetchPriority="high" alt={alt} src={poster} />
    </picture>
    {loop && !still && <Loop key={loop} src={loop} poster={poster} />}
    <div className="wrap hero-inner">
      <div className="hero-copy" aria-live="polite" aria-atomic="true">
        {eyebrow && <p className="label">{eyebrow}</p>}
        <h1 className={!eyebrow ? "display" : undefined}>{title}</h1>
        <p className="lead">{intro}</p>
        <Action to={action} />
      </div>
      {children}
    </div>
  </section>;
}

export function Source({ href, children }) {
  return <p className="small">{href ? <a href={href} rel="noopener">{children}</a> : children}</p>;
}

export function Stat({ value, children, source }) {
  return <figure className="stat stack">
    <Reveal as="p" className="value">{value}</Reveal>
    <figcaption className="stack"><p>{children}</p>{source}</figcaption>
  </figure>;
}

export function Feature({ id, label, title, children, media, action, reverse, tone = "" }) {
  return <section id={id} className={`section ${tone}`}>
    <div className={`wrap grid feature${reverse ? " reverse" : ""}`}>
      <Reveal className="stack feature-copy">
        <p className="label">{label}</p><h2>{title}</h2>
        {children}
        {action && <Action to={action} />}
      </Reveal>
      <div className="feature-media">{media}</div>
    </div>
  </section>;
}

export function ProgramFeature({ image, description, ...content }) {
  return <Feature {...content} media={<img className="program" src={image} alt={description} width="1090" height="1072" loading="lazy" />} />;
}

export function ResearchFeature({ cover, description, ...content }) {
  return <Feature {...content} reverse tone="dark blue" media={<img className="edition" width="645" height="657" loading="lazy" src={cover} alt={description} />} />;
}

export function Person({ person, description, children }) {
  return <Feature id="people" label={person.title} title={person.name} action={["Meet our leadership", "/leadership"]}
    media={<img className="person" src={person.image} width="340" height="425" loading="lazy" alt={description} />}>{children}</Feature>;
}

export function Quote({ children, credit, href }) {
  return <figure className="quote wrap">
    <blockquote cite={href}><p>“{children}”</p></blockquote>
    <figcaption><a href={href}>{credit}</a></figcaption>
  </figure>;
}

export function Event({ name, date, location, children, action }) {
  return <article className="event wrap grid">
    <div className="stack"><p className="label">{date}</p><h2>{name}</h2><p>{location}</p></div>
    <div className="stack">{children}<Action to={action} /></div>
  </article>;
}

export function ActionBand({ title, children, action }) {
  return <section className="dark blue section">
    <div className="wrap band">
      <div className="stack"><h2>{title}</h2><p>{children}</p></div>
      <Action to={action} />
    </div>
  </section>;
}
