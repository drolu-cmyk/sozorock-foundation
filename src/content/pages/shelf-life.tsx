import {asset, to} from '@/lib/site';
import {Film} from '@/components/Film';

export default function ShelfLife() {
  return (<>
    <section className="split navy tall">
      <div className="say">
        <nav className="crumbs" aria-label="Breadcrumb">
          <ol>
            <li><a href={to('home')}>Home</a></li>
            <li><a href={to('research')}>{"Insights & Research"}</a></li>
            <li aria-current="page">The Shelf-Life Test</li>
          </ol>
        </nav>
        <h1>Is your data already exposed?</h1>
        <p>Thieves can copy locked data today and open it when a quantum computer can break the lock. Three answers show where you stand.</p>
        <p className="why"><b>Why it matters</b>A health record has to stay private for a lifetime. Today’s locks may not last that long.</p>
        <p className="act cta"><a className="btn" href="#test">Take the test</a></p>
      </div>
      <figure>
        <img loading="lazy" src={asset('img/a-lock.webp')} srcSet={asset('img/a-lock-m.webp 800w, img/a-lock.webp 1600w')} sizes="(max-width: 819px) 60vw, 1200px" alt="A glass padlock with a document inside it" width="1600" height="1000" />
      </figure>
    </section>
    <section className="band blue" id="test">
      <h2>Answer three questions.</h2>
      <div className="two">
        <div className="sliders">
          <label htmlFor="q-secret">{"How long must it stay secret? "}<output id="o-secret" /></label>
          <input id="q-secret" type="range" min="1" max="50" defaultValue="50" />
          <label htmlFor="q-switch">{"How long to switch to new encryption? "}<output id="o-switch" /></label>
          <input id="q-switch" type="range" min="0" max="15" defaultValue="3" />
          <label htmlFor="q-day">{"When could a quantum computer break today’s locks? "}<output id="o-day" /></label>
          <input id="q-day" type="range" min="3" max="25" defaultValue="8" />
          <p className="fine">Your answers never leave your browser. Based on Mosca’s inequality. The earliest public estimate is 2029; most experts expect the 2030s.</p>
        </div>
        <div className="result" role="status">
          <strong id="r-big" />
          <p id="r-say" />
          <div className="life" aria-hidden="true"><i id="r-safe" /><b id="r-open" /></div>
        </div>
      </div>
    </section>
    <section className="band ">
      <h2>Three things to do today.</h2>
      <ol className="moves">
        <li><b>Ignore</b><p>any text, email or call about a “quantum upgrade.” Open your bank or provider app yourself.</p></li>
        <li><b>Turn on</b><p>automatic updates. The new locks arrive that way.</p></li>
        <li><b>Ask</b><p>your bank, insurer and health portal when they will support post-quantum encryption.</p></li>
      </ol>
    </section>
    <section className="band ice">
      <div className="two film-side">
        <div>
          <h2>Why act before the lock breaks?</h2>
          <ul className="why-now">
            <li><h3>Washington has raised the alarm.</h3><p>On December 2, 2026, the NSA, CISA and the White House cyber office said AI companies had found weaknesses that affect some encryption in use today. They saw no immediate and widespread threat.</p><p className="fine"><a rel="noopener noreferrer" href="https://www.secureworld.io/industry-news/post-quantum-cryptography-nsa-ai-warning">SecureWorld, December 3, 2026</a></p></li>
            <li><h3>Stolen data can wait.</h3><p>Attackers copy locked files now and keep them until a computer can open them.</p><p className="fine"><a rel="noopener noreferrer" href="https://www.paloaltonetworks.com/cyberpedia/what-is-q-day">Palo Alto Networks</a></p></li>
          </ul>
        </div>
        <Film id="shelf-life" title="The Shelf-Life Test, explained by Dr. Oluwabiyi Adeyemo" length="1 min 15 sec" tall captions />
      </div>
      <p className="fine">Also used: <a rel="noopener noreferrer" href="https://www.whitehouse.gov/wp-content/uploads/2026/06/M-26-15-Execution-of-the-Migration-to-Post-Quantum-Cryptography.pdf">Office of Management and Budget, M-26-15, June 24, 2026</a>; <a rel="noopener noreferrer" href="https://files.gao.gov/reports/GAO-27-108740/index.html">U.S. Government Accountability Office, GAO-27-108740, October 6, 2026</a>; <a rel="noopener noreferrer" href="https://www.itpro.com/uk/security/google-just-revised-its-q-day-timeline-quantum-computers-could-break-existing-encryption-techniques-within-three-years-and-enterprises-are-nowhere-near-ready">ITPro, March 27, 2026</a>.</p>
    </section>
    <section className="band more">
      <h2>Read next.</h2>
      <ul className="tiles two-up">
        <li className="h"><a className="tile navy" href={to('security-review-1')}><img src={asset('img/a-ssr1.webp')} srcSet={asset('img/a-ssr1-m.webp 800w, img/a-ssr1.webp 1800w')} sizes="(max-width: 819px) 60vw, 1200px" alt="Red dominoes falling fast toward blue ones. A gap protects the last few" width="1440" height="900" loading="lazy" /><span className="tt"><small>SozoRock Security Review, No. 1, December 11, 2026. By Dr. Oluwabiyi Adeyemo</small><b>Attackers now move in hours. Most institutions still plan in weeks.</b><span>After one Microsoft fix, attacks on more than 1,000 organizations began in under a day. Read it for four questions to settle with your team.</span></span></a></li>
        <li className="h"><a className="tile mist" href={to('health-systems-assurance')}><img src={asset('img/a-hsa.webp')} srcSet={asset('img/a-hsa-m.webp 800w, img/a-hsa.webp 1440w')} sizes="(max-width: 819px) 60vw, 1200px" alt="An arch of nineteen blocks. Six are solid blue, thirteen are clear glass" width="1440" height="1080" loading="lazy" /><span className="tt"><small>Health Systems Assurance Series, Volume 1, 2026. By Dr. Oluwabiyi Adeyemo</small><b>When should we trust digital health?</b><span>Only 6 of 19 AI governance frameworks rest on primary studies. Read it for what to ask before patients depend on a new tool.</span></span></a></li>
      </ul>
    </section>
  </>);
}
