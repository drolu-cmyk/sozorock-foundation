import { useContext, useEffect, useRef, useState } from "react";
import { Still } from "./Components";
const ease = "cubic-bezier(.32,.72,0,1)";
const reduced = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

// Keep the final, accessible content in server HTML. Skip offscreen and restored views.
export function useEntrance(play) {
  const ref = useRef(null);
  const done = useRef(false);
  const still = useContext(Still);
  useEffect(() => {
    const node = ref.current;
    if (!node || done.current || still || reduced() || !window.IntersectionObserver) return;
    let stop;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting || done.current) return;
      observer.disconnect();
      done.current = true;
      if (!reduced()) stop = play(node);
    }, { rootMargin: "0px 0px -4%" });
    observer.observe(node);
    return () => { observer.disconnect(); stop?.(); };
  }, [still, play]);
  return ref;
}

function count(node) {
  const n = node.querySelector("[data-count]");
  if (!n) return;
  const final = n.textContent, end = Number(final.replaceAll(",",""));
  const started = performance.now();
  let frame;
  function update(now) {
    const t = Math.min(1, Math.max(0,(now-started)/1060));
    n.textContent = Math.round(end*(1-(1-t)**3)).toLocaleString("en-US");
    if (t < 1) frame = requestAnimationFrame(update);
    else n.textContent = final;
  }
  frame = requestAnimationFrame(update);
  return () => { cancelAnimationFrame(frame); n.textContent = final; };
}
export function Count({ value }) {
  const ref = useEntrance(count);
  const match = typeof value === "string" && value.match(/^([^0-9]*)([0-9,]+)([^0-9.]*)$/);
  return <p ref={ref} className="value">
    {match ? <><span className="read-value">{value}</span><span aria-hidden="true">{match[1]}<span className="count-space"><span className="count-width">{match[2]}</span><span data-count="">{match[2]}</span></span>{match[3]}</span></> : value}
  </p>;
}
function build(node) {
  const marks = node.querySelectorAll("svg rect:last-child");
  const animations = Array.from(marks, (mark,j) => {
    mark.style.transformBox = "fill-box";
    mark.style.transformOrigin = mark.closest("svg")?.getAttribute("aria-label")?.includes("−") || mark.parentElement.parentElement.querySelector("strong")?.textContent.includes("-") ? "right" : "left";
    return mark.animate?.([{transform:"scaleX(0)"},{transform:"scaleX(1)"}],{duration:720,delay:80*j,easing:ease,fill:"backwards"});
  });
  return () => animations.forEach(a => a?.cancel());
}
export function Exhibit({ children, ...props }) {
  return <div ref={useEntrance(build)} className="series" {...props}>{children}</div>;
}

const verbs = ["Listen", "Study", "Build", "Prove"];
function draw(node) {
  const arcs = [...node.querySelectorAll("g[data-arc]")];
  const a = arcs.map((arc,j) => arc.animate?.([{transform:"rotate(-90deg)"},{transform:"rotate(0deg)"}],{duration:770,delay:770*j,fill:"backwards",easing:ease}));
  return () => a.forEach(v => v?.cancel());
}
export function Method({ id }) {
  return <figure className="method" ref={useEntrance(draw)}>
    <svg viewBox="0 0 360 305" role="img" aria-label="Listen to residents. Study the barrier. Build a response. Prove what changed and listen again.">
      <defs><clipPath id={id}><path d="M180 152V50H282V152Z"/></clipPath></defs>
      <circle cx="180" cy="152" r="91" fill="none" stroke="var(--ice-2)" strokeWidth="10"/>
      {verbs.map((word,j) => <g key={word} transform={`rotate(${90*j} 180 152)`}>
        <g clipPath={`url(#${id})`}><g data-arc="" style={{transformOrigin:"180px 152px"}}><path d="M180 61 A91 91 0 0 1 271 152" fill="none" stroke="var(--cobalt)" strokeWidth="10"/></g></g>
        <circle cx="180" cy="61" r="8" fill="var(--navy)"/>
      </g>)}
      <g textAnchor="middle" fill="var(--navy)" fontSize="20" fontWeight="660">
        <text x="180" y="32">Listen</text><text x="319" y="159">Study</text>
        <text x="180" y="288">Build</text><text x="41" y="159">Prove</text>
        <text x="180" y="148">A community</text><text x="180" y="173">question</text>
      </g>
    </svg>
    <figcaption>We ask what gets in the way, test a response and share what changed.</figcaption>
  </figure>;
}

export function ProgramMap() {
  const ref = useRef(null);
  const still = useContext(Still);
  const [active,setActive] = useState(false);
  const [angle,setAngle] = useState(0);
  useEffect(() => {
    if (still || reduced() || !window.IntersectionObserver || navigator.connection?.saveData || navigator.deviceMemory <= 2) return;
    let live = true;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      import("./relief").then(({supportsDepth}) => {
        if (live && supportsDepth()) setActive(true);
      }).catch(() => {});
    });
    observer.observe(ref.current);
    return () => { live = false; observer.disconnect(); };
  },[still]);
  const enabled = active && !still;
  return <figure className="location stack" ref={ref}>
    <div className="map-stage" style={{"--turn":enabled ? angle+"deg" : "0deg"}}>
      <img src="/design-media/program-area.webp" alt="New York State is highlighted on a map of the United States." width="975" height="610" loading="lazy"/>
      {enabled && <div className="depth" aria-hidden="true">{[1,2,3,4].map(z => <img key={z} style={{transform:`translateZ(-${z*2}px)`}} alt="" src="/design-media/program-area.webp" width="975" height="610"/>)}</div>}
    </div>
    <div className="turn" style={{visibility:enabled?"visible":"hidden"}}>
      <button onClick={()=>setAngle(a=>Math.max(-30,a-15))} disabled={angle<=-30}>Turn left</button>
      <button onClick={()=>setAngle(0)}>Reset view</button>
      <button onClick={()=>setAngle(a=>Math.min(30,a+15))} disabled={angle>=30}>Turn right</button>
    </div>
    <figcaption><strong>New York State</strong><br/>The Primary Care Access Program is planned statewide. Enrollment depends on funding.</figcaption>
    <p className="small">The SozoRock Foundation, program terms, December 2026</p>
  </figure>;
}
