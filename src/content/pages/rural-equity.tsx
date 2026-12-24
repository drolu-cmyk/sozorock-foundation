import {asset, report, to} from '@/lib/site';

export default function RuralEquity() {
  return (<>
    <section className="pub ice">
      <div className="say">
        <nav className="crumbs" aria-label="Breadcrumb">
          <ol>
            <li><a href={to('home')}>Home</a></li>
            <li><a href={to('research')}>{"Insights & Research"}</a></li>
            <li aria-current="page">Rural Equity Blueprint</li>
          </ol>
        </nav>
        <p className="tag"><a href={to('research', 'policy-to-practice')}><b>Policy to Practice</b></a><span>Rural Equity Blueprint Series</span></p>
        <h1>Why is care nearby still out of reach?</h1>
        <p>A clinic can be close and still feel far, because care, training and local reporting rarely work together. This plan links them.</p>
        <p className="act cta"><a rel="noopener noreferrer" className="btn" href={report('rural-equity')}>Download the report</a></p>
        <p className="by">Access Day: Building a Framework for Rural Health Equity in New York State. Rural Equity Blueprint, Volume 1, October 2025. By Dr. Oluwabiyi Adeyemo. Contributor: Jordan Hare. 56 pages. No sign-up.</p>
      </div>
      <figure>
        <span><img loading="lazy" src={asset('img/a-rebs.webp')} srcSet={asset('img/a-rebs-m.webp 800w, img/a-rebs.webp 1440w')} sizes="(max-width: 819px) 60vw, 1200px" alt="Four large rings, linked together" width="1440" height="1080" /><span className="key"><b>Four parts, linked</b>{" Digital access. A local workforce. Plain-language outreach. County health planning."}</span></span>
      </figure>
    </section>
    <section className="glance" aria-label="At a glance">
      <div className="ice">
        <div className="pic">
          <svg className="links" viewBox="0 0 320 130" role="img" aria-label="Four linked rings">
            <circle cx="65" cy="65" r="48" />
            <circle cx="128" cy="65" r="48" />
            <circle cx="191" cy="65" r="48" />
            <circle cx="254" cy="65" r="48" />
          </svg>
        </div>
        <h2>Four parts, one system</h2>
        <p>Digital access, a local workforce, outreach in more than one language, and county planning.</p>
        <small>Rural Equity Blueprint, Volume 1</small>
      </div>
      <div className="mist">
        <div className="pic">
          <img loading="lazy" src={asset('img/p-3d-doctor.webp')} srcSet={asset('img/p-3d-doctor-m.webp 800w, img/p-3d-doctor.webp 1200w')} sizes="(max-width: 819px) 60vw, 1200px" alt="A crowd of neighbors, and one doctor in front of them" width="1200" height="900" />
        </div>
        <h2>1 doctor for 9,830 people</h2>
        <p>in Orleans County. Across the state it is 1,210. Orleans and Genesee together have 96,900 people and 22 doctors, or 1 for every 4,400.</p>
        <small>County Health Rankings, September 2025. Primary care physicians, 2022</small>
      </div>
      <div className="blue">
        <div className="pic">
          <img loading="lazy" src={asset('img/p-round.webp')} srcSet={asset('img/p-round-m.webp 800w, img/p-round.webp 1200w')} sizes="(max-width: 819px) 60vw, 1200px" alt="People talk around a long table" width="1200" height="900" />
        </div>
        <h2>One shared table</h2>
        <p>Two counties and two universities met in Western New York in September 2025. What they said shaped the framework.</p>
        <small>Rural Equity Blueprint, Volume 1</small>
      </div>
    </section>
    <section className="take">
      <div>
        <h2>Key takeaways</h2>
        <p className="why"><b>Why it matters</b>When a specialist is two hours away, people wait, and a small problem can become a serious one.</p>
      </div>
      <ul>
        <li><b>Distance is only one part.</b>{" The library, the clinic and the county each hold a piece. No one joins them up."}</li>
        <li><b>The places already exist.</b>{" Trusted buildings, local staff and county plans can carry care further."}</li>
        <li><b>Order matters.</b>{" Shared data, scheduling and reporting come before new services."}</li>
        <li><b>Report what counties already track.</b>{" Then every visit improves the next plan."}</li>
      </ul>
    </section>
    <section className="band white">
      <h2>What it means for you.</h2>
      <p className="lead">Choose the one closest to you.</p>
      <ol className="wall roles">
        <li><h3><button type="button" aria-expanded="true" aria-controls="r5-0">Counties and policymakers</button></h3><div className="face" id="r5-0">
            <div>
              <p className="n">Tie each access day to the county health assessment and improvement plan.</p>
              <p className="todo"><b>Why now</b>Health plans and outreach often run side by side.</p>
            </div>
          </div></li>
        <li><h3><button type="button" aria-expanded="false" aria-controls="r5-1">Providers</button></h3><div className="face" id="r5-1" hidden>
            <div>
              <p className="n">Share scheduling, telehealth and follow-up from one place.</p>
              <p className="todo"><b>Why now</b>Short programs come and go, and follow-up gets lost.</p>
            </div>
          </div></li>
        <li><h3><button type="button" aria-expanded="false" aria-controls="r5-2">Funders</button></h3><div className="face" id="r5-2" hidden>
            <div>
              <p className="n">Ask for verified outputs, not only narrative reports.</p>
              <p className="todo"><b>Why now</b>A good story can hide a thin result.</p>
            </div>
          </div></li>
        <li><h3><button type="button" aria-expanded="false" aria-controls="r5-3">Universities</button></h3><div className="face" id="r5-3" hidden>
            <div>
              <p className="n">Link training hours to the people they reach.</p>
              <p className="todo"><b>Why now</b>Learners need real settings, and rural places need people.</p>
            </div>
          </div></li>
      </ol>
    </section>
    <section className="band ice">
      <div className="join">
        <div>
          <h2>Before you use it.</h2>
          <dl className="rows down">
            <div><dt>Who it is for</dt><dd>Providers, libraries, community groups and funders.</dd></div>
            <div>
              <dt>How it is used</dt>
              <dd>A framework, built with people in Western New York. It guides Health Access Day and the Health Equity Hubs.</dd>
            </div>
            <div>
              <dt>What is new since it was written</dt>
              <dd>{"Page 24 gives 12,000 people for each doctor in the two counties together. The figures above are the latest from County Health Rankings. The counties’ own "}<a rel="noopener noreferrer" href="https://www.wyomingcountyny.gov/DocumentCenter/View/20781/2025-2030-gow-cha_chip_csp_fullnarrative-updated">2025 to 2030 health assessment</a>{" lists 13,400 for Orleans and 3,210 for Genesee."}</dd>
            </div>
          </dl>
        </div>
        <div className="cite">
          <h3>Cite this work</h3>
          <blockquote>{"Dr. Oluwabiyi Adeyemo (2025). "}<i>Access Day: Building a Framework for Rural Health Equity in New York State</i>{" (Rural Equity Blueprint Series, Volume 1). The SozoRock Foundation. ISBN 979-8-9936477-0-8. "}<a rel="noopener noreferrer" href="https://doi.org/10.65473/rebs-v1-2025">https://doi.org/10.65473/rebs-v1-2025</a></blockquote>
          <p className="act"><button className="btn" type="button" data-copy="">Copy the citation</button></p>
          <p className="said" role="status" />
        </div>
      </div>
    </section>
    <section className="band last blue">
      <div className="end">
        <h2>Health Access Day puts this framework to work.</h2>
        <p className="act cta"><a className="btn" href={to('health-access-day')}>See Health Access Day</a></p>
      </div>
    </section>
    <section className="band more">
      <h2>Read next.</h2>
      <ul className="tiles two-up">
        <li className="h"><a className="tile mist" href={to('rural-governance')}><img src={asset('img/a-rrg.webp')} srcSet={asset('img/a-rrg-m.webp 800w, img/a-rrg.webp 1440w')} sizes="(max-width: 819px) 60vw, 1200px" alt="A tray of one hundred marbles, fifty-eight clear and forty-two blue" width="1440" height="1080" loading="lazy" /><span className="tt"><small>Rethinking Rural Governance Series, Volume 1, 2025. By Dr. Oluwabiyi Adeyemo</small><b>Your county already has the data. Put it to work.</b><span>In Delaware County, staff, budget and need sit in separate files. Read it for a way to plan from all three at once.</span></span></a></li>
        <li className="h"><a className="tile ice" href={to('outlook')}><img src={asset('img/a-outlook.webp')} srcSet={asset('img/a-outlook-m.webp 800w, img/a-outlook.webp 1620w')} sizes="(max-width: 819px) 60vw, 1200px" alt="A stethoscope whose blue tube runs level, then climbs steeply" width="1440" height="1080" loading="lazy" /><span className="tt"><small>SozoRock Outlook, December 2026. By Dr. Oluwabiyi Adeyemo</small><b>What will health care cost you in 2027?</b><span>Premiums are up 41% in two years, so 2027 budgets need a plan now.</span></span></a></li>
      </ul>
    </section>
  </>);
}
