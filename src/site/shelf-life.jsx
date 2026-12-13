import { Film } from "./Film";
import { useState } from "react";
import { ActionBand, Source } from "../design/Components";
import { Opening, Spread } from "./press";
import { AUDIENCES, LIMITS, shelfLife, years } from "./shelfLifeModel";

function Range({ field, label, value, help, update }) {
  const id = "shelf-life-" + field;
  return <div className="slider">
    <div className="measure"><label htmlFor={id}>{label}</label><strong>{years(value)}</strong></div>
    <input id={id} type="range" min={LIMITS[field].min} max={LIMITS[field].max} step={1} value={value}
      aria-valuetext={years(value)} aria-describedby={id + "-help"} onChange={e => update(Number(e.target.value))} />
    <p className="small" id={id + "-help"}>{help}</p>
  </div>;
}

function Periods({ result }) {
  const max = Math.max(result.need, result.qDay);
  return <div className="stack">
    {[["Time needed", result.need], ["Time available", result.qDay]].map(([label, n]) =>
      <div key={label} className="period">
        <div className="measure"><span>{label}</span><strong>{years(n)}</strong></div>
        <svg width="100%" height="20" role="img" aria-label={label + ", " + years(n)}>
          <rect width={100 * n / max + "%"} height="20" fill="currentColor" />
        </svg>
      </div>)}
  </div>;
}

function Scenario({ profile }) {
  const [secret, setSecret] = useState(profile.secret);
  const [switchYears, setSwitchYears] = useState(profile.switchYears);
  const [qDay, setQDay] = useState(LIMITS.qDay.initial);
  const result = shelfLife({ secret, switchYears, qDay });
  return <>
    <div className="grid comparison">
      <div className="stack">
        <p className="label">{profile.example}</p>
        <Range field="secret" label="How long must the data stay private?" value={secret} update={setSecret} help={profile.secretHelp} />
        <Range field="switchYears" label="How long could a change take?" value={switchYears} update={setSwitchYears} help={profile.switchHelp} />
        <Range field="qDay" label="How much time might be available?" value={qDay} update={setQDay}
          help="Choose a possible time until a quantum computer could break the encryption. The date is unknown." />
      </div>
      <div className="stack" id="shelf-life-result">
        <h3 className="h2" aria-live="polite" aria-atomic="true">{result.title}{result.value > 0 && " · " + years(result.value)}</h3>
        <Periods result={result} />
        <p>{years(secret)} of privacy plus {years(switchYears)} to change encryption requires {years(result.need)} in this example.</p>
        <p className="small">The SozoRock Foundation, December 2026. Calculated from your settings. This comparison cannot tell you whether anyone has obtained your data.</p>
      </div>
    </div>
    <div className="stack advice"><h3>{profile.actionsTitle}</h3>{profile.actions.map(text => <p key={text}>{text}</p>)}</div>
  </>;
}

export function ShelfLifePage() {
  const [audience, choose] = useState("you");
  return <>
    <Opening label="The Shelf Life Test" title="How long must your data stay private?"
      intro="Compare how long information matters with the time it could take to change encryption." action={["Try the test", "#shelf-life-test"]}>
      <div className="stack">
        <Periods result={shelfLife({ ...AUDIENCES.you, qDay: LIMITS.qDay.initial })} />
        <Source>The SozoRock Foundation, December 2026. Illustrative health record scenario.</Source>
      </div>
    </Opening>
    <section id="shelf-life-test" className="section wrap stack">
      <h2>Whose information are you protecting?</h2>
      <p>Your answers never leave your browser. The starting values are examples.</p>
      <div role="group" className="audience" aria-label="Choose an example">
        {Object.entries(AUDIENCES).map(([key, item]) => <button key={key} type="button" aria-pressed={audience === key}
          onClick={() => choose(key)}>{item.label}</button>)}
      </div>
      <Scenario key={audience} profile={AUDIENCES[audience]} />
    </section>
    <Spread id="shelf-life-why-title" label="Post quantum readiness" title="A record can outlast its protection"
      tone="pale" intro={<><p>Encrypted information collected today could still be sensitive when future technology can read it. Replacing encryption also takes time.</p>
      <Source href="https://www.nist.gov/cybersecurity/what-post-quantum-cryptography">National Institute of Standards and Technology, accessed December 12, 2026</Source></>}>
      <Film name="shelf-life" />
      <h3>How the comparison works</h3>
      <p>Based on Mosca’s inequality, a shortfall occurs when privacy time plus the time to change encryption exceeds the time available. Equal totals leave no margin.</p>
      <Source href="https://docbox.etsi.org/Workshop/2024/05_QuantumSafeCryptoConference/EXECUTIVE_TRACK/IQC_MOSCA.pdf">Michele Mosca, ETSI Quantum Safe Cryptography Conference, 2024</Source>
      <p>The Foundation treats a positive margin of three years or less as close. This is an example for planning. It cannot predict when quantum computers will be ready.</p>
      <Source>The SozoRock Foundation, December 2026. Dr. Oluwabiyi Adeyemo, Director of Strategic Initiatives.</Source>
    </Spread>
    <ActionBand title="Follow our research on digital trust" action={["Get the Briefing", "#briefing"]}>Get new research and invitations by email.</ActionBand>
  </>;
}
