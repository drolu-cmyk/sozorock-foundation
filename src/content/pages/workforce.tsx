import type {CSSProperties} from 'react';
import {asset, to} from '@/lib/site';
import {Figures} from '@/components/Figures';

export default function Workforce() {
  return (<>
    <section className="hero navy shot">
      <div className="say">
        <nav className="crumbs" aria-label="Breadcrumb">
          <ol>
            <li><a href={to('home')}>Home</a></li>
            <li><a href={to('work')}>Our work</a></li>
            <li aria-current="page">Workforce Capacity</li>
          </ol>
        </nav>
        <h1>Get the experience every job asks for.</h1>
        <p>You need experience to get the job, and the job to get experience. Build it here, on real projects. Open to everyone ready to learn.</p>
        <p className="act cta"><a className="btn" href="#workforce-start">Get started</a></p>
      </div>
      <figure>
        <img loading="lazy" src={asset('img/h-work.webp')} srcSet={asset('img/h-work-m.webp 800w, img/h-work.webp 1500w')} sizes="(max-width: 819px) 100vw, 55vw" alt="Three coworkers share a laptop. One uses a wheelchair" width="1500" height="1500" />
      </figure>
    </section>
    <section className="band ice pipeline" id="pipeline">
      <div className="head">
        <h2>Rural New York is training fewer of the nurses it needs.</h2>
        <p className="lead">When there is no nurse to hire, a clinic closes early, a visit moves to next month, and a person goes without care. So a shrinking workforce is a health problem.</p>
      </div>
      <ul className="shrink">
        <li><Figures of="sy-person" className="dt sy gone" viewBox="0 0 130 40" label="Central New York: 505 new registered nurses in 2020, 424 in 2024" classes={["on",""]} at="0 0 0 0,10 0 0 1,20 0 0 2,30 0 0 3,40 0 0 4,50 0 0 5,60 0 0 6,70 0 0 7,80 0 0 8,90 0 0 9,100 0 0 10,110 0 0 11,120 0 0 12,0 10 0 13,10 10 0 14,20 10 0 15,30 10 0 16,40 10 0 17,50 10 0 18,60 10 0 19,70 10 0 20,80 10 0 21,90 10 0 22,100 10 0 23,110 10 0 24,120 10 0 25,0 20 0 26,10 20 0 27,20 20 0 28,30 20 0 29,40 20 0 30,50 20 0 31,60 20 0 32,70 20 0 33,80 20 0 34,90 20 0 35,100 20 0 36,110 20 0 37,120 20 0 38,0 30 0 39,10 30 0 40,20 30 0 41,30 30 1,40 30 1,50 30 1,60 30 1,70 30 1,80 30 1,90 30 1,100 30 1,110 30 1" /><b>Central New York</b><p><strong>81 fewer</strong>{" new nurses in 2024 than in 2020"}</p></li>
        <li><Figures of="sy-person" className="dt sy gone" viewBox="0 0 130 40" label="Southern Tier: 414 new registered nurses in 2020, 368 in 2024" classes={["on",""]} at="0 0 0 0,10 0 0 1,20 0 0 2,30 0 0 3,40 0 0 4,50 0 0 5,60 0 0 6,70 0 0 7,80 0 0 8,90 0 0 9,100 0 0 10,110 0 0 11,120 0 0 12,0 10 0 13,10 10 0 14,20 10 0 15,30 10 0 16,40 10 0 17,50 10 0 18,60 10 0 19,70 10 0 20,80 10 0 21,90 10 0 22,100 10 0 23,110 10 0 24,120 10 0 25,0 20 0 26,10 20 0 27,20 20 0 28,30 20 0 29,40 20 0 30,50 20 0 31,60 20 0 32,70 20 0 33,80 20 0 34,90 20 0 35,100 20 0 36,110 20 1,120 20 1,0 30 1,10 30 1" /><b>Southern Tier</b><p><strong>46 fewer</strong>{" new nurses in 2024 than in 2020"}</p></li>
        <li><Figures of="sy-person" className="dt sy gone" viewBox="0 0 130 30" label="North Country: 355 new registered nurses in 2020, 321 in 2024" classes={["on",""]} at="0 0 0 0,10 0 0 1,20 0 0 2,30 0 0 3,40 0 0 4,50 0 0 5,60 0 0 6,70 0 0 7,80 0 0 8,90 0 0 9,100 0 0 10,110 0 0 11,120 0 0 12,0 10 0 13,10 10 0 14,20 10 0 15,30 10 0 16,40 10 0 17,50 10 0 18,60 10 0 19,70 10 0 20,80 10 0 21,90 10 0 22,100 10 0 23,110 10 0 24,120 10 0 25,0 20 0 26,10 20 0 27,20 20 0 28,30 20 0 29,40 20 0 30,50 20 0 31,60 20 1,70 20 1,80 20 1,90 20 1" /><b>North Country</b><p><strong>34 fewer</strong>{" new nurses in 2024 than in 2020"}</p></li>
        <li><Figures of="sy-person" className="dt sy gone" viewBox="0 0 130 70" label="Finger Lakes: 901 new registered nurses in 2020, 822 in 2024" classes={["on",""]} at="0 0 0 0,10 0 0 1,20 0 0 2,30 0 0 3,40 0 0 4,50 0 0 5,60 0 0 6,70 0 0 7,80 0 0 8,90 0 0 9,100 0 0 10,110 0 0 11,120 0 0 12,0 10 0 13,10 10 0 14,20 10 0 15,30 10 0 16,40 10 0 17,50 10 0 18,60 10 0 19,70 10 0 20,80 10 0 21,90 10 0 22,100 10 0 23,110 10 0 24,120 10 0 25,0 20 0 26,10 20 0 27,20 20 0 28,30 20 0 29,40 20 0 30,50 20 0 31,60 20 0 32,70 20 0 33,80 20 0 34,90 20 0 35,100 20 0 36,110 20 0 37,120 20 0 38,0 30 0 39,10 30 0 40,20 30 0 41,30 30 0 42,40 30 0 43,50 30 0 44,60 30 0 45,70 30 0 46,80 30 0 47,90 30 0 48,100 30 0 49,110 30 0 50,120 30 0 51,0 40 0 52,10 40 0 53,20 40 0 54,30 40 0 55,40 40 0 56,50 40 0 57,60 40 0 58,70 40 0 59,80 40 0 60,90 40 0 61,100 40 0 62,110 40 0 63,120 40 0 64,0 50 0 65,10 50 0 66,20 50 0 67,30 50 0 68,40 50 0 69,50 50 0 70,60 50 0 71,70 50 0 72,80 50 0 73,90 50 0 74,100 50 0 75,110 50 0 76,120 50 0 77,0 60 0 78,10 60 0 79,20 60 0 80,30 60 0 81,40 60 1,50 60 1,60 60 1,70 60 1,80 60 1,90 60 1,100 60 1,110 60 1" /><b>Finger Lakes</b><p><strong>79 fewer</strong>{" new nurses in 2024 than in 2020"}</p></li>
      </ul>
      <p className="fine">{"One figure is about ten graduates. The light figures are the ones missing by 2024. Statewide, the total barely moved, up 33. Center for Health Workforce Studies, University at Albany, "}<a rel="noopener noreferrer" href="https://www.chwsny.org/wp-content/uploads/2026/03/NY-RN-Education-Report-FINAL.pdf">March 2026</a>.</p>
    </section>
    <section className="spread blue">
      <div className="say">
        <h2>People want to be nurses. There are too few places to train.</h2>
        <p>More than half of the New York nursing programs that answered a 2025 survey had turned qualified people away. Too few teachers and too few clinical sites were among the main reasons.</p>
        <p>Rural communities pay for it. They hold 16 of every 100 New Yorkers, but fewer than 12 of every 100 working registered nurses.</p>
        <p className="by">Center for Health Workforce Studies, University at Albany, March 2026. One in eight full-time nurse-teaching jobs was empty.</p>
      </div>
      <figure>
        <img src={asset('img/p-3d-staff.webp')} srcSet={asset('img/p-3d-staff-m.webp 800w, img/p-3d-staff.webp 1200w')} sizes="(max-width: 819px) 60vw, 1200px" alt="Eight teaching posts. Seven have a nurse educator and one is empty" width="1200" height="900" loading="lazy" />
      </figure>
    </section>
    <section className="spread white flip" id="nurse-pathway">
      <div className="say">
        <h2>Let student nurses learn where they are needed.</h2>
        <p>We invite nursing programs and rural care sites to open the first placements with us, so student nurses can learn by doing beside licensed nurses who work there. People often look for a job in a place they already know.</p>
        <dl className="rows down">
          <div><dt>For the student</dt><dd>Hands-on experience in a rural community, with a mentor.</dd></div>
          <div>
            <dt>For the college</dt>
            <dd>More places to train, so fewer qualified people are turned away.</dd>
          </div>
          <div><dt>For the county</dt><dd>A chance to meet, and keep, its next nurses.</dd></div>
        </dl>
        <a className="btn" href={to('get-involved', 'partner-form')} data-area="Host a cohort or share a project">Register interest</a>
        <p className="by">{"Good rural placements may make nurses more willing to work in rural areas, a "}<a rel="noopener noreferrer" href="https://pmc.ncbi.nlm.nih.gov/articles/PMC9099894/">2022 review of Australian studies</a>{" found, though it measured the short term only."}</p>
      </div>
      <figure>
        <img src={asset('img/p-nurses.webp')} srcSet={asset('img/p-nurses-m.webp 800w, img/p-nurses.webp 1200w')} sizes="(max-width: 819px) 60vw, 1200px" alt="Nurses in training practice a procedure together" width="1200" height="900" loading="lazy" />
      </figure>
    </section>
    <section className="band ice">
      <div className="hub">
        <img src={asset('img/p-mentor.webp')} srcSet={asset('img/p-mentor-m.webp 800w, img/p-mentor.webp 1200w')} sizes="(max-width: 819px) 60vw, 1200px" alt="A mentor points something out on a screen" width="1200" height="900" loading="lazy" />
        <div>
          <h2>Every field needs people with real experience.</h2>
          <p className="lead">Employers around the world expect 64 of every 100 workers to need new training by 2032. Here, anyone ready to learn can start with a real project.</p>
          <dl className="rows down">
            <div>
              <dt>Take on a real need</dt>
              <dd>A community or organization brings the project. You help get it done.</dd>
            </div>
            <div>
              <dt>Work with a mentor</dt>
              <dd>Weekly guidance and written feedback, from people who do the job.</dd>
            </div>
            <div>
              <dt>Leave with the evidence</dt>
              <dd>Finished work you can put in front of an employer.</dd>
            </div>
          </dl>
          <p className="by">World Economic Forum, December 2026.</p>
        </div>
      </div>
    </section>
    <section className="spread white">
      <div className="say">
        <p className="tag"><b>What our research found</b></p>
        <h2>A county has to see a staffing gap before it can fill it.</h2>
        <p>In 2024, Delaware County, New York spent 12 cents of every public health dollar on keeping its staff. Nothing linked those staff to the care people will need next.</p>
        <p className="todo"><b>What should happen</b>Counties plan jobs and need from the same data, and people train on real work now.</p>
        <p className="act"><a className="btn" href={to('rural-governance')}>Read the report</a></p>
        <p className="by">Rethinking Rural Governance, Volume 1, pages 9 and 17.</p>
      </div>
      <figure>
        <img src={asset('img/p-3d-cents.webp')} srcSet={asset('img/p-3d-cents-m.webp 800w, img/p-3d-cents.webp 1200w')} sizes="(max-width: 819px) 60vw, 1200px" alt="One hundred pennies. Twelve of them are blue and lifted out" width="1200" height="900" loading="lazy" />
      </figure>
    </section>
    <section className="band navy" id="risk-lab">
      <h2>With Capella University, it is already happening.</h2>
      <p className="lead">Two cohorts of graduate students have worked on real security projects with us. Next is the SozoRock Resilience and AI-Agent Risk Lab: from January 11 to April 16, 2027, Capella University graduate students defend a practice clinic’s computer systems and keep it open while attacks hit.</p>
      <ol className="weeks" aria-label="The 14 weeks">
        <li style={{"--n": 2} as CSSProperties}><i aria-hidden="true"><u /><u /></i><b>Weeks 1 and 2</b><p>Set up and sign in securely.</p></li>
        <li style={{"--n": 8} as CSSProperties}><i aria-hidden="true"><u /><u /><u /><u /><u /><u /><u /><u /></i><b>Weeks 3 to 10</b><p>Build, strengthen and test: resilience, vendors and AI security.</p></li>
        <li style={{"--n": 3} as CSSProperties}><i aria-hidden="true"><u /><u /><u /></i><b>Weeks 11 to 13</b><p>Three live, scored incidents.</p></li>
        <li style={{"--n": 1} as CSSProperties}><i aria-hidden="true"><u /></i><b>Week 14</b><p>Brief the executives and hand over.</p></li>
      </ol>
      <p className="fine">All data is made up. No coding experience needed. Led by Dr. Oluwabiyi Adeyemo. Capella University keeps academic oversight and grading.</p>
    </section>
    <section className="band ice" id="workforce-start">
      <h2>Your way in.</h2>
      <ul className="tiles three-up">
        <li><a className="tile photo" href={to('ai-lab')}><img src={asset('img/p-pair.webp')} srcSet={asset('img/p-pair-m.webp 800w, img/p-pair.webp 1200w')} sizes="(max-width: 819px) 60vw, 1200px" alt="" width="1200" height="900" loading="lazy" /><span className="tt"><small>I want to learn</small><b>Take a free class</b><span>AI classes every Tuesday, for any background.</span></span></a></li>
        <li><a className="tile photo" href={to('get-involved', 'partner-form')} data-area="Host a cohort or share a project"><img src={asset('img/p-team.webp')} srcSet={asset('img/p-team-m.webp 800w, img/p-team.webp 1200w')} sizes="(max-width: 819px) 60vw, 1200px" alt="" width="1200" height="900" loading="lazy" /><span className="tt"><small>I need work done</small><b>Share a real project</b><span>Bring a problem your organization needs solved, and meet people ready for the job.</span></span></a></li>
        <li><a className="tile photo" href={to('get-involved', 'partner-form')} data-area="Host a cohort or share a project"><img src={asset('img/p-women.webp')} srcSet={asset('img/p-women-m.webp 800w, img/p-women.webp 1200w')} sizes="(max-width: 819px) 60vw, 1200px" alt="" width="1200" height="900" loading="lazy" /><span className="tt"><small>I teach</small><b>Host a cohort</b><span>Give your cohort real projects, mentors and written feedback.</span></span></a></li>
      </ul>
    </section>
  </>);
}
