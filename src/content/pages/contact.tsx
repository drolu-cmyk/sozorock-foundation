import {asset, to} from '@/lib/site';
import {ContactForm} from '@/components/ContactForm';
import {Social} from '@/components/Social';

export default function Contact() {
  return (<>
    <section className="band ice first">
      <div className="join">
        <div>
          <nav className="crumbs" aria-label="Breadcrumb">
            <ol>
              <li><a href={to('home')}>Home</a></li>
              <li><a href={to('about')}>About us</a></li>
              <li aria-current="page">Contact</li>
            </ol>
          </nav>
          <h1>Tell us what you need.</h1>
          <p className="lead">Whether you are looking for care, planning for a county or writing a story, we read every message.</p>
          <dl className="rows ">
            <div><dt>Write to us</dt><dd>Use the form on this page. It reaches our team directly.</dd></div>
            <div>
              <dt>Our address</dt>
              <dd><address>The SozoRock Foundation, Inc.<br />69 State Street, Suite 1300<br />Albany, NY 12207</address></dd>
            </div>
            <div>
              <dt>Looking for care</dt>
              <dd><a href={to('primary-care')}>Primary Care Access Program</a></dd>
            </div>
            <div><dt>Building something</dt><dd><a href={to('get-involved')}>Get involved</a></dd></div>
            <div>
              <dt>Follow the work</dt>
              <dd><span className="follow"><Social /></span></dd>
            </div>
          </dl>
          <img src={asset('img/p-chairs.webp')} srcSet={asset('img/p-chairs-m.webp 800w, img/p-chairs.webp 1200w')} sizes="(max-width: 819px) 60vw, 1200px" alt="Two armchairs and a small table under warm lights" width="1200" height="900" loading="lazy" />
        </div>
        <ContactForm
          id="hello"
          title="Send a message."
          button="Send message"
          who={["Individual or family","Community organization","Licensed provider or health organization","County, state, or public agency","University or researcher","Foundation or funder","Corporate organization","Other"]}
          fields={[["about","It is about",["Health access","Workforce Capacity","AI & Society","SozoRock AI Lab","Research","Security readiness session","Media","Something else"]],["message","Message","text"]]}
        />
      </div>
    </section>
  </>);
}
