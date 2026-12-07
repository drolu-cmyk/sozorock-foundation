import { useState } from "react";
import { Link } from "../router";
import { Band, Btn, Bullets, Go, More, Sec } from "./ui";
import { AUDIENCES, LIMITS, secretLabel, shelfLife, years } from "./shelfLifeModel";

const FILM = "/media/shelf-life/shelf-life-4x5.mp4";
const CAPTIONS = "/media/shelf-life/shelf-life-4x5.en.vtt";
const POSTER = "/media/shelf-life/shelf-life-poster.webp";

const reasons = [
  {
    text: "On December 2, 2026, the NSA, CISA and the White House Office of the National Cyber Director said AI companies had disclosed discoveries affecting some encryption in use today, while assessing no immediate and widespread threat.",
    source: ["SecureWorld", "https://www.secureworld.io/industry-news/post-quantum-cryptography-nsa-ai-warning"],
  },
  {
    text: "Harvest now, decrypt later: attackers copy encrypted data today and wait for a computer strong enough to open it.",
    source: ["Palo Alto Networks", "https://www.paloaltonetworks.com/cyberpedia/what-is-q-day"],
  },
  {
    text: <>The new standard locks hold. Reviewers found that even 2<sup><span className="ns-sr">to the power of </span>1000</sup> quantum operations would fall far short against the smallest ML-KEM settings, while today’s RSA and elliptic curve locks need far fewer.</>,
    source: ["Mezha", "https://mezha.ua/en/news/claude-quantum-cryprography-attack-317735/"],
  },
];

const sources = [
  ["Post-Quantum Cryptography: Decoding the NSA’s AI Warning", "SecureWorld, December 3, 2026", reasons[0].source[1]],
  ["What Is Q-Day? Quantum Computing and Cyber Risk", "Palo Alto Networks", reasons[1].source[1]],
  ["Anthropic Finds Theoretical Quantum Attack on Math Behind U.S. Security Standards", "The Quantum Insider, November 30, 2026", reasons[2].source[1]],
  ["M-26-15, Execution of the Migration to Post-Quantum Cryptography", "Office of Management and Budget, June 24, 2026", "https://www.whitehouse.gov/wp-content/uploads/2026/06/M-26-15-Execution-of-the-Migration-to-Post-Quantum-Cryptography.pdf"],
  ["Google just revised its Q-Day timeline", "ITPro, March 27, 2026", "https://www.itpro.com/uk/security/google-just-revised-its-q-day-timeline-quantum-computers-could-break-existing-encryption-techniques-within-three-years-and-enterprises-are-nowhere-near-ready"],
  ["Quantum Computing: Federal Actions Needed to Prepare for Emerging Cyber Threat, GAO-27-108740", "U.S. Government Accountability Office, October 6, 2026", "https://files.gao.gov/reports/GAO-27-108740/index.html"],
];

const keepWhole = (text) => text.split(/(M-26-15|GAO-27-108740)/u).map((part, index) => (index % 2 ? <span key={part} className="ns-nowrap">{part}</span> : part));

function Range({ id, label, value, display, min, max, help, onChange }) {
  const share = (value - min) / (max - min);
  return <div className="ns-range">
    <div className="ns-range-head">
      <label htmlFor={id}>{label}</label>
      <output htmlFor={id} className="ns-range-val">{display}</output>
    </div>
    <div className="ns-range-track">
      <span className="ns-range-fill" style={{ width: `calc(${share} * (100% - 24px) + 12px)` }} aria-hidden="true" />
      <input id={id} type="range" min={min} max={max} step={1} value={value} aria-valuetext={display} aria-describedby={`${id}-help`} onChange={(event) => onChange(Number(event.target.value))} />
    </div>
    <p className="ns-src" id={`${id}-help`}>{help}</p>
  </div>;
}

function ShelfLifeTest({ audience, setAudience }) {
  const profile = AUDIENCES[audience];
  const [secret, setSecret] = useState(profile.secret);
  const [switchYears, setSwitchYears] = useState(profile.switchYears);
  const [qDay, setQDay] = useState(LIMITS.qDay.initial);
  const result = shelfLife({ secret, switchYears, qDay });

  const choose = (key) => {
    setAudience(key);
    setSecret(AUDIENCES[key].secret);
    setSwitchYears(AUDIENCES[key].switchYears);
  };

  const secretBasis = result.secret >= LIMITS.secret.max ? "a lifetime, counted as 50 years," : years(result.secret);

  return <Sec id="shelf-life-test" labelledBy="shelf-life-test-title" className="ns-shelf-sec">
    <div className="ns-shelf">
      <div className="ns-shelf-inputs">
        <h2 className="ns-eyebrow" id="shelf-life-test-title">The Shelf-Life Test</h2>
        <p className="ns-src ns-shelf-private">Your answers never leave your browser.</p>
        <div className="ns-shelf-who">
          <p className="ns-shelf-label" id="shelf-life-who">Whose data?</p>
          <div className="ns-toggle" role="group" aria-labelledby="shelf-life-who">
            {Object.entries(AUDIENCES).map(([key, item]) => <button key={key} type="button" className={`ns-btn ${key === audience ? "ns-btn-primary" : "ns-btn-ice"}`} aria-pressed={key === audience} onClick={() => choose(key)}>{item.label}</button>)}
          </div>
          <p className="ns-src">Example: {profile.example}</p>
        </div>
        <Range id="shelf-life-secret" label="How long must this data stay secret?" value={result.secret} display={secretLabel(result.secret)} {...LIMITS.secret} help={profile.secretHelp} onChange={setSecret} />
        <Range id="shelf-life-switch" label="How long would it take to switch to new encryption?" value={result.switchYears} display={years(result.switchYears)} {...LIMITS.switchYears} help={profile.switchHelp} onChange={setSwitchYears} />
        <Range id="shelf-life-qday" label="When do you expect Q-Day?" value={result.qDay} display={`In ${years(result.qDay)}`} min={LIMITS.qDay.min} max={LIMITS.qDay.max} help="Q-Day is the day a quantum computer can break the encryption most of the internet uses today. The earliest public estimate is 2029; most experts expect the 2030s." onChange={setQDay} />
      </div>

      <a className="ns-shelf-peek" href="#shelf-life-result" aria-hidden="true" tabIndex={-1}><span>{result.title}</span><strong>{result.value} {result.unit}</strong></a>

      <figure className={`ns-shelf-result v-${result.verdict}`} id="shelf-life-result" aria-labelledby="shelf-life-verdict">
        <p className="ns-eyebrow">Your result</p>
        <div role="status" aria-live="polite" aria-atomic="true">
          <p className="ns-stmt s36" id="shelf-life-verdict">{result.title}</p>
          <p className="ns-shelf-figure"><span className="ns-num n104">{result.value}</span><span className="ns-shelf-unit">{result.unit}</span></p>
        </div>
        <div className="ns-split ns-shelf-bar" aria-hidden="true">
          {result.bar.protectedPct > 0 && <i className="b-protected" style={{ width: `${result.bar.protectedPct}%` }} />}
          {result.bar.exposedPct > 0 && <i className="b-exposed" style={{ width: `${result.bar.exposedPct}%` }} />}
          {result.bar.marginPct > 0 && <i className="b-margin" style={{ width: `${result.bar.marginPct}%` }} />}
        </div>
        <div className="ns-legend" aria-hidden="true">
          <span><i className="b-protected" />Secret until Q-Day</span>
          {result.bar.exposedPct > 0 && <span><i className="b-exposed" />Still secret after Q-Day</span>}
          {result.bar.marginPct > 0 && <span><i className="b-margin" />Margin</span>}
        </div>
        <figcaption className="ns-shelf-basis">
          <p className="ns-shelf-sum">Secret for {secretBasis} plus {years(result.switchYears)} to switch makes {years(result.need)}. <span style={{ whiteSpace: "nowrap" }}>Q-Day</span> is {years(result.qDay)} away.</p>
          <p className="ns-src">Based on Mosca’s inequality: if data must stay secret longer than the time left before Q-Day minus the time needed to switch, it is exposed now.</p>
        </figcaption>
      </figure>
    </div>

    <div className="ns-shelf-actions">
      <h3 className="ns-stmt s28" id="shelf-life-actions-title">{profile.actionsTitle}</h3>
      <Bullets items={profile.actions} />
    </div>
  </Sec>;
}

export function ShelfLifePage() {
  const [audience, setAudience] = useState("you");
  const forOrganizations = audience !== "you";
  return <div className="ns ns-shelf-life">
    <div className="ns-shell">
      <section className="ns-hero" aria-labelledby="shelf-life-title">
        <div>
          <p className="ns-eyebrow">Post-quantum, explained</p>
          <h1 className="ns-h1" id="shelf-life-title">Is your data already exposed?</h1>
          <p className="ns-src ns-byline"><Link href="/leadership">Dr. Oluwabiyi Adeyemo</Link>, Director of Strategic Initiatives</p>
          <p className="ns-lede">Answer three questions to see whether the data you hold must stay secret longer than you have left to protect it.</p>
          <div className="ns-actions"><Btn href="#shelf-life-test">Take the test</Btn></div>
        </div>
        <figure className="ns-panel p-ice ns-shelf-film" id="shelf-life-film">
          <video controls preload="none" playsInline poster={POSTER} width="1080" height="1350" aria-label="Film: the Shelf-Life Test explained in 75 seconds">
            <source src={FILM} type="video/mp4" />
            <track kind="captions" src={CAPTIONS} srcLang="en" label="English" />
          </video>
        </figure>
      </section>
    </div>

    <ShelfLifeTest audience={audience} setAudience={setAudience} />

    <Sec tone="ice" labelledBy="shelf-life-why-title">
      <h2 className="ns-eyebrow" id="shelf-life-why-title">Why this matters</h2>
      <ul className="ns-shelf-why">
        {reasons.map((reason) => <li key={reason.source[1]}>
          <p className="ns-stmt s28">{reason.text}</p>
          <More href={reason.source[1]}>{reason.source[0]}</More>
        </li>)}
      </ul>
    </Sec>

    <Band
      tone="navy"
      top
      title={forOrganizations ? "Plan the switch before Q-Day." : "Keep up as the locks change."}
      line={forOrganizations ? "Request a briefing for your leadership team on where your exposure sits." : "The SozoRock Briefing brings research, data and events to your inbox."}
      action={<div className="ns-actions">{forOrganizations ? <Btn href="/partner" tone="light">Request a readiness briefing</Btn> : <Btn href="#briefing" tone="light">Get the Briefing</Btn>}<More href="#shelf-life-film">Watch the 75 second explainer</More></div>}
    />

    <Sec className="pt0" labelledBy="shelf-life-sources-title">
      <h2 className="ns-eyebrow" id="shelf-life-sources-title">Sources</h2>
      <ul className="ns-shelf-sources">
        {sources.map(([title, publisher, href]) => <li key={href}><Go href={href}>{keepWhole(title)}<span aria-hidden="true">&nbsp;↗</span></Go><span className="ns-src">{publisher}</span></li>)}
      </ul>
    </Sec>
  </div>;
}
