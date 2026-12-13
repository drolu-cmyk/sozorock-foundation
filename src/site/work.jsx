import { Film } from "./Film";
import { Action, ActionBand, Feature, Hero, ProgramFeature, Source } from "../design/Components";
import { DataExhibit } from "../design/Evidence";
import { EngagementForm } from "../components";
import { PartnerForm } from "./forms";
import { AI_LAB, HEALTH, RoundtableAccount } from "./ui";
import { Opening, FormSpread, Passage, Spread } from "./press";
import { Participation, Timeline } from "./home";

export function OurWorkPage() {
  return <>
    <Hero art="counties" alt="A relief map shows county boundaries across the contiguous United States."
      eyebrow="Our Work" title="Start with what your community needs"
      intro="Find help reaching care, give students a project or bring a public question about AI to a forum."
      action={["Choose a program", "#programs"]} />
    <section id="programs" aria-label="Programs">
      <ProgramFeature tone="dark blue" id="access" label="Access" title="Help people reach primary care"
        image="/design-media/crossing.webp" description="A road crosses a suspension bridge." action={["Explore Health Access", "/platforms/health"]}>
        <p>Health Equity Hubs help people prepare for visits. The Primary Care Access Program helps cover costs. Licensed providers make clinical decisions.</p>
        <p>Nike Oye leads health partnerships. Jordan Hare leads health education.</p>
      </ProgramFeature>
      <Spread id="capacity" label="Capacity" title="Give learners a real project" action={["Explore Workforce Capacity", "/workforce"]}
        intro={<p>Dr. Oluwabiyi Adeyemo mentors students in cybersecurity and AI governance. Capella University oversees and grades its graduate work. An Athabasca University undergraduate worked on a security framework for community health sites.</p>}>
        <Timeline />
      </Spread>
      <Spread id="trust" tone="pale" label="Trust" title="Bring an AI decision into public view"
        action={["Explore AI & Society", "/ai-society"]}
        intro={<p>Dr. Oluwabiyi Adeyemo leads AI &amp; Society. Anthony Abraham works with institutions across sectors. The forums invite people affected by a decision to question it.</p>}>
        <Passage items={[
          ["A public question", "What should a student be able to challenge when a school uses AI?"],
          ["A public response", "We plan to publish recommendations and ask the institution to respond."],
          ["Independence", "Funding never buys a conclusion."],
        ]} />
      </Spread>
    </section>
    <ActionBand title="Bring a project to SozoRock" action={["Discuss a project", "/partner"]}>
      Tell us what you want to change, who is affected and what you can contribute.
    </ActionBand>
  </>;
}

export function HealthPage() {
  return <>
    <Hero art="crossing" alt="Vehicles travel across a suspension bridge." eyebrow="Health Access"
      title={<>A ride can put care <span>within reach.</span></>}
      intro="We help people manage costs, arrange transportation and use technology to reach licensed providers."
      action={["Find help with care", HEALTH]} />
    <Spread label="Health equity" title="What gets in the way of care?"
      intro={<p>For someone managing a chronic condition, travel, cost and confusing health information can interrupt care. A device alone cannot answer a question or earn someone’s trust.</p>}>
      <Film name="health-access" />
      <RoundtableAccount />
    </Spread>
    <Spread tone="pale" id="hubs" label="Health Equity Hubs" title="Find help preparing for a visit"
      intro={<><p>We design support for libraries, community centers and homes. We reserve spaces when available. Check the schedule before traveling.</p>
        <p>Health Access Day brings practical health information and help using technology into the same session.</p></>} action={["Offer a space", "/partner"]}>
      <Passage items={[
        ["Library Health Equity Hub", "A reserved space for a scheduled session."],
        ["Community Health Equity Hub", "Help preparing questions and using a device when a session is scheduled."],
        ["Home Health Equity Hub", "Support at home is still in development."],
      ]} />
    </Spread>
    <Spread id="primary-care-access" tone="dark" label="Primary Care Access Program" title="Who can apply for support?"
      intro={<><p>The program plans to sponsor 12 months of primary care for up to 25 people in New York State starting in January 2027. Funding must be confirmed before enrollment.</p>
        <p>Applicants must be 64 or younger, have financial need and live with a chronic condition. One person per household may participate, in any county in New York State.</p>
        <Source>The SozoRock Foundation, program terms, December 2026</Source></>} action={["Ask about eligibility", HEALTH]}>
      <h3>What sponsorship covers</h3>
      <p>Access to direct primary care with Dr. Michael Purcell at Purcell Integrative Osteopathic Care, ongoing telehealth, transportation assistance and health education.</p>
      <p>Clinical care remains with the licensed provider. Membership is not health insurance.</p>
      <a href="/partner">Participate as a licensed provider</a>
    </Spread>
    <Spread label="Rural health and county planning" title="Look beyond the number of clinics"
      intro={<p>Local estimates can help planners ask where transportation, food costs and insurance gaps affect access. Compare the age groups before drawing conclusions.</p>}
      action={["Explore county data", HEALTH + "explore"]}>
      <DataExhibit title="Food insecurity affected more than one in ten" subject="Albany County, New York State, estimated prevalence in 2023"
        rows={[
          { label: "Without insurance, ages 18 to 64", period: "95% interval from 4.2% to 7.0%", percent: 5.5 },
          { label: "Without reliable transportation, ages 18 and older", period: "95% interval from 6.1% to 8.5%", percent: 7.2 },
          { label: "Food insecurity, ages 18 and older", period: "95% interval from 9.9% to 15.0%", percent: 12.2 },
        ]} href="https://data.cdc.gov/resource/swc5-untb.json?locationid=36001"
        publisher="Centers for Disease Control and Prevention, PLACES, 2025 release. Modeled estimates for Albany County, New York State, in 2023." />
    </Spread>
    <ActionBand title="Help a resident reach care" action={["Explore sponsorship", "/support"]}>Support transportation, coordination and access to a licensed provider.</ActionBand>
  </>;
}

export function WorkforcePage() {
  return <>
    <Opening label="Workforce Capacity" title="Give learners real systems to protect"
      intro="Students practice cloud security and governance on supervised projects for the cybersecurity workforce in health systems."
      action={["Host a cohort", "#partner"]}><Timeline /></Opening>
    <Spread id="model" label="Health workforce" title="What should a project deliver?"
      intro={<><p>Who can see a patient record, and who checks that access? Workforce Capacity leads our cybersecurity work for health systems.</p>
        <p>Dr. Oluwabiyi Adeyemo mentors learners in cloud security, access management, risk assessment and AI governance.</p></>}>
      <Film name="workforce" />
      <Passage items={[
        ["A question", "A host identifies a decision its team needs to make."],
        ["A supervised review", "Learners compare the expected safeguards with evidence they have permission to review."],
        ["A handoff", "The team shares its findings, open questions and recommendations for the host."],
      ]} />
    </Spread>
    <Spread tone="pale" label="Cybersecurity workforce" title="Where do security teams need skills?"
      intro={<p>Security practitioners named AI and cloud security among the skills their teams need. A university can build a project around one of those needs and set the academic requirements.</p>}>
      <DataExhibit title="AI led the skills practitioners named" subject="Selected needs reported by cybersecurity professionals"
        rows={[["AI",41],["Cloud security",36],["Risk assessment",29],["Application security",28],["Governance, risk and compliance",27],["Security engineering",27]].map(([label, percent]) => ({ label, percent, period: "2025 survey" }))}
        publisher="ISC2 Cybersecurity Workforce Study, December 2025. The study included 16,029 practitioners and decision makers. The chart shows selected skills."
        href="https://www.isc2.org/Insights/2025/12/2025-ISC2-Cybersecurity-Workforce-Study" />
    </Spread>
    <Participation />
    <ActionBand title="Ready for what AI does next." action={["Explore the AI Lab", AI_LAB]}>SozoRock AI Lab: free sessions every Tuesday and AI enablement for mission driven organizations.</ActionBand>
    <FormSpread id="partner" label="Work with us" title="Host a cohort or share a project"
      intro="Universities can host a cohort. Employers can share a project. Describe the question, who will supervise and what you need back.">
      <PartnerForm />
    </FormSpread>
  </>;
}

export function AiSocietyPage() {
  return <>
    <Opening label="AI & Society" title="Who decides how AI affects you?"
      intro="Bring a question about school, work or health to a public forum on responsible AI." action={["Register interest", "#interest"]}>
      <p className="h2 question">If a school uses AI to assess your work, how can you challenge a mistake?</p>
      <p className="small">Who Decides? Forum · Date to be announced</p>
    </Opening>
    <Spread label="Public trust in AI" title="More people are concerned about AI"
      intro={<><p>Understanding a tool is only part of AI literacy. People also need to know who made a decision, how to raise a concern and when a person will review it.</p><Film name="society" /></>}>
      <DataExhibit title="Concern grew among US adults" subject="US adults more concerned than excited about AI in daily life"
        rows={[{ label: "More concerned than excited", period: "2021", percent: 37 }, { label: "More concerned than excited", period: "June 22 to 28, 2026", percent: 52 }]}
        href="https://www.pewresearch.org/chart/americans-have-grown-more-concerned-about-ai-over-time/"
        publisher="Pew Research Center, August 18, 2026. US adults asked about the increased use of AI in daily life." />
    </Spread>
    <Spread tone="dark" label="Who Decides?" title="What happens to your question?"
      intro={<p>We start with a decision people face. A public discussion can bring different experiences to light and give institutions a specific question to answer.</p>}>
      <Passage items={[
        ["Listen", "Residents, students and workers explain what the decision means for them."],
        ["Recommend", "Participants identify a safeguard they want an institution to consider."],
        ["Follow up", "We plan to publish the questions and recommendations and request a response."],
      ]} />
    </Spread>
    <Spread label="Take part" title="Bring a question or host a conversation"
      intro={<><p>Forum dates and locations will be announced when confirmed. Sponsors can support participation, access and publication. Funding never buys a conclusion.</p>
      <a href="/support">Sponsor a forum</a></>} action={["Offer to host", "/partner"]}>
      <Passage items={[["Forum", "AI, learning and work in Albany, New York State."], ["Roadshow", "A public discussion at a campus or workplace."], ["Fireside", "A conversation about AI in health and public services."]]} />
      <a href="/events">Explore events</a>
    </Spread>
    <FormSpread id="interest" label="Register interest" title="What should the next forum address?"
      intro="You do not need a technical background. We will share dates and places once they are confirmed.">
      <EngagementForm kind="Participation" />
    </FormSpread>
  </>;
}

export function AiLabPage() {
  return <>
    <Opening label={<a href="/platforms">Our Work</a>} title="Ready for what AI does next."
      intro="Free weekly AI sessions for individuals. AI enablement for mission driven organizations. One platform neutral standard."
      action={["For individuals", AI_LAB + "individuals/"]} secondary={["For organizations", AI_LAB + "organizations/"]}>
      <div role="group" className="stack" aria-label="Free sessions every Tuesday at 6:30 pm in the Beacon Bank community room, Albany, New York State, since May 2026.">
        <p className="display">Tuesdays<br /><em>6:30 pm</em></p><p>Beacon Bank community room, Albany, New York State</p>
      </div>
    </Opening>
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

export const programRoutes = {
  "/platforms": OurWorkPage,
  "/platforms/health": HealthPage,
  "/workforce": WorkforcePage,
  "/ai-society": AiSocietyPage,
  "/platforms/ai-lab": AiLabPage,
};
