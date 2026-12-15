import { Exhibit } from "../design/Motion";
// The bars share a scale within each measure. Labels wrap in HTML and the
// numeric values never shrink on narrow screens. Every exhibit retains its table.
export function Bars({ rows, label, percent = false, dollars = false }) {
  const max = percent ? 100 : Math.max(1, ...rows.map(([, n]) => Math.abs(n)));
  const signed = rows.some(([, n]) => n < 0);
  const unit = (n) => (dollars ? "$" : "") + n.toLocaleString("en-US") + (percent ? "%" : "");
  return <Exhibit role="group" aria-label={label}>
    {rows.map(([name, n]) => {
      const width = Math.abs(n) / max * (signed ? 50 : 100);
      const x = signed ? (n < 0 ? 50 - width : 50) : 0;
      return <div key={name}>
        <div className="measure"><span>{name}</span><strong>{unit(n)}</strong></div>
        <svg width="100%" height="18" role="img" aria-label={name + ", " + unit(n)}>
          <rect width="100%" height="18" fill="var(--ice-2)" />
          <rect x={x + "%"} width={width + "%"} height="18" fill="var(--cobalt)" />
        </svg>
      </div>;
    })}
  </Exhibit>;
}

export function Sequence({ pairs }) {
  return <dl className="chronology">{pairs.map(([term, text], i) =>
    <div key={i}><dt>{term}</dt><dd>{text}</dd></div>)}</dl>;
}

export function OutlookPlot({ exhibit, number, december }) {
  const rows = exhibit.data;
  const label = exhibit.metric;
  if (!december) {
    if (number === 3) return <Bars label={label} rows={rows.map(r => [r.label, r.worker])} dollars />;
    if (number === 4) return <Bars label={label} rows={rows.map(r => [r.label, r.growth])} percent />;
    return <Bars label={label} rows={rows.flatMap(r => [[r.date + " · Employee use", r.use], [r.date + " · Clear workplace plan", r.plan]])} percent />;
  }
  if (number === 2) return <Bars label={label} rows={rows.map(r => [String(r.year), r.premium])} dollars />;
  if (number === 4) return <Bars label={label} rows={rows.map(r => [r.label, r.health])} percent />;
  if (number === 5 || number === 7) return <Bars label={label} rows={rows.map(r => [r.label, r.value])} percent={number === 5} />;
  if (number === 9) return <Sequence pairs={rows.map(r => [r.date, r.event])} />;
  return <Sequence pairs={rows.phases.map(r => [r.name, r.action])} />;
}

export function ReviewPlot({ number, rows }) {
  if (number === 4) return <Bars label="Changes in separate surveys" percent
    rows={rows.flatMap(([label, ...values]) => values.map(value => [label + " " + value.slice(value.indexOf("(")), parseFloat(value)]))} />;
  if (number === 2) return <Sequence pairs={rows.map(r => [r[0], r[1]])} />;
  return <Sequence pairs={rows.map(r => [r[0], r.slice(1).join(". ")])} />;
}
