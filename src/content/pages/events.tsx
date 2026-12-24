import {asset, to} from '@/lib/site';
import {ContactForm} from '@/components/ContactForm';

export default function Events() {
  return (<>
    <section className="hero flat navy">
      <div className="say">
        <nav className="crumbs" aria-label="Breadcrumb"><ol><li><a href={to('home')}>Home</a></li><li aria-current="page">Events</li></ol></nav>
        <h1>Help make the decisions you live with.</h1>
        <p>Take a seat with the people who decide, or host the conversation where you live.</p>
        <p className="act cta"><a className="btn" href="#events-register">Register interest</a></p>
      </div>
      <div className="side">
        <img loading="lazy" src={asset('img/p-crowd.webp')} srcSet={asset('img/p-crowd-m.webp 800w, img/p-crowd.webp 1200w')} sizes="(max-width: 819px) 60vw, 1200px" alt="A full room of people listen. One raises a hand" width="1200" height="900" />
      </div>
    </section>
    <section className="band" id="upcoming">
      <h2>Coming next.</h2>
      <p className="lead">Dates are on the way. Leave your email and hear first.</p>
      <ul className="kinds">
        <li id="fireside"><img src={asset('img/p-chairs.webp')} srcSet={asset('img/p-chairs-m.webp 800w, img/p-chairs.webp 1200w')} sizes="(max-width: 819px) 60vw, 1200px" alt="Two armchairs and a small table under warm lights" width="1200" height="900" loading="lazy" /><div>
            <h3>Firesides</h3>
            <p>Leaders and residents weigh the choices, face to face. New York received $212 million from a federal rural health program for 2026, and $208 million for 2027, federal figures show. The people who live there should shape how it is spent.</p>
            <p className="soon">Next: Rural health transformation, and AI in health and public services.</p>
            <a className="btn" href="#events-register" data-topic="Firesides">Register interest</a>
          </div></li>
        <li id="roundtable"><img src={asset('img/p-women.webp')} srcSet={asset('img/p-women-m.webp 800w, img/p-women.webp 1200w')} sizes="(max-width: 819px) 60vw, 1200px" alt="Four people compare notes over laptops" width="1200" height="900" loading="lazy" /><div>
            <h3>Working Roundtables</h3>
            <p>The people doing the work test what those choices mean in practice. New York is still short of nurses, the University at Albany found in May 2026. The people who do the work can say what would keep them in it.</p>
            <p className="soon">Next: Rural health workforce and care delivery.</p>
            <a className="btn" href="#events-register" data-topic="Working Roundtables">Register interest</a>
          </div></li>
        <li id="who-decides"><img src={asset('img/p-hand.webp')} srcSet={asset('img/p-hand-m.webp 800w, img/p-hand.webp 1200w')} sizes="(max-width: 819px) 60vw, 1200px" alt="A hand goes up in a full room" width="1200" height="900" loading="lazy" /><div>
            <h3>Who Decides? Forum</h3>
            <p>{"AI & Society’s public forum. People affected by AI say what should happen next. Only 26 of every 100 employees hear a clear plan for AI from their employer."}</p>
            <p className="soon">Next: AI, learning and work.</p>
            <a className="btn" href="#events-register" data-topic="Who Decides? Forum">Register interest</a>
          </div></li>
        <li id="next-access-day"><img src={asset('img/p-abuela.webp')} srcSet={asset('img/p-abuela-m.webp 800w, img/p-abuela.webp 1200w')} sizes="(max-width: 819px) 60vw, 1200px" alt="An older woman outdoors in autumn" width="1200" height="900" loading="lazy" /><div>
            <h3>Health Access Day</h3>
            <p>Health education, interpretation and screenings by licensed providers. Doctors, rides, cost, internet and language each keep people from care. 51 of 62 counties have fewer doctors for their people than the state does.</p>
            <p className="soon">Next: Capital Region, first quarter of 2027 (tentative), then every other region by the end of the year.</p>
            <a className="btn" href={to('health-access-day')}>Request a Health Access Day</a>
          </div></li>
      </ul>
      <a className="road" id="roadshow" href="#events-register" data-topic="Who Decides? on the road"><b>Who Decides? on the road</b><span>We bring the AI conversation to colleges, workplaces and public spaces.</span><span className="btn">Request a visit</span></a>
    </section>
    <section className="band navy" id="past-events">
      <h2>Past events, and what they led to.</h2>
      <ol className="past-list">
        <li><time dateTime="2025-09-22">September 22, 2025</time><div>
            <small>Working Roundtable</small>
            <h3>Western New York planning roundtable</h3>
            <p>Two county public health jurisdictions and two universities took part. What they said shaped the Rural Equity Blueprint.</p>
            <p className="act"><a className="btn" href={to('rural-equity')}>Read the findings</a></p>
          </div><img src={asset('img/a-rebs.webp')} srcSet={asset('img/a-rebs-m.webp 800w, img/a-rebs.webp 1440w')} sizes="(max-width: 819px) 60vw, 1200px" alt="Four large rings, linked together" width="1440" height="1080" loading="lazy" /></li>
      </ol>
    </section>
    <section className="band ice" id="events-register">
      <div className="join">
        <div>
          <h2>Be in the room.</h2>
          <ol className="steps down">
            <li><b>Choose</b><p>Pick the conversations you care about.</p></li>
            <li><b>Hear first</b><p>We email you when a place and date are set.</p></li>
            <li><b>Take part</b><p>Come, speak and listen. No technical background needed.</p></li>
          </ol>
          <div id="events-host" className="aside">
            <h3>Host one where you live.</h3>
            <p>Bring a venue, a question or a community. We bring the format, then publish what we hear in a Local Outcomes Brief.</p>
          </div>
        </div>
        <ContactForm
          id="seat"
          title="Register your interest."
          button="Register interest"
          who={["Individual or family","Community organization","Licensed provider or health organization","County, state, or public agency","University or researcher","Foundation or funder","Corporate organization","Other"]}
          fields={[["want","I want to",["Join one","Host one","Both"]],["topic","Interested in",["Everything","Firesides","Working Roundtables","Who Decides? Forum","Who Decides? on the road","Health Access Day"]],["place","City, county or ZIP Code","line"]]}
        />
      </div>
    </section>
  </>);
}
