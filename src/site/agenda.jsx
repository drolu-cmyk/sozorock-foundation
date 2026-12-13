import { Go } from "./ui";
export const upcoming = [
  { format: "Fireside", title: "Rural health transformation in the Capital Region", where: "Albany and surrounding counties, New York State" },
  { format: "Working Roundtable", title: "Rural health workforce and care delivery", where: "Warren and Washington counties, New York State" },
  { format: "Who Decides? Forum", title: "AI, learning and work", where: "Albany, New York State" },
];

export function UpcomingTiles({ action = "#register" }) {
  return <ul className="ns-grid g3" style={{ gap: 24 }}>
    {upcoming.map((event) => <li key={event.title}><Go href={action} className="ns-tile tall">
      <span className="lab">{event.format}</span>
      <span><span className="ttl">{event.title}</span><span className="sub">{event.where}</span></span>
      <span className="foot"><span className="ns-src">Date to be announced</span><span className="ns-go" aria-hidden="true">→</span></span>
    </Go></li>)}
  </ul>;
}
