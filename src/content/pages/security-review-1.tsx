import {asset, to} from '@/lib/site';
import {Film} from '@/components/Film';

export default function SecurityReview1() {
  return (<>
    <section className="split navy tall">
      <div className="say">
        <nav className="crumbs" aria-label="Breadcrumb">
          <ol>
            <li><a href={to('home')}>Home</a></li>
            <li><a href={to('research')}>{"Insights & Research"}</a></li>
            <li aria-current="page">Security Review No. 1</li>
          </ol>
        </nav>
        <img loading="lazy" className="ssr plain" src={asset('img/ssr-white.svg')} alt="SozoRock Security Review" width="260" height="86" />
        <h1>Attackers now move in hours. Most institutions still plan in weeks.</h1>
        <p>Under one day passed between Microsoft’s fix and likely AI-automated attacks on more than 1,000 organizations.</p>
        <p className="act cta"><a className="btn" href={to('security-review-1-full')}>Read the full review</a></p>
        <p className="newer">{"There is a newer edition: "}<a href={to('security-review-2')}>Why stopping an AI-driven cyberattack is no longer enough</a></p>
        <p className="by">No. 1, December 11, 2026. By Dr. Oluwabiyi Adeyemo. Attack timing: Kaspersky, December 2026.</p>
      </div>
      <figure>
        <img loading="lazy" src={asset('img/a-ssr1.webp')} srcSet={asset('img/a-ssr1-m.webp 800w, img/a-ssr1.webp 1800w')} sizes="(max-width: 819px) 60vw, 1200px" alt="Red dominoes falling fast toward blue ones. A gap protects the last few" width="1600" height="1000" />
      </figure>
    </section>
    <section className="band ice" id="sr1-film">
      <div className="two film-side">
        <div>
          <h2>Three ways in, shown in 50 seconds.</h2>
          <p className="lead">See how each one opened, and what shuts it.</p>
        </div>
        <Film id="ssr1" title="SozoRock Security Review No. 1" length="50 sec" />
      </div>
    </section>
    <section className="take">
      <div>
        <h2>Key takeaways</h2>
        <p className="why"><b>Why it matters</b>A public service can be hit before the next planning meeting. The first hours decide how much of it survives.</p>
      </div>
      <ul>
        <li><b>A fix now starts a race.</b>{" Attackers can study it and strike the same day."}</li>
        <li><b>Installed is not the same as safe.</b>{" Patch, restart, then check that it took."}</li>
        <li><b>A routine request can be a false one.</b>{" Call back before any bank detail changes."}</li>
        <li><b>Speed needs an owner.</b>{" Fully fixing a known, exploited flaw takes a median of 43 days. Name one person for each system."}</li>
      </ul>
    </section>
    <section className="band ">
      <h2>Three ways in. One root cause: an assumption.</h2>
      <ol className="flips three">
        <li><h3>“The patch is installed, so it is safe.”</h3><p>Code. NemesIIS, December 2026.</p><p className="do">Treat every critical patch day as day zero.</p></li>
        <li><h3>“The request looks routine, so it is real.”</h3><p>Process. Unemployment systems in at least 17 states.</p><p className="do">Name one person for each system and each emergency decision.</p></li>
        <li><h3>“The threat is gone.”</h3><p>People. Nevada, 2025. The intruder stayed about 100 days.</p><p className="do">Write every lesson into the next plan, then rehearse it.</p></li>
      </ol>
      <p className="fine">Separate incidents. No public report links them. Kaspersky; Huntress; Associated Press; State of Nevada.</p>
    </section>
    <section className="band ice">
      <h2>Four questions for tonight.</h2>
      <ol className="ask">
        <li>Who makes the first decision in an emergency?</li>
        <li>Who steps in if that person cannot act?</li>
        <li>How will everyone else be informed?</li>
        <li>How many hours until we are safe after a critical fix ships?</li>
      </ol>
      <p className="act"><a className="btn" href={to('contact')}>Request a session</a></p>
    </section>
    <section className="band more">
      <h2>Read next.</h2>
      <ul className="tiles two-up">
        <li className="h"><a className="tile navy" href={to('security-review-2')}><img src={asset('img/a-ssr2.webp')} srcSet={asset('img/a-ssr2-m.webp 800w, img/a-ssr2.webp 1800w')} sizes="(max-width: 819px) 60vw, 1200px" alt="A county hall at night. Its doors are shut, and the entrance is roped off and empty" width="1440" height="900" loading="lazy" /><span className="tt"><small>SozoRock Security Review, No. 2, December 21, 2026. By Dr. Oluwabiyi Adeyemo</small><b>Why stopping an AI-driven cyberattack is no longer enough</b><span>The county contained the attack in a weekend. Getting services back took longer.</span></span></a></li>
        <li className="h"><a className="tile navy" href={to('shelf-life')}><img src={asset('img/a-lock.webp')} srcSet={asset('img/a-lock-m.webp 800w, img/a-lock.webp 1600w')} sizes="(max-width: 819px) 60vw, 1200px" alt="A glass padlock with a document inside it" width="1440" height="900" loading="lazy" /><span className="tt"><small>Free tool, Interactive tool</small><b>The Shelf-Life Test</b><span>Is your data already exposed? Three answers show where you stand.</span></span></a></li>
      </ul>
    </section>
  </>);
}
