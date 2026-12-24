import {Fragment} from 'react';
import {to} from '@/lib/site';

// One form for the whole site. behaviors/forms.js checks it and sends it.
type Field = [name: string, label: string, kind: string[] | string];
type Props = {id: string; title: string; intro?: string; button: string; who?: string[]; fields?: (string | string[])[][]};

export function ContactForm({id, title, intro, button, who, fields = []}: Props) {
  const choice = (name: string, options: string[]) => <select id={`${id}-${name}`} name={name}>{options.map(o => <option key={o}>{o}</option>)}</select>;
  return (
    <form id={id} noValidate data-form="">
      <h2>{title}</h2>
      {intro && <p>{intro}</p>}
      <label htmlFor={`${id}-name`}>Full name</label><input id={`${id}-name`} name="name" autoComplete="name" maxLength={100} required />
      <label htmlFor={`${id}-email`}>Email address</label><input id={`${id}-email`} name="email" type="email" autoComplete="email" maxLength={254} required />
      {who && <><label htmlFor={`${id}-who`}>You are</label>{choice('who', who)}</>}
      {(fields as Field[]).map(([name, label, kind]) => (
        <Fragment key={name}>
          <label htmlFor={`${id}-${name}`}>{label}</label>
          {Array.isArray(kind) ? choice(name, kind) : kind === 'line' ? <input id={`${id}-${name}`} name={name} maxLength={120} /> : <textarea id={`${id}-${name}`} name={name} rows={3} maxLength={1000} required={label === 'Message' || name === 'question'} />}
        </Fragment>
      ))}
      <p className="trap" aria-hidden="true"><label htmlFor={`${id}-website`}>Leave this empty</label><input id={`${id}-website`} name="website" tabIndex={-1} autoComplete="off" /></p>
      <button className="btn">{button}</button>
      <p className="said" role="status">By sending this, you agree that we may use these details to reply. Please leave out private health or financial details. <a href={to('privacy')}>Privacy Policy</a></p>
    </form>
  );
}
