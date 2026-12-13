import { useEffect, useState } from "react";
import { BriefingForm } from "../BriefingForm";

// Block native submission before hydration and intercept the example before
// it can reach the normal newsletter handler. Nothing leaves this page.
export function FormExample({ children, contact = false }) {
  const [ready, setReady] = useState(false);
  const [result, setResult] = useState(null);
  useEffect(() => setReady(true), []);
  return <div className="stack">
    <p className="small">Form preview. Use sample details. Nothing is sent or saved.</p>
    <fieldset disabled={!ready} onInput={() => setResult(null)} onSubmitCapture={(event) => {
      event.preventDefault();
      event.stopPropagation();
      setResult(contact ? Object.fromEntries(new FormData(event.target)) : {});
    }}>
      {children}
    </fieldset>
    <div role="status" className="stack">
      {result && (contact ? <>
        <h3>{result.interest}</h3>
        <p>{result.name} · {result.email}{result.organization && " · " + result.organization}</p>
        <p className="message">{result.message}</p>
      </> : <p>All required fields are complete. No subscription was created.</p>)}
    </div>
  </div>;
}

export function ContactFields() {
  return <>
    <label>Full name<input name="name" autoComplete="name" required maxLength={160} /></label>
    <label>Email address<input name="email" type="email" autoComplete="email" required maxLength={254} /></label>
    <label>Organization<input name="organization" autoComplete="organization" maxLength={180} /></label>
    <label>What you want to do
      <select name="interest" required defaultValue="">
        <option value="" disabled>Choose a topic</option>
        {["Find help with care", "Host a cohort", "Share a project", "Sponsor the work", "Ask about research", "Join a forum", "Ask another question"].map(item =>
          <option key={item}>{item}</option>)}
      </select>
    </label>
    <label className="full">Message<textarea name="message" required rows={4} maxLength={1200} /></label>
  </>;
}

export function Newsletter({ idPrefix }) {
  return <div className="fields"><BriefingForm idPrefix={idPrefix} /></div>;
}

export function FormGallery() {
  return <section className="section wrap forms" id="forms">
    <div className="grid">
      <div className="stack">
        <p className="label">Contact</p><h2>How can we help?</h2>
        <p>Review your message before you open your email app.</p>
        <p className="small">Leave out private health information.</p>
      </div>
      <FormExample contact>
        <div className="fields">
          <form method="post">
            <ContactFields />
            <div className="full"><button type="submit" className="action">Review message</button></div>
          </form>
        </div>
      </FormExample>
    </div>
    <div className="grid" id="briefing">
      <div className="stack">
        <p className="label">The SozoRock Briefing</p><h2>Get new research and event invitations</h2>
        <p>Receive the Foundation’s latest findings and invitations to public discussions by email.</p>
      </div>
      <FormExample><Newsletter idPrefix="design-briefing" /></FormExample>
    </div>
  </section>;
}
