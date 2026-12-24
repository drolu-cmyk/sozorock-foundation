import {asset, report, to} from '@/lib/site';
import {Figures} from '@/components/Figures';

export default function RuralGovernance() {
  return (<>
    <section className="pub ice">
      <div className="say">
        <nav className="crumbs" aria-label="Breadcrumb">
          <ol>
            <li><a href={to('home')}>Home</a></li>
            <li><a href={to('research')}>{"Insights & Research"}</a></li>
            <li aria-current="page">Rethinking Rural Governance</li>
          </ol>
        </nav>
        <p className="tag"><a href={to('research', 'policy-to-practice')}><b>Policy to Practice</b></a><span>Rethinking Rural Governance Series</span></p>
        <h1>Your county already has the data. Put it to work.</h1>
        <p>Rural counties collect what they need to plan care, staff and rides. Connecting it is the next step.</p>
        <p className="act cta"><a rel="noopener noreferrer" className="btn" href={report('rural-governance')}>Download the report</a></p>
        <p className="by">Rethinking Rural Governance, Volume 1: Delaware County, New York. From Compliance to Systems Intelligence. November 2025. By Dr. Oluwabiyi Adeyemo. 38 pages. No sign-up.</p>
      </div>
      <figure>
        <span><img loading="lazy" src={asset('img/a-rrg.webp')} srcSet={asset('img/a-rrg-m.webp 800w, img/a-rrg.webp 1440w')} sizes="(max-width: 819px) 60vw, 1200px" alt="A tray of one hundred marbles, fifty-eight clear and forty-two blue" width="1440" height="1080" /><span className="key"><b>58 of every 100 dollars</b>{" in Delaware County’s 2024 public health spending came from state and federal aid. They are the clear marbles."}</span></span>
      </figure>
    </section>
    <section className="glance" aria-label="At a glance">
      <div className="ice">
        <div className="pic">
          <Figures of="sy-coin" className="dt sy " viewBox="0 0 100 100" label="58 of every 100 dollars" classes={["on",""]} at="0 0 0 0,10 0 0 1,20 0 0 2,30 0 0 3,40 0 0 4,50 0 0 5,60 0 0 6,70 0 0 7,80 0 0 8,90 0 0 9,0 10 0 10,10 10 0 11,20 10 0 12,30 10 0 13,40 10 0 14,50 10 0 15,60 10 0 16,70 10 0 17,80 10 0 18,90 10 0 19,0 20 0 20,10 20 0 21,20 20 0 22,30 20 0 23,40 20 0 24,50 20 0 25,60 20 0 26,70 20 0 27,80 20 0 28,90 20 0 29,0 30 0 30,10 30 0 31,20 30 0 32,30 30 0 33,40 30 0 34,50 30 0 35,60 30 0 36,70 30 0 37,80 30 0 38,90 30 0 39,0 40 0 40,10 40 0 41,20 40 0 42,30 40 0 43,40 40 0 44,50 40 0 45,60 40 0 46,70 40 0 47,80 40 0 48,90 40 0 49,0 50 0 50,10 50 0 51,20 50 0 52,30 50 0 53,40 50 0 54,50 50 0 55,60 50 0 56,70 50 0 57,80 50 1,90 50 1,0 60 1,10 60 1,20 60 1,30 60 1,40 60 1,50 60 1,60 60 1,70 60 1,80 60 1,90 60 1,0 70 1,10 70 1,20 70 1,30 70 1,40 70 1,50 70 1,60 70 1,70 70 1,80 70 1,90 70 1,0 80 1,10 80 1,20 80 1,30 80 1,40 80 1,50 80 1,60 80 1,70 80 1,80 80 1,90 80 1,0 90 1,10 90 1,20 90 1,30 90 1,40 90 1,50 90 1,60 90 1,70 90 1,80 90 1,90 90 1" />
        </div>
        <h2>58 cents of every dollar</h2>
        <p>comes from state and federal aid. When aid shifts, services shift.</p>
        <small>Delaware County Public Health Services, 2024 Annual Report; SozoRock analysis</small>
      </div>
      <div className="mist">
        <div className="pic">
          <Figures of="sy-coin" className="dt sy " viewBox="0 0 100 100" label="12 of every 100 dollars" classes={["on",""]} at="0 0 0 0,10 0 0 1,20 0 0 2,30 0 0 3,40 0 0 4,50 0 0 5,60 0 0 6,70 0 0 7,80 0 0 8,90 0 0 9,0 10 0 10,10 10 0 11,20 10 1,30 10 1,40 10 1,50 10 1,60 10 1,70 10 1,80 10 1,90 10 1,0 20 1,10 20 1,20 20 1,30 20 1,40 20 1,50 20 1,60 20 1,70 20 1,80 20 1,90 20 1,0 30 1,10 30 1,20 30 1,30 30 1,40 30 1,50 30 1,60 30 1,70 30 1,80 30 1,90 30 1,0 40 1,10 40 1,20 40 1,30 40 1,40 40 1,50 40 1,60 40 1,70 40 1,80 40 1,90 40 1,0 50 1,10 50 1,20 50 1,30 50 1,40 50 1,50 50 1,60 50 1,70 50 1,80 50 1,90 50 1,0 60 1,10 60 1,20 60 1,30 60 1,40 60 1,50 60 1,60 60 1,70 60 1,80 60 1,90 60 1,0 70 1,10 70 1,20 70 1,30 70 1,40 70 1,50 70 1,60 70 1,70 70 1,80 70 1,90 70 1,0 80 1,10 80 1,20 80 1,30 80 1,40 80 1,50 80 1,60 80 1,70 80 1,80 80 1,90 80 1,0 90 1,10 90 1,20 90 1,30 90 1,40 90 1,50 90 1,60 90 1,70 90 1,80 90 1,90 90 1" />
        </div>
        <h2>12 cents of every dollar</h2>
        <p>goes to keeping the public health workforce.</p>
        <small>Delaware County Public Health Services, 2024 Annual Report; SozoRock analysis</small>
      </div>
      <div className="blue">
        <div className="pic">
          <svg className="gap" viewBox="0 0 320 180" role="img" aria-label="Two circles, staff and demand, with a gap between them">
            <circle cx="76" cy="90" r="70" />
            <circle cx="244" cy="90" r="70" />
            <path d="M150 90h20" strokeDasharray="5 5" />
            <text x="76" y="97">Staff now</text>
            <text x="244" y="97">Need ahead</text>
          </svg>
        </div>
        <h2>One missing link</h2>
        <p>Staffing data and expected demand sit in separate places, so counties plan late.</p>
        <small>SozoRock analysis</small>
      </div>
    </section>
    <section className="take">
      <div>
        <h2>Key takeaways</h2>
        <p className="why"><b>Why it matters</b>A plan that comes late reaches an older neighbor late: the ride, the nurse, the appointment.</p>
      </div>
      <ul>
        <li><b>Rural counties already hold the data they need.</b>{" It leaves as a report to the state. It should also come back as a plan."}</li>
        <li><b>Outside aid carries the service.</b>{" Of $4.8 million spent in 2024, $2.8 million came from state and federal aid."}</li>
        <li><b>Need is growing older.</b>{" More than 27% of residents are 60 or over, the fastest-growing group."}</li>
        <li><b>Meeting the rules is done well.</b>{" Joining up the information is the next step."}</li>
      </ul>
    </section>
    <section className="band white">
      <h2>What it means for you.</h2>
      <p className="lead">Choose the one closest to you.</p>
      <ol className="wall roles">
        <li><h3><button type="button" aria-expanded="true" aria-controls="r4-0">Counties</button></h3><div className="face" id="r4-0">
            <div>
              <p className="n">Bring three sets together first: workforce, chronic disease, and maternal and child health. Share templates with neighbors.</p>
              <p className="todo"><b>Why now</b>Staffing, budgets and need sit in separate files, so plans come late.</p>
            </div>
          </div></li>
        <li><h3><button type="button" aria-expanded="false" aria-controls="r4-1">States</button></h3><div className="face" id="r4-1" hidden>
            <div>
              <p className="n">Score applicants on how well they connect and use the data they already collect.</p>
              <p className="todo"><b>Why now</b>Grants reward reporting more than readiness.</p>
            </div>
          </div></li>
        <li><h3><button type="button" aria-expanded="false" aria-controls="r4-2">Universities and foundations</button></h3><div className="face" id="r4-2" hidden>
            <div>
              <p className="n">Build learning networks so one county’s answer becomes the next county’s start.</p>
              <p className="todo"><b>Why now</b>Good local methods stay local.</p>
            </div>
          </div></li>
      </ol>
    </section>
    <section className="band ice">
      <div className="join">
        <div>
          <h2>Before you use it.</h2>
          <dl className="rows down">
            <div><dt>Who it is for</dt><dd>County leaders, public agencies and regional planners.</dd></div>
            <div>
              <dt>What it covers</dt>
              <dd>One county, studied closely from public records. Other counties can use the method and measure what changes.</dd>
            </div>
          </dl>
        </div>
        <div className="cite">
          <h3>Cite this work</h3>
          <blockquote>{"Dr. Oluwabiyi Adeyemo (2025). "}<i>Rethinking Rural Governance: Volume 1 – Delaware County, New York — From Compliance to Systems Intelligence</i>{". The SozoRock Foundation. ISBN 979-8-9936477-1-5. "}<a rel="noopener noreferrer" href="https://doi.org/10.65473/rrg-v1-2025">https://doi.org/10.65473/rrg-v1-2025</a></blockquote>
          <p className="act"><button className="btn" type="button" data-copy="">Copy the citation</button></p>
          <p className="said" role="status" />
        </div>
      </div>
    </section>
    <section className="band last blue">
      <div className="end">
        <h2>Bring this to your county.</h2>
        <p className="act cta"><a className="btn" href={to('contact')}>Contact us</a></p>
      </div>
    </section>
    <section className="band more">
      <h2>Read next.</h2>
      <ul className="tiles two-up">
        <li className="h"><a className="tile ice" href={to('rural-equity')}><img src={asset('img/a-rebs.webp')} srcSet={asset('img/a-rebs-m.webp 800w, img/a-rebs.webp 1440w')} sizes="(max-width: 819px) 60vw, 1200px" alt="Four large rings, linked together" width="1440" height="1080" loading="lazy" /><span className="tt"><small>Rural Equity Blueprint Series, Volume 1, 2025. By Dr. Oluwabiyi Adeyemo</small><b>Why is care nearby still out of reach?</b><span>A clinic can be ten minutes away and still feel far. Read it for the four parts a county has to link.</span></span></a></li>
        <li className="h"><a className="tile ice" href={to('outlook')}><img src={asset('img/a-outlook.webp')} srcSet={asset('img/a-outlook-m.webp 800w, img/a-outlook.webp 1620w')} sizes="(max-width: 819px) 60vw, 1200px" alt="A stethoscope whose blue tube runs level, then climbs steeply" width="1440" height="1080" loading="lazy" /><span className="tt"><small>SozoRock Outlook, December 2026. By Dr. Oluwabiyi Adeyemo</small><b>What will health care cost you in 2027?</b><span>Premiums are up 41% in two years, so 2027 budgets need a plan now.</span></span></a></li>
      </ul>
    </section>
  </>);
}
