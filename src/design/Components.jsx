import { Count } from "./Motion";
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
        [{ transform: "translateY(12px)", opacity: 0 }, { transform: "translateY(0)" }],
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

// A decoder can shift navy by a few RGB levels. Extend the empty corner
// of the actual picture into the margins without rescaling the geography.
function matchPaper(media) {
  const surface = media.closest(".hero");
  if (!surface || !media.clientWidth) return;
  try {
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = 1;
    const context = canvas.getContext("2d");
    context.drawImage(media, 0, 0, 1, 1, 0, 0, 1, 1);
    const [r, g, b] = context.getImageData(0, 0, 1, 1).data;
    if (Math.abs(r - 7) + Math.abs(g - 29) + Math.abs(b - 59) < 18) {
      surface.style.setProperty("--relief-paper", `rgb(${r} ${g} ${b})`);
    }
  } catch {
    // The CSS navy remains available when a browser restricts canvas reads.
  }
}

function Loop({ name, alt, still }) {
  const player = useRef(null);
  const picture = useRef(null);
  const [layout, setLayout] = useState("");
  const [paused, setPaused] = useState(false);
  const [failed, setFailed] = useState(false);
  const base = "/media/films/" + name;
  useEffect(() => {
    const media = matchMedia("(max-width: 55rem)");
    const reduce = matchMedia("(prefers-reduced-motion: reduce)");
    function select() {
      setLayout(reduce.matches || still ? "" : media.matches ? "mobile" : "desktop");
      setFailed(false);
    }
    select();
    media.addEventListener("change", select);
    reduce.addEventListener("change", select);
    return () => {
      media.removeEventListener("change", select);
      reduce.removeEventListener("change", select);
    };
  }, [still]);
  const active = layout && !still && !failed;
  useEffect(() => {
    if (!active && picture.current?.complete) matchPaper(picture.current);
  }, [active]);
  useEffect(() => {
    const el = player.current;
    if (!el || !active) return;
    let current = true;
    function sync() {
      if (document.hidden || paused) el.pause();
      else el.play().catch(error => {
        if (current && error.name !== "AbortError") setPaused(true);
      });
    }
    sync();
    document.addEventListener("visibilitychange", sync);
    return () => {
      current = false;
      document.removeEventListener("visibilitychange", sync);
      el.pause();
    };
  }, [active, layout, paused]);
  const src = base + "-" + layout;
  return <>
    <div className="relief">
      <picture>
        <source media="(max-width: 55rem)" srcSet={base + "-mobile.webp"} />
        <img ref={picture} fetchPriority="high" alt={alt} src={base + "-desktop.webp"}
          onLoad={event => { if (!player.current?.dataset.playing) matchPaper(event.currentTarget); }} />
      </picture>
      {active && <video key={src} ref={player} muted loop playsInline aria-hidden="true"
        poster={src + ".webp"} onError={() => setFailed(true)}
        onPlaying={event => { event.currentTarget.dataset.playing = "true"; matchPaper(event.currentTarget); }}>
        <source src={src + ".mp4"} type="video/mp4" />
        <source src={src + ".webm"} type="video/webm" onError={() => setFailed(true)} />
      </video>}
    </div>
    {active && <button type="button" className="pause" onClick={() => setPaused(value => !value)}
      aria-label={paused ? "Play the bridge animation" : "Pause the bridge animation"}>{paused ? "Play" : "Pause"}</button>}
  </>;
}

export function Hero({ title, intro, eyebrow, action, art, alt, children, loop }) {
  const still = useContext(Still);
  const poster = `/design-media/${art}.webp`;
  return <section className={`hero dark hero-${art}`} aria-label="Opening">
    {loop ? <Loop name={loop} alt={alt} still={still} /> : <picture className="art">
      <source media="(max-width: 42rem)" srcSet={`/design-media/${art}-small.webp`} />
      <img fetchPriority="high" alt={alt} src={poster} />
    </picture>}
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
    <Count value={value} />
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
