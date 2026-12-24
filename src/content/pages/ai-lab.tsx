import {asset, to} from '@/lib/site';

export default function AiLab() {
  return (<>
    <section className="hero navy shot">
      <div className="say">
        <nav className="crumbs" aria-label="Breadcrumb">
          <ol>
            <li><a href={to('home')}>Home</a></li>
            <li><a href={to('work')}>Our work</a></li>
            <li aria-current="page">SozoRock AI Lab</li>
          </ol>
        </nav>
        <h1>On Tuesdays, AI is free.</h1>
        <p>Hand AI a chore, make a film or build an app. Bring a laptop; no experience needed.</p>
        <p className="act cta"><a rel="noopener noreferrer" className="btn" href="https://ai-lab.sozorockfoundation.org/individuals/#apply">Register</a></p>
        <p className="by">Every Tuesday, 6:30 to 8:00 pm. Beacon Bank community room, Albany, New York State.</p>
      </div>
      <figure>
        <img loading="lazy" src={asset('img/h-lab.webp')} srcSet={asset('img/h-lab-m.webp 800w, img/h-lab.webp 1500w')} sizes="(max-width: 819px) 100vw, 55vw" alt="Three older adults share a laptop" width="1500" height="1500" />
      </figure>
    </section>
    <section className="band" id="try">
      <div className="head">
        <h2>Watch AI do a real task.</h2>
        <p className="note-2">A demonstration. Nothing is sent.</p>
      </div>
      <div className="lab">
        <div className="tabs" role="tablist" aria-label="What you can build">
          <button type="button" role="tab" id="tab-agent" aria-controls="lab-stage" aria-selected="true" tabIndex={0} data-demo="agent"><b>Agent</b><span>Does the task, asks before it acts</span></button>
          <button type="button" role="tab" id="tab-voice" aria-controls="lab-stage" aria-selected="false" tabIndex={-1} data-demo="voice"><b>Voice</b><span>Speaks your neighbor’s language</span></button>
          <button type="button" role="tab" id="tab-video" aria-controls="lab-stage" aria-selected="false" tabIndex={-1} data-demo="video"><b>Video</b><span>From one line to a film</span></button>
          <button type="button" role="tab" id="tab-app" aria-controls="lab-stage" aria-selected="false" tabIndex={-1} data-demo="app"><b>App</b><span>Describe it, then use it</span></button>
          <button type="button" role="tab" id="tab-research" aria-controls="lab-stage" aria-selected="false" tabIndex={-1} data-demo="research"><b>Research</b><span>Every claim, checked</span></button>
          <button type="button" role="tab" id="tab-private" aria-controls="lab-stage" aria-selected="false" tabIndex={-1} data-demo="private"><b>Private AI</b><span>Runs on your own laptop</span></button>
        </div>
        <div className="stage" id="lab-stage" role="tabpanel" tabIndex={0} aria-labelledby="tab-agent" />
      </div>
    </section>
    <section className="spread navy" id="lab-teams">
      <div className="say">
        <h2>Your whole team, using AI in 90 days.</h2>
        <p>92 of every 100 nonprofits use AI, but only 7 report major gains. We help nonprofits, libraries and colleges close that gap, on the platform they choose.</p>
        <dl className="rows down">
          <div>
            <dt>Week 1</dt>
            <dd>Find the ten tasks where AI saves the most time, and set the rules.</dd>
          </div>
          <div><dt>Day 30</dt><dd>See who uses it, for what, and who needs coaching.</dd></div>
          <div><dt>Day 60</dt><dd>Share what works, with a person approving key steps.</dd></div>
          <div><dt>Day 90</dt><dd>Leave with results, and your own certified trainers.</dd></div>
        </dl>
        <p className="act cta"><a rel="noopener noreferrer" className="btn" href="https://ai-lab.sozorockfoundation.org/organizations/#inquiry">Request a call</a></p>
        <p className="by">346 nonprofits. Virtuous and Fundraising.AI, February 2026.</p>
      </div>
      <figure>
        <img src={asset('img/p-team.webp')} srcSet={asset('img/p-team-m.webp 800w, img/p-team.webp 1200w')} sizes="(max-width: 819px) 60vw, 1200px" alt="A team talks through a plan at a table" width="1200" height="900" loading="lazy" />
      </figure>
    </section>
    <section className="band last blue">
      <div className="end">
        <h2>See this week’s classes and team training.</h2>
        <p className="act cta"><a rel="noopener noreferrer" className="btn" href="https://ai-lab.sozorockfoundation.org">Visit SozoRock AI Lab</a></p>
      </div>
    </section>
  </>);
}
