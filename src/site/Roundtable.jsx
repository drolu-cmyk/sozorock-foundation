import { useContext, useState } from "react";
import { Still } from "../design/Components";

const stories = [
  [
    "Access Day",
    "What would bring care closer to home?",
    "In September 2025, 12 people met in Western New York, New York State. Their discussion shaped Access Day, a plan that connects local health services with training for the people who deliver them.",
    "Read the Rural Equity Blueprint",
    "/publication/rebs-v1-2025",
  ],
  [
    "Health Access",
    "Where could a library make a difference?",
    "A virtual visit still requires privacy and a reliable connection. SozoRock Health works with local partners on Health Equity Hubs and gives counties data to compare gaps in care.",
    "Explore Health Access",
    "/platforms/health",
  ],
  [
    "Health Systems Assurance",
    "How does a hospital know a safeguard works?",
    "A policy can say who should see a record. What evidence shows who actually saw it? Our research gives leaders questions to ask about access, exceptions and who acts on the findings.",
    "Read Health Systems Assurance",
    "/publication/hsa-v1-2026",
  ],
  [
    "Workforce Capacity",
    "Who checks access when a person changes jobs?",
    "A change of role can leave old permissions in place. Reviewing permissions is one of the skills graduate learners practice in supervised cloud security projects with SozoRock.",
    "Explore Workforce Capacity",
    "/workforce",
  ],
  [
    "Rural governance",
    "What can a county realistically take on?",
    "A budget tells only part of the story. Our study of Delaware County, New York State, examines how staffing, financial records and community priorities can guide decisions about public services.",
    "Read Rethinking Rural Governance",
    "/publication/rrg-v1-2025",
  ],
  [
    "AI & Society",
    "If AI helps decide who gets a place in a class, who hears an appeal?",
    "Our planned Who Decides? forums invite students, educators and employers to examine decisions like this. We plan to publish the questions, recommendations and institutional responses.",
    "Explore the forums",
    "/ai-society",
  ],
  [
    "Public interest research",
    "What happens when a public service goes offline?",
    "Families can lose access to benefits while an agency works to restore service. The first SozoRock Security Review examines how institutions can test their response before a disruption.",
    "Read the Security Review",
    "/publication/security-review-no-1",
  ],
  [
    "SozoRock AI Lab",
    "How can you compare two roofing estimates?",
    "At his second class, Eric compared estimates from contractors. Edward, a small business owner, described how he uses AI to run the administrative side of his painting business.",
    "Hear their stories",
    "#film",
  ],
];

export function Roundtable() {
  const still = useContext(Still);
  const [{ seat, forward, started }, setStory] = useState({
    seat: 0,
    forward: false,
    started: false,
  });
  const [failed, setFailed] = useState(false);
  const select = (direction) =>
    setStory((previous) => ({
      seat: (previous.seat + direction + stories.length) % stories.length,
      forward: direction > 0,
      started: true,
    }));
  // Each clip includes its destination frame. Backward navigation cuts to the selected seat.
  const arc = forward ? (seat + stories.length - 1) % stories.length : seat;
  return (
    <section className="section pale roundtable" aria-label="Around the table">
      <div className="wrap grid">
        <figure>
          {still || failed ? (
            <img loading="lazy" src="/media/films/forum.webp" alt="" />
          ) : (
            <video
              key={seat}
              muted
              playsInline
              preload={started ? "auto" : "none"}
              autoPlay={started && forward}
              aria-hidden="true"
              poster={started ? undefined : "/media/films/forum.webp"}
              onError={() => setFailed(true)}
              src={`/media/films/forum-${arc}.mp4`}
            />
          )}
          <figcaption className="small">
            Illustration of a SozoRock roundtable
          </figcaption>
        </figure>
        <div className="cases">
          <div className="actions">
            <button
              type="button"
              aria-label="Previous story"
              onClick={() => select(-1)}
            >
              ←
            </button>
            <span className="small">
              {seat + 1} of {stories.length}
            </span>
            <button
              type="button"
              aria-label="Next story"
              onClick={() => select(1)}
            >
              →
            </button>
          </div>
          <div aria-live="polite" aria-atomic="true">
            {stories.map(([topic, title, copy, label, url], i) => (
              <article key={topic} hidden={i !== seat}>
                <p className="label">{topic}</p>
                <h2>{title}</h2>
                <p>{copy}</p>
                <a href={url}>{label}</a>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
