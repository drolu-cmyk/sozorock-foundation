import { useState, useEffect } from "react";
import { EngagementForm } from "../components";
import { Link } from "../router";
import { leaders } from "../siteData";
import { RoundtableAccount } from "./ui";
import { upcoming } from "./agenda";
import { ActionBand, Hero, Source, Stat } from "../design/Components";
import { ContactFields } from "../design/Forms";
import { Opening, FormSpread, Spread, Passage } from "./press";

const ROLES = ["Individual or family", "Community organization", "Licensed provider or health organization", "County, state, or public agency", "University or researcher", "Foundation or funder", "Corporate organization", "Other"];
const TOPICS = ["Rural health transformation, Capital Region, New York State", "Rural health workforce and care delivery", "Who Decides? Forum on AI, learning and work", "All of these"];

function InterestForm() {
  const [status, setStatus] = useState("idle");
  const [message, setMessage] = useState("");
  const submit = async (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const organization = String(data.get("eventOrganization") || "").trim() || "Individual participant";
    const payload = {
      name: String(data.get("eventName") || "").trim(),
      email: String(data.get("eventEmail") || "").trim(),
      organization,
      inquiryType: "Institutional or public-sector inquiry",
      role: String(data.get("eventRole") || "Other"),
      stateOrCounty: String(data.get("eventLocation") || "").trim(),
      message: `Event interest: ${String(data.get("eventTopic") || "All of these")}\n\nOrganization or affiliation: ${organization}\n\nPlease tell me when a date and place are confirmed.`,
      website: String(data.get("eventWebsite") || ""),
      consent: data.get("eventConsent") === "yes",
    };
    setStatus("sending");
    setMessage("");
    try {
      const response = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
      const body = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(body.error || "We could not register your interest right now.");
      form.reset();
      setStatus("sent");
      setMessage("Thank you. We will email you when a date and place are confirmed.");
    } catch (error) {
      setStatus("error");
      setMessage(error.message || "We could not register your interest right now. Email contact@sozorockfoundation.org.");
    }
  };
  return <form className="ns-form" onSubmit={submit} aria-describedby="event-status">
    <label className="ns-field">Full name<input name="eventName" type="text" autoComplete="name" required minLength={3} /></label>
    <label className="ns-field">Email address<input name="eventEmail" type="email" autoComplete="email" required /></label>
    <label className="ns-field">Organization (optional)<input name="eventOrganization" type="text" autoComplete="organization" /></label>
    <label className="ns-field">You are<select name="eventRole" required defaultValue=""><option value="" disabled>Select one</option>{ROLES.map((role) => <option key={role}>{role}</option>)}</select></label>
    <label className="ns-field">Interested in<select name="eventTopic" required defaultValue=""><option value="" disabled>Select one</option>{TOPICS.map((topic) => <option key={topic}>{topic}</option>)}</select></label>
    <label className="ns-field">City, state or region<input name="eventLocation" type="text" autoComplete="address-level2" required minLength={2} /></label>
    <label className="ns-honeypot" aria-hidden="true">Website<input name="eventWebsite" type="text" tabIndex={-1} autoComplete="off" /></label>
    <label className="ns-check"><input name="eventConsent" type="checkbox" value="yes" required /><span>The SozoRock Foundation may use this information to respond. See the <Link href="/privacy">Privacy Policy</Link>.</span></label>
    <div className="ns-form-actions"><button className="ns-btn ns-btn-primary" type="submit" disabled={status === "sending"}>{status === "sending" ? "Sending" : "Register interest"}</button></div>
    <p id="event-status" className={`ns-status ${status === "error" ? "error" : ""}`} role="status" aria-live="polite">{message}</p>
  </form>;
}

const volume = "/publication/rebs-v1-2025";
const terms = "https://health.sozorockfoundation.org/primary-care-access";
const address = "contact@sozorockfoundation.org";
const email = "mailto:" + address;
const team = [leaders[0], leaders[2], leaders[1], leaders[3]];
const profiles = ["health-partnerships", "health-education", "global-affairs", "strategic-initiatives"];

function SessionSource() {
  return <Source href={volume}>The SozoRock Foundation, Access Day, October 2025, pages 2 and 4.</Source>;
}

export function EventsPage() {
  return <>
    <Opening id="events-title" label="Events" title="Choose the conversation that matters to you"
      intro="Tell us which topics interest you. We will share dates and places when they are confirmed."
      action={["Register interest", "#register"]}>
      <div className="stack">
        <p className="label">{upcoming[2].format}</p>
        <p className="h2">Who should decide when schools use AI?</p>
        <p>{upcoming[2].where}</p><p className="small">Date to be announced</p>
      </div>
    </Opening>
    <Spread id="upcoming-title" label="Upcoming discussions" title="What would you like to ask?"
      intro={<div className="stack" id="formats-title"><p>Dates are announced as they are confirmed.</p><p>A fireside conversation explores one question. A working roundtable brings people together to examine a decision. A forum invites people affected by a decision to weigh in.</p></div>}>
      <Passage items={upcoming.map(event => [event.title, event.format + " · " + event.where])} />
    </Spread>
    <Spread id="past-title" tone="pale" label="Western New York, New York State planning roundtable" title="A local question shaped Access Day"
      intro={<><p>On September 22, 2025, 12 people took part in a planning session in Western New York, New York State. Participants included people from two county public health jurisdictions and two universities.</p>
      <SessionSource /><p className="small">Participation does not imply endorsement.</p></>}
      action={["Read the findings", volume]}>
      <RoundtableAccount />
    </Spread>
    <FormSpread id="register" label="Event updates" title="Tell us which discussion interests you"
      intro="Register your interest to receive dates by email. You can decide whether to attend when registration opens. This form does not reserve a seat.">
      <InterestForm />
    </FormSpread>
    <ActionBand title="Host a conversation" action={["Discuss hosting", "/partner"]}>Suggest a topic, an audience and a place. We will discuss access needs and who will lead the conversation.</ActionBand>
  </>;
}

export function AboutPage() {
  return <>
    <Hero eyebrow="The SozoRock Foundation, Inc." title="What the Foundation does" art="counties"
      alt="County boundaries span the contiguous United States."
      intro="We bring residents, researchers and practitioners together on health access, workforce capacity and responsible AI."
      action={["Meet our leadership", "/leadership"]} />
    <Spread id="story-title" label="Our work" title="How does a local question become research?"
      intro={<><p>A nearby clinic can still be out of reach. At a planning session in Western New York, New York State, participants raised questions about primary care access.</p>
        <p>The discussion informed Access Day, a framework for rural health equity. It asks what people need before a visit and who can help.</p><SessionSource /></>}
      action={["Read Access Day", volume]}>
      <img className="volume" src="/media/rebs-cover.webp" width="1100" height="1407" loading="lazy" alt="The cover of Access Day introduces a framework for rural health equity." />
    </Spread>
    <Spread id="leaders-title" tone="pale" label="Leadership" title="Who is responsible for the work?"
      intro={<><p>The Foundation organizes learning, convenes discussions and publishes research. Licensed providers make clinical decisions. Universities supervise academic work and assign grades.</p>
      <p>Dr. Oluwabiyi Adeyemo leads strategic initiatives, including research and program development.</p></>}
      action={["Meet the team", "/leadership"]}>
      <img className="portrait" src={team[3].image} width="720" height="840" loading="lazy" alt="Dr. Oluwabiyi Adeyemo directs strategic initiatives at the Foundation." />
    </Spread>
    <Spread id="standards-title" label="Independence" title="Authors answer for the findings"
      intro={<p>We disclose relevant funding and substantial contributions with the work. Sponsors cannot buy a conclusion. We explain material corrections and preserve the publication record.</p>}
      action={["Read our standards", "/standards"]}>
      <h3>Our public charity status</h3>
      <p>The SozoRock Foundation, Inc. is a New York 501(c)(3) public charity.</p>
      <Source>Internal Revenue Service, determination letter, November 4, 2025.</Source>
    </Spread>
    <ActionBand title="Work with the Foundation" action={["Discuss a project", "/partner"]}>Bring a question from your community, a supervised project or a place for people to meet.</ActionBand>
  </>;
}

export function LeadershipPage() {
  return <>
    <Opening label={<a href="/about">About the Foundation</a>} title="Meet the people responsible for our work"
      intro="Find who leads health partnerships, education, global affairs and strategic initiatives."
      action={["Contact the team", "/contact"]}>
      <nav className="directory" aria-label="Leadership profiles">
        {team.map((person, i) => <a key={person.name} href={"#" + profiles[i]}>{person.name}</a>)}
      </nav>
    </Opening>
    {team.map((person, i) => <Spread key={person.name} label={person.title} title={person.name} id={profiles[i]}
      tone={i % 2 ? "pale" : ""} reverse={i % 2 === 1} intro={<>
        <p>{person.bio}</p>
        {person.links?.map(([label, url]) => <p key={url}><a href={url} rel="me noopener">{label}</a></p>)}
        {i === 3 && <p><a href="/publications">Explore the research</a></p>}
      </>}>
      <img className="portrait" loading="lazy" width="720" height="840" decoding="async" src={person.image} alt={person.name + ", " + person.title + "."} />
    </Spread>)}
    <ActionBand title="Reach the team" action={["Contact the team", "/contact"]}>Include the person or program you would like to reach in your message.</ActionBand>
  </>;
}

export function PartnerPage() {
  return <>
    <Opening id="partner-title" label="Partner with us" title="Bring a project or a place"
      intro="Host a cohort, share a health systems project or make space available for a community discussion."
      action={["Discuss a project", "#inquiry"]}>
      <div className="stack">
        <p className="label">For example</p>
        <p className="h2">Who should have access to a record?</p>
        <p>A health system can bring the question. A university can supervise students as they test a policy using sample records.</p>
      </div>
    </Opening>
    <Spread label="Ways to take part" id="fit-title" title="What can your organization contribute?"
      intro={<p>Start with the decision you face, who it affects and what you can offer.</p>}>
      <Passage items={[
        ["Universities", "Supervise a cohort and set expectations for assessment."],
        ["Employers", "Offer a cloud security project and a mentor who can review the work."],
        ["Counties and public agencies", "Share a planning question that public data can help answer."],
        ["Licensed providers", "Explain what a resident needs to arrange a visit. Care stays with the provider."],
        ["Community spaces", "Offer a place to meet, subject to availability and reservation."],
        ["Technology teams", "Provide a training environment with sample data."],
      ]} />
    </Spread>
    <Spread id="how-title" label="Responsibilities" title="Agree on the work before it begins" tone="pale"
      intro={<p>We agree on scope, who supervises the work and what participants should expect. We decide together how to protect privacy, obtain consent and share findings.</p>}>
      <h3>What stays independent</h3>
      <p>Providers direct clinical care. Faculty retain academic oversight and grading. Authors remain responsible for research conclusions.</p>
    </Spread>
    <FormSpread id="inquiry" label="Project inquiry" title="Tell us about your project"
      intro="Use this form to start a conversation. Neither organization makes a commitment by asking.">
      <EngagementForm kind="Partner" />
    </FormSpread>
  </>;
}

function BudgetSource() {
  return <Source href={terms}>The SozoRock Foundation, Primary Care Access Program, December 2026.</Source>;
}

export function SupportPage() {
  return <>
    <Opening id="support-title" label="Support" title="Fund a year of primary care"
      intro="Sponsorship helps a person reach a licensed provider and covers coordination, transportation assistance and reporting."
      action={["Discuss sponsorship", "#inquiry"]}>
      <Stat value="$4,320" source={<BudgetSource />}>Budget for one person for a year.</Stat>
    </Opening>
    <Spread id="gift-title" label="Primary Care Access Program" title="What does a year cover?"
      intro={<><p>Sponsorship covers access to direct primary care with Dr. Michael Purcell at Purcell Integrative Osteopathic Care, ongoing telehealth, education, transportation assistance, coordination and reporting.</p>
        <p>Clinical care remains with the licensed provider. Membership is not health insurance.</p>
        <p>Enrollment depends on funding. The planned start is January 2027 in New York State.</p><BudgetSource /></>}
      action={["Read the program terms", terms]}>
      <figure className="stack budget">
        <h3>The funding target is $108,000</h3>
        <p>Up to 25 participants at $4,320 each.</p>
        <svg viewBox="0 0 300 108" width="100%" role="img" aria-label="Each block represents one annual budget. The funding target covers up to 25 people.">
          {Array.from({ length: 25 }, (_, i) => <rect key={i} x={i % 5 * 61} y={Math.floor(i / 5) * 22} width="56" height="18" fill="currentColor" />)}
        </svg>
        <figcaption>These are planned places. Enrollment begins after funding is confirmed.</figcaption>
        <BudgetSource />
      </figure>
    </Spread>
    <Spread id="account-title" label="Accountability" title="When will sponsors hear from us?" tone="pale"
      intro={<p>Sponsors receive reports throughout the year. Sponsors cannot select participants or influence clinical care. Renewal is optional.</p>}>
      <figure className="stack">
        <figcaption>Reporting schedule</figcaption>
        <div className="months">{[3, 6, 9, 12].map(m => <p key={m}><span>Month</span><strong>{m}</strong></p>)}</div>
        <BudgetSource />
      </figure>
    </Spread>
    <Spread id="other-title" label="Sponsorship" title="Choose how you want to contribute"
      intro={<><p>Other amounts are welcome. You can also sponsor a <a href="/publications">research volume</a>, a <a href="/workforce">workforce cohort</a> or a <a href="/ai-society">public forum</a>.</p>
      <h3 id="give">Give through RoundUp</h3>
      <p id="roundup-title">Round up purchases to make recurring gifts through <a href="https://www.roundup.org/nonprofits/the-sozorock-foundation-ny-albany-p9q164l">RoundUp</a>.</p></>}>
      <h3>Available sponsorship levels</h3>
      <dl className="giving">{[["Community","$5,000"],["Access","$10,000"],["Principal","$25,000"],["Lead","$50,000"]].map(([tier, price]) => <div key={tier}><dt>{tier}</dt><dd>{price}</dd></div>)}</dl>
      <Source>The SozoRock Foundation, sponsorship levels, December 2026.</Source>
    </Spread>
    <FormSpread id="inquiry" label="Sponsorship inquiry" title="Tell us what you want to support"
      intro="This form accepts inquiries only. Contributions to The SozoRock Foundation, Inc. are tax deductible as allowed by law.">
      <EngagementForm kind="Support" />
    </FormSpread>
  </>;
}

function ContactDraft() {
  const [ready, enable] = useState(false);
  const [prepared, setPrepared] = useState(false);
  useEffect(() => enable(true), []);
  function compose(event) {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(event.currentTarget));
    const body = [data.message.trim(), "", data.name.trim(), data.organization.trim(), data.email.trim()].join("\r\n");
    const href = email + "?subject=" + encodeURIComponent(data.interest) + "&body=" + encodeURIComponent(body);
    setPrepared(true);
    window.location.href = href;
  }
  return <fieldset disabled={!ready}>
    <form onSubmit={compose} onInput={() => setPrepared(false)} method="post">
      <ContactFields />
      <p className="full small">By sending the email, you agree that the Foundation may use your details to respond. Read our <a href="/privacy">Privacy Policy</a>.</p>
      <div className="full"><button type="submit" className="action">Open email app</button></div>
      <p role="status" className="full">{prepared && <>Send the draft from your email app. If it did not open, copy your message and email {address}.</>}</p>
    </form>
  </fieldset>;
}

export function ContactPage() {
  return <>
    <Opening compact label="Contact" id="contact-title" title="How can we help?"
      intro="Ask about a program, a publication or an event. Please leave out private health and financial information."
      action={["Write to us", "#inquiry"]}>
      <div className="stack">
        <p className="label">Email the Foundation directly</p>
        <a href={email}>{address}</a>
      </div>
    </Opening>
    <FormSpread id="inquiry" label="Email" title="Prepare your message"
      intro="Your email app will open a draft. Check the message and send it there. Your organization is optional.">
      <ContactDraft />
    </FormSpread>
  </>;
}

const policy = {
  Standards: ["How we check and correct our work", "See who is responsible for evidence, funding disclosures, corrections and the use of AI.", "Report an error"],
  "Privacy Policy": ["How we handle your information", "See what each form collects, how we use it and how to ask about your information.", "Ask about privacy"],
  "Terms of Use": ["How you can use our materials", "Check the conditions for citing, sharing and requesting permission to reuse our work.", "Ask about permissions"],
  Accessibility: ["Get help accessing our work", "Tell us which page or document you need and the format that works for you.", "Request an accessible format"],
  Nondiscrimination: ["Everyone can ask for equal access", "Ask about an accommodation or tell us about a barrier to participation.", "Raise a concern"],
};

export function LegalPage({ title, effective = "September 22, 2026", sections, links = [] }) {
  const [heading, intro, action] = policy[title];
  return <>
    <Opening compact label={title} title={heading} intro={intro} action={[action, email]}>
      <div className="stack"><p>Effective {effective}</p><a href={email}>{address}</a></div>
    </Opening>
    <div className="wrap section grid policy">
      <nav aria-label="Contents">{sections.map(([label], index) => <a key={label} href={"#s" + index}>{label}</a>)}</nav>
      <div>
        {sections.map(([label, text], index) => <section key={label} id={"s" + index} className="stack" tabIndex={-1}>
          <h2>{label}</h2>
          <p>{text.split(address).map((part, i) => i ? <span key={i}><a href={email}>{address}</a>{part}</span> : part)}</p>
        </section>)}
        {links.map(([label, url]) => <p key={url}><a href={url}>{label}</a></p>)}
      </div>
    </div>
    <section className="section pale"><div className="wrap stack"><h2>Contact the Foundation</h2><a href={email}>{address}</a></div></section>
  </>;
}

export const legalPages = {
  "/standards": { title: "Standards", lede: "How we publish, disclose support and correct errors.", sections: [
    ["Independence", "The Foundation and named authors are responsible for research conclusions. Funding does not purchase a conclusion."],
    ["Evidence", "We identify models in development, participant reports, observations, estimates and measured outcomes. Claims link to their sources and limitations."],
    ["Corrections", "Report an error to contact@sozorockfoundation.org with the page or publication and supporting source. Material corrections explain what changed and preserve the publication record."],
    ["Funding", "Relevant funding, sponsorship and substantial in kind support are disclosed with the work. Participation and support do not imply endorsement."],
    ["Authorship and AI", "We identify authors and contributors accurately. AI may assist research, design, coding and workflow. Human reviewers remain responsible for the published work."],
    ["Rights and access", "Citations do not grant reproduction rights. Check each publication’s notice. Contact us about permissions or accessible formats."],
  ] },
  "/privacy": { title: "Privacy Policy", lede: "How we handle information submitted through this website.", links: [["SozoRock Health privacy notice", "https://health.sozorockfoundation.org/privacy"]], sections: [
    ["Scope", "This notice covers the parent website and its forms. Platform services may have additional notices. Publication and inquiry delivery use SozoRock Health services. Read its privacy notice for those services."],
    ["Information collected", "Forms collect the details you submit, including name, email, affiliation, interests and message. Do not send sensitive medical, student, employee, financial, legal or account information."],
    ["Use and service providers", "We use submissions to respond, provide publications, understand participation interest, protect services and keep related records. Hosting, security and email providers may process information for these purposes."],
    ["Retention", "We keep information as reasonably needed for its purpose, security, recordkeeping and applicable obligations. Periods vary by form and service."],
    ["Your choices", "We do not sell personal information or use this website for behavioral advertising. Ask to review, correct or delete your submissions. Some records may need to be retained for security or legal obligations. Publication updates are optional. Consent can be withdrawn."],
    ["Security", "We use administrative, technical and operational safeguards. No website, email or storage system is completely secure. Do not use public forms for urgent or sensitive matters."],
    ["Contact and changes", "Email contact@sozorockfoundation.org with privacy questions. We update this notice when services or practices change and publish the effective date."],
  ] },
  "/terms": { title: "Terms of Use", lede: "Conditions for using this website and its materials.", sections: [
    ["Information and advice", "This site provides general information, not medical, legal, tax, investment, cybersecurity, certification or emergency advice. Use does not create a clinical, professional, fiduciary, auditor or client relationship."],
    ["Use and copyright", "Use the site lawfully. You may cite or link to public pages. Publication specific copyright and permissions govern reproduction and reuse."],
    ["Prohibited activity", "Do not disrupt the service, bypass access controls, submit malicious or unlawful content, unlawfully collect data or imply Foundation affiliation without permission."],
    ["Forms", "Provide accurate information. Do not submit sensitive medical, student, employee, financial, legal or account details. Submitting a form does not establish a partnership, funding agreement or participation commitment. Publication access follows its stated verification process."],
    ["External services", "Linked websites and Foundation platforms may have separate terms, privacy notices and service conditions."],
    ["Availability and corrections", "We aim for accurate information and available services, but do not guarantee completeness, currency or uninterrupted access. We may correct, update or remove material while preserving appropriate publication records."],
    ["Contact", "For rights or terms questions, email contact@sozorockfoundation.org. Publication notices identify ownership and third party rights."],
  ] },
  "/accessibility": { title: "Accessibility", lede: "Request help accessing our website, publications or activities.", sections: [
    ["Our goal", "We aim to meet WCAG 2.2 Level AA. This is a continuing design and testing goal, not a certification of every page or document."],
    ["Website access", "Our approach includes keyboard navigation, visible focus, readable contrast, form labels, meaningful headings, alternative text and reduced motion support."],
    ["Documents and other services", "Some historical documents and third party services may have limitations. Contact us for an accessible format or accommodation."],
    ["Report a barrier", "Email contact@sozorockfoundation.org. Include the page or document, the barrier and the format or accommodation you need. Device or assistive technology details can help but are optional. We will review the request and respond with available options."],
    ["Review", "We review accessibility as services change and prioritize barriers affecting core information and access."],
  ] },
  "/nondiscrimination": { title: "Nondiscrimination", lede: "Equal access and respectful participation.", sections: [
    ["Equal access", "The Foundation does not discriminate in programs, services, partnerships or public resources on the basis of race, color, national origin, ancestry, ethnicity, religion, sex, pregnancy, sexual orientation, gender identity or expression, age, disability, veteran status or other status protected by applicable law."],
    ["Accommodations", "We seek to provide reasonable accommodations and language access where practicable. Contact us before an activity to discuss what would help you participate."],
    ["Partners and venues", "Participating organizations and venues are expected to support lawful, respectful access within their roles. Participation does not transfer responsibilities or imply endorsement."],
    ["Concerns", "Email contact@sozorockfoundation.org with enough information for us to review a concern. Retaliation for raising a good faith concern is not acceptable."],
  ] },
};
