import {asset, to} from '@/lib/site';

export default function PrimaryCare() {
  return (<>
    <section className="hero blue shot">
      <div className="say">
        <nav className="crumbs" aria-label="Breadcrumb">
          <ol>
            <li><a href={to('home')}>Home</a></li>
            <li><a href={to('work')}>Our work</a></li>
            <li><a href={to('health-access')}>SozoRock<sup className="r">®</sup>{" Health"}</a></li>
            <li aria-current="page">Primary Care Access Program</li>
          </ol>
        </nav>
        <h1>A doctor for the whole year.</h1>
        <p>Someone who knows your name, your history and your next step. For New Yorkers living with a chronic condition and financial need.</p>
        <p className="act cta"><a rel="noopener noreferrer" className="btn" href="https://health.sozorockfoundation.org/interest">Join the list</a></p>
      </div>
      <figure>
        <img loading="lazy" src={asset('img/h-primary.webp')} srcSet={asset('img/h-primary-m.webp 800w, img/h-primary.webp 1500w')} sizes="(max-width: 819px) 100vw, 55vw" alt="A doctor smiles as she talks with a patient" width="1500" height="1500" />
      </figure>
    </section>
    <section className="band ">
      <div className="hub">
        <img src={asset('img/p-doctor.webp')} srcSet={asset('img/p-doctor-m.webp 800w, img/p-doctor.webp 1200w')} sizes="(max-width: 819px) 60vw, 1200px" alt="A doctor and an older man talk on a sofa" width="1200" height="900" loading="lazy" />
        <div>
          <h2>What one year includes.</h2>
          <dl className="rows down">
            <div>
              <dt>A doctor of your own</dt>
              <dd>Primary care for 12 months, from a licensed provider in New York State.</dd>
            </div>
            <div><dt>Care between visits</dt><dd>Telehealth from home, all year.</dd></div>
            <div><dt>A way to get there</dt><dd>Help with transportation.</dd></div>
            <div><dt>Someone to explain it</dt><dd>Help using care, coverage and tools well.</dd></div>
          </dl>
        </div>
      </div>
    </section>
    <section className="spread navy">
      <div className="say">
        <h2>5.29 million New Yorkers live where there are too few doctors.</h2>
        <p>Those areas have about a third of the primary care doctors they need. When no one knows your history, a condition such as diabetes is easy to miss until it turns into an emergency.</p>
        <p>An emergency visit costs about $1,200. A primary care visit costs about $300.</p>
        <p className="by">HRSA, September 30, 2026. Costs: New York Health Foundation and Primary Care Development Corporation, 2026.</p>
      </div>
      <figure>
        <img src={asset('img/p-3d-doctor.webp')} srcSet={asset('img/p-3d-doctor-m.webp 800w, img/p-3d-doctor.webp 1200w')} sizes="(max-width: 819px) 60vw, 1200px" alt="A crowd of neighbors, and one doctor in front of them" width="1200" height="900" loading="lazy" />
      </figure>
    </section>
    <section className="band ice">
      <div className="two even">
        <div>
          <h2>Could this be you, or someone you love?</h2>
          <ul className="tick">
            <li>You live in any of New York’s 62 counties</li>
            <li>You are 64 or younger</li>
            <li>You have financial need</li>
            <li>You live with a chronic condition, such as diabetes or high blood pressure</li>
            <li>No one else in your household is in the program</li>
          </ul>
        </div>
        <div>
          <h2>From name to care.</h2>
          <ol className="steps down">
            <li><b>Join the list</b><p>Two minutes, online or by phone. No health details needed.</p></li>
            <li><b>Check it fits</b><p>We go through eligibility with you, one to one.</p></li>
            <li><b>Meet your doctor</b><p>Care begins once the full year is funded.</p></li>
          </ol>
          <p className="act"><a rel="noopener noreferrer" className="btn" href="https://health.sozorockfoundation.org/primary-care-access">Read the full details</a></p>
        </div>
      </div>
      <p className="fine">Joining the list does not enroll you or promise a place. Clinical care is delivered by Dr. Michael Purcell, Purcell Integrative Osteopathic Care (Clifton Park, New York State), and other licensed providers across New York State. The program is not health insurance.</p>
    </section>
  </>);
}
