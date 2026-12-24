import {asset, to} from '@/lib/site';
import {Film} from '@/components/Film';

export default function About() {
  return (<>
    <section className="hero flat ice">
      <div className="say">
        <nav className="crumbs" aria-label="Breadcrumb"><ol><li><a href={to('home')}>Home</a></li><li aria-current="page">About us</li></ol></nav>
        <h1>Where you live should not decide how well you live.</h1>
        <p>Too often, it does. The SozoRock Foundation is a New York public charity with programs people can use and research leaders can act on.</p>
      </div>
      <div className="side">
        <img loading="lazy" src={asset('img/h-about.webp')} srcSet={asset('img/h-about-m.webp 800w, img/h-about.webp 1500w')} sizes="(max-width: 819px) 100vw, 46vw" alt="Neighbors of different ages and backgrounds talk at a community event" width="1500" height="1500" />
      </div>
    </section>
    <section className="band mission" id="mission">
      <h2>Our mission</h2>
      <p>To advance health equity, build workforce capacity and give people a say in AI, starting with rural and underserved communities in New York State.</p>
    </section>
    <section className="trail pairs">
      <a href={to('health-access')}><img src={asset('img/p-consult.webp')} srcSet={asset('img/p-consult-m.webp 800w, img/p-consult.webp 1200w')} sizes="(max-width: 819px) 60vw, 1200px" alt="A doctor and a patient go over a chart" width="1200" height="900" loading="lazy" /><div>
          <h2>A clinic can be ten minutes away and still be out of reach.</h2>
          <p>It may cost too much, or no one may speak your language. SozoRock<sup className="r">®</sup>{" Health brings care to libraries, community centers and homes."}</p>
          <span className="btn">See SozoRock<sup className="r">®</sup>{" Health"}</span>
        </div></a>
      <a href={to('workforce')}><img src={asset('img/p-pair.webp')} srcSet={asset('img/p-pair-m.webp 800w, img/p-pair.webp 1200w')} sizes="(max-width: 819px) 60vw, 1200px" alt="A young man helps older learners at their laptops" width="1200" height="900" loading="lazy" /><div>
          <h2>A job can be open and still be closed to you.</h2>
          <p>It may ask for experience no one offered. Workforce Capacity turns real projects into job-ready skills.</p>
          <span className="btn">See Workforce Capacity</span>
        </div></a>
      <a href={to('ai-society')}><img src={asset('img/p-signing.webp')} srcSet={asset('img/p-signing-m.webp 800w, img/p-signing.webp 1200w')} sizes="(max-width: 819px) 60vw, 1200px" alt="Two people talk with their hands at a table" width="1200" height="900" loading="lazy" /><div>
          <h2>A computer can help decide, and no one asks you.</h2>
          <p>{"It may sort who gets an interview. AI & Society puts the people affected in the room with those who decide."}</p>
          <span className="btn">{"See AI & Society"}</span>
        </div></a>
    </section>
    <section className="band navy" id="doors-film">
      <div className="two film-side">
        <div><h2>So we open doors to care, to skills and to a say in AI.</h2></div>
        <Film id="doors" title="We open doors: The SozoRock Foundation" length="23 sec" />
      </div>
    </section>
    <section className="band" id="record">
      <h2>How a local problem becomes a program.</h2>
      <p className="lead">One example, from the first meeting to a room you can ask for.</p>
      <ol className="four">
        <li><img src={asset('img/p-round.webp')} srcSet={asset('img/p-round-m.webp 800w, img/p-round.webp 1200w')} sizes="(max-width: 819px) 60vw, 1200px" alt="People talk around a long table" width="1200" height="900" loading="lazy" /><b>Listen</b><p>In September 2025, two county health departments and two universities in Western New York told us why care nearby was still out of reach.</p><a className="txt" href={to('events', 'past-events')}>See the event</a></li>
        <li><img loading="lazy" src={asset('img/a-rebs.webp')} srcSet={asset('img/a-rebs-m.webp 800w, img/a-rebs.webp 1440w')} sizes="(max-width: 819px) 60vw, 1200px" alt="Four large rings, linked together" width="1440" height="1080" /><b>Study</b><p>We checked what they said against the evidence and wrote the Rural Equity Blueprint.</p><a className="txt" href={to('rural-equity')}>Read the report</a></li>
        <li><img loading="lazy" src={asset('img/c2.webp')} alt="A private room inside the library, with a provider on a SozoRock secure tablet" width="1200" height="900" /><b>Build</b><p>The plan called for care in places people trust. That became the Health Equity Hubs.</p><a className="txt" href={to('health-access', 'hubs')}>See the hubs</a></li>
        <li><img loading="lazy" src={asset('img/a-hsa.webp')} srcSet={asset('img/a-hsa-m.webp 800w, img/a-hsa.webp 1440w')} sizes="(max-width: 819px) 60vw, 1200px" alt="An arch of blocks, some solid and some clear glass" width="1440" height="1080" /><b>Publish</b><p>We share what we learn, and its limits, free for the next county to use.</p><a className="txt" href={to('research')}>Read our research</a></li>
      </ol>
    </section>
    <section className="band ice" id="standards">
      <div className="two even">
        <div>
          <h2>Our standards.</h2>
          <p className="lead">You should be able to check our work and tell us when we are wrong.</p>
        </div>
        <div className="folds">
          <details open><summary>Independence</summary><p>The Foundation and named authors are responsible for conclusions. Funding never buys one.</p></details>
          <details><summary>Evidence</summary><p>We say what is a model, an estimate, a report or a measured result, and link to sources and limits.</p></details>
          <details><summary>Corrections</summary><p>{"Tell us through "}<a href={to('contact')}>our contact form</a>. We say what changed and keep the record.</p></details>
          <details><summary>Funding</summary><p>We disclose relevant funding and in-kind support with the work.</p></details>
          <details><summary>Authorship and AI</summary><p>AI may assist research, design and coding. People stay responsible for what we publish.</p></details>
          <details><summary>Rights and access</summary><p>Check each publication’s notice, or ask us for permissions and accessible formats.</p></details>
        </div>
      </div>
      <p className="fine">In effect since September 22, 2026. The SozoRock Foundation, Inc. is a New York 501(c)(3) public charity, EIN 39-4736725.</p>
    </section>
    <section className="band last blue">
      <div className="end">
        <h2>Every program has a name behind it.</h2>
        <p className="act cta"><a className="btn" href={to('leadership')}>Meet our leadership</a></p>
      </div>
    </section>
  </>);
}
