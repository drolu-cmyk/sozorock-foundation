import { ProgramMap } from "../design/Motion";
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
      intro="Use local evidence to plan health services, give students a project or bring a public question about AI to a forum."
      action={["Choose a program", "#programs"]} />
    <section id="programs" aria-label="Programs">
      <ProgramFeature tone="dark blue" id="access" label="Access" title="Plan for gaps in primary care"
        image="/media/health-access.webp" description="Two people use a tablet in a library." action={["Explore Health Access", "/platforms/health"]}>
        <p>SozoRock Health helps counties compare physician supply, preventive care and barriers to access. The Access Day framework connects those findings to decisions about staffing, training and local responsibility.</p>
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
    <Hero art="counties" alt="County boundaries in the contiguous United States." eyebrow="Health Access"
      title={<>Where is primary care in short supply?</>}
      intro="SozoRock Health helps counties compare local needs and plan services with providers, libraries and community organizations."
      action={["Explore SozoRock Health", HEALTH]} />
    <Spread label="County planning" title="How many people share one primary care physician?"
      intro={<><p>Orleans County has more than four times as many residents per primary care physician as neighboring Genesee County. What would it take to staff another clinic, and which communities would it serve?</p>
        <p>In Western New York, public health and university participants helped shape Access Day. The framework asks which services residents need, who can provide them and how local leaders will measure progress.</p></>}
      action={["Read Access Day", "/publication/rebs-v1-2025"]}>
      <RoundtableAccount />
    </Spread>
    <Spread tone="pale" id="hubs" label="Health Equity Hubs" title="A private place for a virtual visit"
      intro={<><p>Our Health Equity Initiative works through libraries, community centers and homes. A private room, a device and an internet connection can make a virtual visit possible.</p>
        <p>Health Access Day brings health education, interpretation and screenings by licensed providers together. The provider keeps the clinical record.</p></>} action={["Offer a space", "/partner"]}>
      <Passage items={[
        ["Library Health Equity Hub", "A reserved space for a scheduled session."],
        ["Community Health Equity Hub", "Device access and digital skills practice at scheduled events."],
        ["Home Health Equity Hub", "Support at home is still in development."],
      ]} />
    </Spread>
    <Spread id="primary-care-access" tone="dark" label="Primary Care Access Program" title="Who can apply for support?"
      intro={<><p>The program plans to sponsor 12 months of primary care for up to 25 people in New York State starting in January 2027. Funding must be confirmed before enrollment.</p>
        <p>Applicants must be 64 or younger, have financial need and live with a chronic condition. One person per household may participate, in any county in New York State.</p>
        <Source>The SozoRock Foundation, program terms, December 2026</Source></>} action={["Ask about eligibility", HEALTH]}>
      <ProgramMap />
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
    <ActionBand title="Sponsor a year of primary care" action={["Explore sponsorship", "/support"]}>Help fund a year of care with a licensed provider for New Yorkers with chronic conditions.</ActionBand>
  </>;
}

export function WorkforcePage() {
  return <>
    <Opening label="Workforce Capacity" title="Give learners real systems to protect"
      intro="Students practice cloud security and governance on supervised projects with universities and host organizations."
      action={["Host a cohort", "#partner"]}><Timeline /></Opening>
    <Spread id="model" label="Health workforce" title="What should a project deliver?"
      intro={<><p>Suppose a hospital employee changes roles. Can they still open records they no longer need? A student team can test that question with sample data and show a mentor what it found.</p>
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
      intro={<p>If a school uses AI to flag an assignment, students and educators may disagree about what counts as evidence. A forum can ask the school who reviews the flag and how a student can appeal.</p>}>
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

export const programRoutes = {
  "/platforms": OurWorkPage,
  "/platforms/health": HealthPage,
  "/workforce": WorkforcePage,
  "/ai-society": AiSocietyPage,
};
