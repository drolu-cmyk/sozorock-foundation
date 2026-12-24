import {asset, report, to} from '@/lib/site';
import {Figures} from '@/components/Figures';

export default function OutlookOctober() {
  return (<>
    <section className="pub ice">
      <div className="say">
        <nav className="crumbs" aria-label="Breadcrumb">
          <ol>
            <li><a href={to('home')}>Home</a></li>
            <li><a href={to('research')}>{"Insights & Research"}</a></li>
            <li aria-current="page">Outlook, October 2026</li>
          </ol>
        </nav>
        <p className="tag"><a href={to('research', 'outlooks')}><b>SozoRock Outlook</b></a></p>
        <h1>The economy is growing. Is it reaching you?</h1>
        <p>Three tests give the answer: access to care, the capacity to work, and trust in AI.</p>
        <p className="act cta"><a rel="noopener noreferrer" className="btn" href={report('outlook-october')}>Download the report</a></p>
        <p className="newer">{"There is a newer edition: "}<a href={to('outlook')}>What will health care cost you in 2027?</a></p>
        <p className="by">Access, Capacity and Trust. October 2026. By Dr. Oluwabiyi Adeyemo. 9 pages. No sign-up.</p>
      </div>
      <figure>
        <span><img loading="lazy" src={asset('img/a-oct.webp')} srcSet={asset('img/a-oct-m.webp 800w, img/a-oct.webp 1530w')} sizes="(max-width: 819px) 60vw, 1200px" alt="Three doors: one open wide, one halfway and one only a little" width="1440" height="1080" /></span>
      </figure>
    </section>
    <section className="glance" aria-label="At a glance">
      <div className="ice">
        <div className="pic">
          <Figures of="sy-coin" className="dt sy from68" viewBox="0 0 140 70" label="Workers at smaller firms pay 9,687 dollars a year, against 6,840 at larger firms" classes={["on"]} at="0 0 0 0,10 0 0 1,20 0 0 2,30 0 0 3,40 0 0 4,50 0 0 5,60 0 0 6,70 0 0 7,80 0 0 8,90 0 0 9,100 0 0 10,110 0 0 11,120 0 0 12,130 0 0 13,0 10 0 14,10 10 0 15,20 10 0 16,30 10 0 17,40 10 0 18,50 10 0 19,60 10 0 20,70 10 0 21,80 10 0 22,90 10 0 23,100 10 0 24,110 10 0 25,120 10 0 26,130 10 0 27,0 20 0 28,10 20 0 29,20 20 0 30,30 20 0 31,40 20 0 32,50 20 0 33,60 20 0 34,70 20 0 35,80 20 0 36,90 20 0 37,100 20 0 38,110 20 0 39,120 20 0 40,130 20 0 41,0 30 0 42,10 30 0 43,20 30 0 44,30 30 0 45,40 30 0 46,50 30 0 47,60 30 0 48,70 30 0 49,80 30 0 50,90 30 0 51,100 30 0 52,110 30 0 53,120 30 0 54,130 30 0 55,0 40 0 56,10 40 0 57,20 40 0 58,30 40 0 59,40 40 0 60,50 40 0 61,60 40 0 62,70 40 0 63,80 40 0 64,90 40 0 65,100 40 0 66,110 40 0 67,120 40 0 68,130 40 0 69,0 50 0 70,10 50 0 71,20 50 0 72,30 50 0 73,40 50 0 74,50 50 0 75,60 50 0 76,70 50 0 77,80 50 0 78,90 50 0 79,100 50 0 80,110 50 0 81,120 50 0 82,130 50 0 83,0 60 0 84,10 60 0 85,20 60 0 86,30 60 0 87,40 60 0 88,50 60 0 89,60 60 0 90,70 60 0 91,80 60 0 92,90 60 0 93,100 60 0 94,110 60 0 95,120 60 0 96" />
        </div>
        <h2>$2,847 more a year</h2>
        <p>is what workers at smaller firms pay for family coverage. One coin is $100. The light coins are the extra.</p>
        <small>KFF, 2026 Employer Health Benefits Survey</small>
      </div>
      <div className="mist">
        <div className="pic">
          <Figures of="sy-work" className="dt sy plus21" viewBox="0 0 110 110" label="100 security analyst jobs today, 21 more by 2035" classes={["on"]} at="0 0 0 0,10 0 0 1,20 0 0 2,30 0 0 3,40 0 0 4,50 0 0 5,60 0 0 6,70 0 0 7,80 0 0 8,90 0 0 9,100 0 0 10,0 10 0 11,10 10 0 12,20 10 0 13,30 10 0 14,40 10 0 15,50 10 0 16,60 10 0 17,70 10 0 18,80 10 0 19,90 10 0 20,100 10 0 21,0 20 0 22,10 20 0 23,20 20 0 24,30 20 0 25,40 20 0 26,50 20 0 27,60 20 0 28,70 20 0 29,80 20 0 30,90 20 0 31,100 20 0 32,0 30 0 33,10 30 0 34,20 30 0 35,30 30 0 36,40 30 0 37,50 30 0 38,60 30 0 39,70 30 0 40,80 30 0 41,90 30 0 42,100 30 0 43,0 40 0 44,10 40 0 45,20 40 0 46,30 40 0 47,40 40 0 48,50 40 0 49,60 40 0 50,70 40 0 51,80 40 0 52,90 40 0 53,100 40 0 54,0 50 0 55,10 50 0 56,20 50 0 57,30 50 0 58,40 50 0 59,50 50 0 60,60 50 0 61,70 50 0 62,80 50 0 63,90 50 0 64,100 50 0 65,0 60 0 66,10 60 0 67,20 60 0 68,30 60 0 69,40 60 0 70,50 60 0 71,60 60 0 72,70 60 0 73,80 60 0 74,90 60 0 75,100 60 0 76,0 70 0 77,10 70 0 78,20 70 0 79,30 70 0 80,40 70 0 81,50 70 0 82,60 70 0 83,70 70 0 84,80 70 0 85,90 70 0 86,100 70 0 87,0 80 0 88,10 80 0 89,20 80 0 90,30 80 0 91,40 80 0 92,50 80 0 93,60 80 0 94,70 80 0 95,80 80 0 96,90 80 0 97,100 80 0 98,0 90 0 99,10 90 0 100,20 90 0 101,30 90 0 102,40 90 0 103,50 90 0 104,60 90 0 105,70 90 0 106,80 90 0 107,90 90 0 108,100 90 0 109,0 100 0 110,10 100 0 111,20 100 0 112,30 100 0 113,40 100 0 114,50 100 0 115,60 100 0 116,70 100 0 117,80 100 0 118,90 100 0 119,100 100 0 120" />
        </div>
        <h2>21% more security jobs</h2>
        <p>by 2035. All jobs together grow 3%. The bright ones are the 21 new jobs for every 100 today.</p>
        <small>Bureau of Labor Statistics, projections for 2025 to 2035</small>
      </div>
      <div className="blue">
        <div className="pic">
          <Figures of="sy-person" className="dt sy plan26" viewBox="0 0 100 100" label="53 of every 100 employees use AI at work. 26 report a clear plan" classes={["on",""]} at="0 0 0 0,10 0 0 1,20 0 0 2,30 0 0 3,40 0 0 4,50 0 0 5,60 0 0 6,70 0 0 7,80 0 0 8,90 0 0 9,0 10 0 10,10 10 0 11,20 10 0 12,30 10 0 13,40 10 0 14,50 10 0 15,60 10 0 16,70 10 0 17,80 10 0 18,90 10 0 19,0 20 0 20,10 20 0 21,20 20 0 22,30 20 0 23,40 20 0 24,50 20 0 25,60 20 0 26,70 20 0 27,80 20 0 28,90 20 0 29,0 30 0 30,10 30 0 31,20 30 0 32,30 30 0 33,40 30 0 34,50 30 0 35,60 30 0 36,70 30 0 37,80 30 0 38,90 30 0 39,0 40 0 40,10 40 0 41,20 40 0 42,30 40 0 43,40 40 0 44,50 40 0 45,60 40 0 46,70 40 0 47,80 40 0 48,90 40 0 49,0 50 0 50,10 50 0 51,20 50 0 52,30 50 1,40 50 1,50 50 1,60 50 1,70 50 1,80 50 1,90 50 1,0 60 1,10 60 1,20 60 1,30 60 1,40 60 1,50 60 1,60 60 1,70 60 1,80 60 1,90 60 1,0 70 1,10 70 1,20 70 1,30 70 1,40 70 1,50 70 1,60 70 1,70 70 1,80 70 1,90 70 1,0 80 1,10 80 1,20 80 1,30 80 1,40 80 1,50 80 1,60 80 1,70 80 1,80 80 1,90 80 1,0 90 1,10 90 1,20 90 1,30 90 1,40 90 1,50 90 1,60 90 1,70 90 1,80 90 1,90 90 1" />
        </div>
        <h2>53 use AI, but only 26 see a plan.</h2>
        <p>More than half of employees use AI at work. About half as many say their employer has a clear plan.</p>
        <small>Gallup, August 2026</small>
      </div>
    </section>
    <section className="take">
      <div>
        <h2>Key takeaways</h2>
        <p className="why"><b>Why it matters</b>A growing economy still leaves people behind if they cannot see a doctor, get the job or question the decision.</p>
      </div>
      <ul>
        <li><b>Cost still keeps people from care.</b>{" 26% of adults skipped care in 2025 because of the price. Below $25,000 in income, it was 38%."}</li>
        <li><b>Jobs are there for people with the right skills.</b>{" About 14,100 information security openings are expected each year."}</li>
        <li><b>AI is moving faster than its rules.</b>{" More people use it at work than work under a clear plan for it."}</li>
        <li><b>Growth is not the test.</b>{" Completed care, lasting jobs and decisions people can challenge are."}</li>
      </ul>
    </section>
    <section className="band white">
      <h2>What it means for you.</h2>
      <p className="lead">Choose the one closest to you.</p>
      <ol className="wall roles">
        <li><h3><button type="button" aria-expanded="true" aria-controls="r2-0">Employers and health purchasers</button></h3><div className="face" id="r2-0">
            <div>
              <p className="n">Protect access when you renew benefits. Check what workers pay, not only the premium.</p>
              <p className="todo"><b>Why now</b>Workers pay more for family coverage, most of all at smaller firms.</p>
            </div>
          </div></li>
        <li><h3><button type="button" aria-expanded="false" aria-controls="r2-1">Employers and training providers</button></h3><div className="face" id="r2-1" hidden>
            <div>
              <p className="n">Tie learning to a specific job and paid work. Count who is still employed after six months.</p>
              <p className="todo"><b>Why now</b>Openings grow where courses alone do not reach.</p>
            </div>
          </div></li>
        <li><h3><button type="button" aria-expanded="false" aria-controls="r2-2">Service leaders and public bodies</button></h3><div className="face" id="r2-2" hidden>
            <div>
              <p className="n">Before you expand it, publish what it may do, who is responsible and how a mistake gets fixed.</p>
              <p className="todo"><b>Why now</b>AI now shapes decisions about people’s lives.</p>
            </div>
          </div></li>
      </ol>
    </section>
    <section className="band ice">
      <div className="join">
        <div>
          <h2>Before you use it.</h2>
          <dl className="rows down">
            <div>
              <dt>Who it is for</dt>
              <dd>Employers, training providers, service leaders and public bodies.</dd>
            </div>
            <div>
              <dt>How it was made</dt>
              <dd>It compares public figures from several sources and labels every projection.</dd>
            </div>
          </dl>
        </div>
        <div className="cite">
          <h3>Cite this work</h3>
          <blockquote>{"Dr. Oluwabiyi Adeyemo (2026, October). "}<i>Access, Capacity and Trust</i>{" (SozoRock Outlook). The SozoRock Foundation."}</blockquote>
          <p className="act"><button className="btn" type="button" data-copy="">Copy the citation</button></p>
          <p className="said" role="status" />
        </div>
      </div>
    </section>
    <section className="band last blue">
      <div className="end">
        <h2>Use these findings with your team.</h2>
        <p className="act cta"><a className="btn" href={to('contact')}>Contact us</a></p>
      </div>
    </section>
    <section className="band more">
      <h2>Read next.</h2>
      <ul className="tiles two-up">
        <li className="h"><a className="tile ice" href={to('outlook')}><img src={asset('img/a-outlook.webp')} srcSet={asset('img/a-outlook-m.webp 800w, img/a-outlook.webp 1620w')} sizes="(max-width: 819px) 60vw, 1200px" alt="A stethoscope whose blue tube runs level, then climbs steeply" width="1440" height="1080" loading="lazy" /><span className="tt"><small>SozoRock Outlook, December 2026. By Dr. Oluwabiyi Adeyemo</small><b>What will health care cost you in 2027?</b><span>Premiums are up 41% in two years, so 2027 budgets need a plan now.</span></span></a></li>
        <li className="h"><a className="tile mist" href={to('health-systems-assurance')}><img src={asset('img/a-hsa.webp')} srcSet={asset('img/a-hsa-m.webp 800w, img/a-hsa.webp 1440w')} sizes="(max-width: 819px) 60vw, 1200px" alt="An arch of nineteen blocks. Six are solid blue, thirteen are clear glass" width="1440" height="1080" loading="lazy" /><span className="tt"><small>Health Systems Assurance Series, Volume 1, 2026. By Dr. Oluwabiyi Adeyemo</small><b>When should we trust digital health?</b><span>Only 6 of 19 AI governance frameworks rest on primary studies. Read it for what to ask before patients depend on a new tool.</span></span></a></li>
      </ul>
    </section>
  </>);
}
