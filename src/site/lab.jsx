import { Opening, Spread, Passage } from "./press";
import { ActionBand } from "../design/Components";
import { ClassExample } from "../design/ClassExample";
import { AI_LAB } from "./ui";

export function AiLabPage() {
  return <>
    <Opening label={<a href="/platforms">Our Work</a>} title="Ready for what AI does next."
      intro="Free weekly AI sessions for individuals. AI enablement for mission driven organizations. One platform neutral standard."
      action={["For individuals", AI_LAB + "individuals/"]} secondary={["For organizations", AI_LAB + "organizations/"]}>
      <div role="group" className="stack" aria-label="Free sessions every Tuesday at 6:30 pm in the Beacon Bank community room, Albany, New York State, since May 2026.">
        <p className="display">Tuesdays<br /><em>6:30 pm</em></p><p>Beacon Bank community room, Albany, New York State</p>
      </div>
    </Opening>
    <ClassExample />
    <Spread label="Two programs" title="One standard for people and the organizations that serve them.">
      <Passage items={[
        ["Individuals", <><p>Free AI sessions, every Tuesday</p><p>Agents, voice, AI video and app building, for any background.</p></>],
        ["Organizations", <><p>AI enablement for mission driven teams</p><p>Activation, train the trainer certification and AI governance.</p></>],
        ["Standard", <><p>Platform neutral, human judgment first</p><p>ChatGPT, Claude, Copilot, Gemini, Grok and open models, with results published.</p></>],
      ]} />
    </Spread>
    <ActionBand title="Bring the AI Lab to your organization." action={["Book a readiness call", AI_LAB + "organizations/#inquiry"]}>
      A ninety day activation path, certified trainers and AI governance, as a sponsored cohort or a direct engagement.
    </ActionBand>
  </>;
}

