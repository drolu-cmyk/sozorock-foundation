import { Film } from "./Film";
import { webEdition } from "./briefs";
import { useEffect, useRef, useState } from "react";
import { Link } from "../router";
import { Opening } from "./press";
import { OutlookPlot } from "./plots";

export function CopyText({ text, children }) {
  const [status, setStatus] = useState("");
  return <span className="outlook-copy"><button type="button" onClick={async () => {
    try { await navigator.clipboard.writeText(text); setStatus("Copied."); }
    catch { setStatus("Select and copy the text shown on this page."); }
  }}>{children}</button><span role="status" aria-live="polite">{status}</span></span>;
}

function Sources({ outlook, ids }) {
  if (!ids?.length) return null;
  return <div className="outlook-source">{ids.map(id => {
    const entry = outlook.sources[id];
    return <p key={id}><a href={entry.url}>{entry.organization} · {entry.date || entry.title}</a></p>;
  })}</div>;
}

const columnLabels = {
  label: "Category", detail: "Firm size", worker: "Worker contribution ($)", total: "Total premium ($)",
  growth: "Projected employment change (%)", openings: "Average annual openings", date: "Survey month",
  use: "Uses AI at least occasionally (%)", plan: "Reports a clear organizational AI plan (%)",
};

// One table per data group: a list of rows, or each list inside a grouped exhibit.
function exhibitTables(exhibit) {
  const groups = Array.isArray(exhibit.data) ? [[null, exhibit.data]] : Object.entries(exhibit.data).filter(([, rows]) => Array.isArray(rows) && rows.length);
  return groups.map(([key, rows]) => ({
    key: key || "data",
    caption: key ? `${exhibit.metric}: ${exhibit.groupLabels?.[key] || key}` : exhibit.metric,
    labels: (key ? exhibit.columns?.[key] : exhibit.columns) || {},
    cols: Object.keys(rows[0]).filter(col => typeof rows[0][col] !== "boolean"),
    rows,
  }));
}

function Exhibit({ outlook, number, label, finding, context }) {
  const exhibit = outlook.exhibits[number];
  return <figure className="outlook-exhibit exhibit stack" aria-labelledby={`exhibit-${number}-title`}>
    <figcaption><p className="outlook-label">Exhibit {label}</p><h3 id={`exhibit-${number}-title`}>{finding || exhibit.headline}</h3><p>{exhibit.metric}</p></figcaption>
    <OutlookPlot number={Number(number)} exhibit={exhibit} december={Boolean(outlook.publicPdf)} />
    <p className="outlook-source">{context || exhibit.note}</p>
    <Sources outlook={outlook} ids={exhibit.sources} />
    <p className="outlook-exhibit-mark"><span>The SozoRock Foundation · {outlook.date}</span>{" · "}<span>Exhibit {exhibit.reportNumber || number} in the full report</span></p>
    <details><summary>View exhibit data</summary>{exhibitTables(exhibit).map(table => <div key={table.key} className="outlook-table" role="region" tabIndex={0} aria-label={`Exhibit ${label} data`}><table><caption>{table.caption}</caption><thead><tr>{table.cols.map(col => <th scope="col" key={col}>{table.labels[col] || columnLabels[col] || col}</th>)}</tr></thead><tbody>{table.rows.map((row, i) => <tr key={i}>{table.cols.map((col, j) => j === 0 ? <th scope="row" key={col}>{row[col]}</th> : <td key={col}>{typeof row[col] === "number" ? row[col].toLocaleString("en-US") : row[col]}</td>)}</tr>)}</tbody></table></div>)}</details>
  </figure>;
}

function AuthorProfile({ outlook }) {
  return <p><Link href="/leadership">{outlook.author}</Link> is {outlook.role} at The SozoRock Foundation. He leads research, policy, technology and program development.</p>;
}

// Share and print controls in the publication's tool row; the share menu follows the menu-button pattern.
export function ShareTools({ outlook, variant = "row" }) {
  const [open, setOpen] = useState(false);
  const [status, setStatus] = useState("");
  const wrap = useRef(null), button = useRef(null), menu = useRef(null);
  const url = outlook.canonicalUrl, enc = encodeURIComponent(url), title = encodeURIComponent(outlook.shareTitle || outlook.title);
  const targets = [
    ["linkedin", "LinkedIn", `https://www.linkedin.com/sharing/share-offsite/?url=${enc}`],
    ["x", "X", `https://x.com/intent/post?text=${title}&url=${enc}`],
    ["facebook", "Facebook", `https://www.facebook.com/sharer/sharer.php?u=${enc}`],
    ["email", "Email", `mailto:?subject=${title}&body=${enc}`],
  ];
  useEffect(() => {
    if (!open) return undefined;
    menu.current?.querySelector("a,button")?.focus();
    const away = event => { if (!wrap.current?.contains(event.target)) setOpen(false); };
    const key = event => { if (event.key === "Escape") { setOpen(false); button.current?.focus(); } };
    document.addEventListener("pointerdown", away); document.addEventListener("keydown", key);
    return () => { document.removeEventListener("pointerdown", away); document.removeEventListener("keydown", key); };
  }, [open]);
  const menuKeys = event => {
    if (!["ArrowDown", "ArrowUp"].includes(event.key)) return;
    event.preventDefault();
    const items = [...menu.current.querySelectorAll("a,button")]; const i = items.indexOf(document.activeElement);
    items[(i + (event.key === "ArrowDown" ? 1 : items.length - 1)) % items.length].focus();
  };
  const copy = async () => {
    try { await navigator.clipboard.writeText(url); setStatus("Link copied"); } catch { setStatus("Copy the address from your browser"); }
    setTimeout(() => setStatus(""), 2400);
  };
  return <div className={`outlook-tools is-${variant}`} ref={wrap}>
    <div className="outlook-tool-wrap">
      <button type="button" className="outlook-tool" ref={button} aria-haspopup="true" aria-expanded={open} aria-controls={`share-menu-${variant}`} onClick={() => setOpen(v => !v)}><span className="outlook-tool-label">Share</span></button>
      {open && <div className="outlook-share-menu" id={`share-menu-${variant}`} ref={menu} role="menu" aria-label="Share this research" onKeyDown={menuKeys}>
        {targets.map(([key, label, href]) => <a key={key} role="menuitem" href={href} target={key === "email" ? undefined : "_blank"} rel="noopener noreferrer" onClick={() => setOpen(false)}>{label}</a>)}
        <button type="button" role="menuitem" onClick={copy}>Copy link</button>
      </div>}
    </div>
    <button type="button" className="outlook-tool" onClick={() => window.print()}><span className="outlook-tool-label">Print</span></button>
    <span className="outlook-tool-status" role="status" aria-live="polite">{status}</span>
  </div>;
}

export function OutlookPage({ outlook }) {
  const article = webEdition(outlook);
  const direct = outlook.publicPdf;
  return <article className="reader">
    <Opening label={<a href="/publications">{outlook.series} · {outlook.date}</a>}
      title={direct ? "What will care cost in 2027?" : "Who pays more for family coverage?"}
      intro={direct ? "See how insurance costs, hiring and digital risks affect families and the institutions they rely on." : "Compare household costs, cybersecurity workforce projections and workplace AI plans in the October Outlook."}
      action={direct ? ["Open the report", direct] : ["Request the report", outlook.accessPath]}
      secondary={["Read the analysis", "#outlook-analysis"]}
      detail={direct ? <p className="small"><a href={direct} download>Download PDF</a></p> : <p className="small">Free PDF with email verification.</p>}>
      <img className="volume" src={outlook.cover} alt={"The " + outlook.date + " SozoRock Outlook cover."} fetchPriority="high" width="612" height="792" />
    </Opening>
    <div className="outlook-reading" id="outlook-analysis">
      <h2>{outlook.bibliographicTitle || outlook.displayTitle}</h2>
      <p className="small"><Link href="/leadership">{outlook.author}</Link> · The SozoRock Foundation · {outlook.date}</p>
      <ShareTools outlook={outlook} />
      {outlook.slug === "economic-outlook-december-2026" && <Film name="outlook" />}
      <p className="label">Web summary</p>
      <p className="lead">{article.summary || outlook.abstract}</p>
      {article.intro !== outlook.abstract && <p>{article.intro}</p>}
      <Sources outlook={outlook} ids={article.intro_sources} />
      {article.sections.map((section, i) => <section key={section.heading}><h2>{section.heading}</h2>{section.paragraphs.map(p => <p key={p}>{p}</p>)}<Sources outlook={outlook} ids={section.sources} /><Exhibit outlook={outlook} number={section.exhibit} finding={section.finding} context={section.context} label={i + 1} /></section>)}
      <section><h2>{article.outlook_heading || "The outlook through October 2027"}</h2><p>{article.outlook}</p>{article.watch && <div className="outlook-watch"><p className="outlook-label">Release calendar at publication · {outlook.date}</p><ul>{article.watch.map(w => <li key={w.what}><span>{w.what}</span><span>{w.when.replace("Quarterly; next", "Quarterly. Next")} · <a href={outlook.sources[w.source].url}>{outlook.sources[w.source].organization}</a></span></li>)}</ul></div>}<div className="outlook-download">
        {direct ? <a className="action" href={direct}>Open the December report</a> : <a className="action" href={outlook.accessPath}>Get the October report</a>}
      </div></section>
      <section className="outlook-about"><h2>About this analysis</h2><p>{article.methods}</p><h3>About the author</h3><AuthorProfile outlook={outlook} /><h3>Cite this outlook</h3><p>{outlook.citation}</p><div className="outlook-citation-links"><CopyText text={`${outlook.citation} ${outlook.canonicalUrl}`}>Copy citation</CopyText><a href={`${outlook.assetBase}/citation.ris`} download>RIS</a><a href={`${outlook.assetBase}/citation.bib`} download>BibTeX</a></div></section>
    </div>
  </article>;
}
