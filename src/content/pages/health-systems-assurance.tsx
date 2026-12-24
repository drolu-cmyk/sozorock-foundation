import {asset, report, to} from '@/lib/site';
import {Figures} from '@/components/Figures';

export default function HealthSystemsAssurance() {
  return (<>
    <section className="pub ice">
      <div className="say">
        <nav className="crumbs" aria-label="Breadcrumb">
          <ol>
            <li><a href={to('home')}>Home</a></li>
            <li><a href={to('research')}>{"Insights & Research"}</a></li>
            <li aria-current="page">Health Systems Assurance</li>
          </ol>
        </nav>
        <p className="tag"><a href={to('research', 'policy-to-practice')}><b>Policy to Practice</b></a><span>Health Systems Assurance Series</span></p>
        <h1>When should we trust digital health?</h1>
        <p>When someone has tested it and can show the result.</p>
        <p className="act cta"><a rel="noopener noreferrer" className="btn" href={report('health-systems-assurance')}>Download the report</a></p>
        <p className="by">Health Systems Assurance, Volume 1, 2026. By Dr. Oluwabiyi Adeyemo. 42 pages. No sign-up.</p>
      </div>
      <figure>
        <span><img loading="lazy" src={asset('img/a-hsa.webp')} srcSet={asset('img/a-hsa-m.webp 800w, img/a-hsa.webp 1440w')} sizes="(max-width: 819px) 60vw, 1200px" alt="An arch of nineteen blocks. Six are solid blue, thirteen are clear glass" width="1440" height="1080" /><span className="key"><b>6 of 19</b>{" AI governance frameworks rest on primary studies. They are the solid blocks."}</span></span>
      </figure>
    </section>
    <section className="glance" aria-label="At a glance">
      <div className="ice">
        <div className="pic">
          <Figures of="sy-hospital" className="dt sy from23" viewBox="0 0 100 100" label="76 of every 100 hospitals in 2025, up from 23 in 2014" classes={["on",""]} at="0 0 0 0,10 0 0 1,20 0 0 2,30 0 0 3,40 0 0 4,50 0 0 5,60 0 0 6,70 0 0 7,80 0 0 8,90 0 0 9,0 10 0 10,10 10 0 11,20 10 0 12,30 10 0 13,40 10 0 14,50 10 0 15,60 10 0 16,70 10 0 17,80 10 0 18,90 10 0 19,0 20 0 20,10 20 0 21,20 20 0 22,30 20 0 23,40 20 0 24,50 20 0 25,60 20 0 26,70 20 0 27,80 20 0 28,90 20 0 29,0 30 0 30,10 30 0 31,20 30 0 32,30 30 0 33,40 30 0 34,50 30 0 35,60 30 0 36,70 30 0 37,80 30 0 38,90 30 0 39,0 40 0 40,10 40 0 41,20 40 0 42,30 40 0 43,40 40 0 44,50 40 0 45,60 40 0 46,70 40 0 47,80 40 0 48,90 40 0 49,0 50 0 50,10 50 0 51,20 50 0 52,30 50 0 53,40 50 0 54,50 50 0 55,60 50 0 56,70 50 0 57,80 50 0 58,90 50 0 59,0 60 0 60,10 60 0 61,20 60 0 62,30 60 0 63,40 60 0 64,50 60 0 65,60 60 0 66,70 60 0 67,80 60 0 68,90 60 0 69,0 70 0 70,10 70 0 71,20 70 0 72,30 70 0 73,40 70 0 74,50 70 0 75,60 70 1,70 70 1,80 70 1,90 70 1,0 80 1,10 80 1,20 80 1,30 80 1,40 80 1,50 80 1,60 80 1,70 80 1,80 80 1,90 80 1,0 90 1,10 90 1,20 90 1,30 90 1,40 90 1,50 90 1,60 90 1,70 90 1,80 90 1,90 90 1" />
        </div>
        <h2>76 of 100 hospitals</h2>
        <p>took part in all four kinds of electronic exchange in 2025. In 2014 it was 23, the dark ones.</p>
        <small>ASTP/ONC</small>
      </div>
      <div className="mist">
        <div className="pic">
          <Figures of="sy-doc" className="dt sy " viewBox="0 0 50 40" label="6 of 19 frameworks" classes={["on",""]} at="0 0 0 0,10 0 0 1,20 0 0 2,30 0 0 3,40 0 0 4,0 10 0 5,10 10 1,20 10 1,30 10 1,40 10 1,0 20 1,10 20 1,20 20 1,30 20 1,40 20 1,0 30 1,10 30 1,20 30 1,30 30 1" />
        </div>
        <h2>6 of 19 frameworks</h2>
        <p>for governing AI in health were built on primary studies.</p>
        <small>Alami and colleagues, 2026</small>
      </div>
      <div className="blue">
        <div className="pic">
          <Figures of="sy-doc" className="dt sy " viewBox="0 0 110 70" label="10 of 77 frameworks" classes={["on",""]} at="0 0 0 0,10 0 0 1,20 0 0 2,30 0 0 3,40 0 0 4,50 0 0 5,60 0 0 6,70 0 0 7,80 0 0 8,90 0 0 9,100 0 1,0 10 1,10 10 1,20 10 1,30 10 1,40 10 1,50 10 1,60 10 1,70 10 1,80 10 1,90 10 1,100 10 1,0 20 1,10 20 1,20 20 1,30 20 1,40 20 1,50 20 1,60 20 1,70 20 1,80 20 1,90 20 1,100 20 1,0 30 1,10 30 1,20 30 1,30 30 1,40 30 1,50 30 1,60 30 1,70 30 1,80 30 1,90 30 1,100 30 1,0 40 1,10 40 1,20 40 1,30 40 1,40 40 1,50 40 1,60 40 1,70 40 1,80 40 1,90 40 1,100 40 1,0 50 1,10 50 1,20 50 1,30 50 1,40 50 1,50 50 1,60 50 1,70 50 1,80 50 1,90 50 1,100 50 1,0 60 1,10 60 1,20 60 1,30 60 1,40 60 1,50 60 1,60 60 1,70 60 1,80 60 1,90 60 1,100 60 1" />
        </div>
        <h2>Only 10 of 77</h2>
        <p>AI frameworks cover the whole job, from first principles to daily oversight.</p>
        <small>Wang and colleagues, 2026</small>
      </div>
    </section>
    <section className="take">
      <div>
        <h2>Key takeaways</h2>
        <p className="why"><b>Why it matters</b>When a hospital’s systems go down, care slows. In rural areas, the next hospital can be much farther away.</p>
      </div>
      <ul>
        <li><b>Connection has raced ahead of testing.</b>{" Records now move between most hospitals. That does not show the systems behind them can recover."}</li>
        <li><b>A document is not a test.</b>{" It says what should happen, not what happens today."}</li>
        <li><b>Start small.</b>{" Pick the 10 to 15 capabilities that would hurt people most if they failed."}</li>
        <li><b>Go deeper where the stakes are higher.</b>{" The more a failure could harm care, privacy or access, the closer the check."}</li>
      </ul>
    </section>
    <section className="band white">
      <h2>What it means for you.</h2>
      <p className="lead">Choose the one closest to you.</p>
      <ol className="wall roles">
        <li><h3><button type="button" aria-expanded="true" aria-controls="r3-0">Health system leaders</button></h3><div className="face" id="r3-0">
            <div>
              <p className="n">In 90 days, name an owner for each critical capability, record what was tested and run one full recovery.</p>
              <p className="todo"><b>Why now</b>Care now depends on systems, vendors and AI that no single team sees whole.</p>
            </div>
          </div></li>
        <li><h3><button type="button" aria-expanded="false" aria-controls="r3-1">Small and rural organizations</button></h3><div className="face" id="r3-1" hidden>
            <div>
              <p className="n">Share vendor reviews, monitoring and exercises with your neighbors.</p>
              <p className="todo"><b>Why now</b>The same expectations arrive with fewer people to meet them.</p>
            </div>
          </div></li>
        <li><h3><button type="button" aria-expanded="false" aria-controls="r3-2">Regulators and funders</button></h3><div className="face" id="r3-2" hidden>
            <div>
              <p className="n">Fund testing and shared services. Ask for fewer reports and better evidence.</p>
              <p className="todo"><b>Why now</b>Paperwork grows faster than knowledge of what works.</p>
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
              <dd>Health system leaders, security and compliance teams, and regulators.</dd>
            </div>
            <div>
              <dt>How to use it</dt>
              <dd>Health systems can test this method now. It sits beside your audits and certifications and does not replace them.</dd>
            </div>
          </dl>
        </div>
        <div className="cite">
          <h3>Cite this work</h3>
          <blockquote>{"Dr. Oluwabiyi Adeyemo (2026). "}<i>Health Systems Assurance, Volume 1: From compliance to evidence-based digital assurance</i>. The SozoRock Foundation. ISBN 979-8-9936477-3-9.</blockquote>
          <p className="act"><button className="btn" type="button" data-copy="">Copy the citation</button></p>
          <p className="said" role="status" />
        </div>
      </div>
    </section>
    <section className="band last blue">
      <div className="end">
        <h2>Want to test what your systems can do?</h2>
        <p className="act cta"><a className="btn" href={to('contact')}>Contact us</a></p>
      </div>
    </section>
    <section className="band more">
      <h2>Read next.</h2>
      <ul className="tiles two-up">
        <li className="h"><a className="tile navy" href={to('security-review-1')}><img src={asset('img/a-ssr1.webp')} srcSet={asset('img/a-ssr1-m.webp 800w, img/a-ssr1.webp 1800w')} sizes="(max-width: 819px) 60vw, 1200px" alt="Red dominoes falling fast toward blue ones. A gap protects the last few" width="1440" height="900" loading="lazy" /><span className="tt"><small>SozoRock Security Review, No. 1, December 11, 2026. By Dr. Oluwabiyi Adeyemo</small><b>Attackers now move in hours. Most institutions still plan in weeks.</b><span>After one Microsoft fix, attacks on more than 1,000 organizations began in under a day. Read it for four questions to settle with your team.</span></span></a></li>
        <li className="h"><a className="tile mist" href={to('rural-governance')}><img src={asset('img/a-rrg.webp')} srcSet={asset('img/a-rrg-m.webp 800w, img/a-rrg.webp 1440w')} sizes="(max-width: 819px) 60vw, 1200px" alt="A tray of one hundred marbles, fifty-eight clear and forty-two blue" width="1440" height="1080" loading="lazy" /><span className="tt"><small>Rethinking Rural Governance Series, Volume 1, 2025. By Dr. Oluwabiyi Adeyemo</small><b>Your county already has the data. Put it to work.</b><span>In Delaware County, staff, budget and need sit in separate files. Read it for a way to plan from all three at once.</span></span></a></li>
      </ul>
    </section>
  </>);
}
