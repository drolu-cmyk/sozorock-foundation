import { Action, Feature } from "./Components";
import { FilmPlayer } from "./Evidence";

const base = "/media/ai-lab/ai-lab-film";
const sources = [
  { src: base + "-720.mp4", type: "video/mp4", media: "(max-width: 900px)" },
  { src: base + "-1080.mp4", type: "video/mp4" },
];

const transcript = [
  "Last week I knew nothing, I was a complete newbie.",
  "From last week till today I went online and I studied with ChatGPT then tonight we use that knowledge to be able to try to compare the estimates of the contractors who want to fix our roof.",
  "I retired I was practicing immigration law for over 50 years and",
  "Wonderful and how old are you right now?",
  "I'm 85.",
  "What I had to learn in the beginning was knowing what questions to ask AI",
  "Yeah so I own a small interior painting business I've used AI now to create my website to create my logos and to create my business cards pretty much all aspects of the admin tasks of owning a small business.",
  "Eric's doing great this is only his second time here and he's already done so much",
  "Good I'll be back.",
];

export function ClassExample() {
  return <Feature id="film" tone="pale" label="SozoRock AI Lab"
    title="Eric is 85. Last week he knew nothing about AI."
    media={<FilmPlayer title="Eric and Edward at a Tuesday class of the SozoRock AI Lab in Albany, New York State"
      poster={base + "-poster.webp"} sources={sources} captions={base + ".vtt"} transcript={transcript}
      credit="Filmed at a Tuesday class, October 2026. Shared with the participants’ permission." />}>
    <p>At his second class he used it to compare contractor estimates. The Lab runs free AI sessions every Tuesday in Albany, New York State, at 6:30 pm in the Beacon Bank community room.</p>
    <div className="actions">
      <Action to={["Explore the AI Lab", "https://ai-lab.sozorockfoundation.org/"]} />
      <a href="https://ai-lab.sozorockfoundation.org/individuals/#apply">Reserve a free seat</a>
    </div>
  </Feature>;
}
