import {asset, to} from '@/lib/site';

export default function Work() {
  return (<>
    <section className="hero flat blue">
      <div className="say">
        <nav className="crumbs" aria-label="Breadcrumb"><ol><li><a href={to('home')}>Home</a></li><li aria-current="page">Our work</li></ol></nav>
        <h1>Which door do you need open?</h1>
        <p>Many New Yorkers have no doctor nearby. Good jobs ask for skills no one offered to teach. AI helps decide who gets hired or cared for, and no one asks them. We work on all three, starting with rural and underserved communities.</p>
      </div>
      <div className="side">
        <img loading="lazy" src={asset('img/p-neighbors.webp')} srcSet={asset('img/p-neighbors-m.webp 800w, img/p-neighbors.webp 1200w')} sizes="(max-width: 819px) 60vw, 1200px" alt="Neighbors of different ages and backgrounds talk at a community event" width="1200" height="900" />
      </div>
    </section>
    <section className="trail">
      <a href={to('health-access')}><img loading="lazy" src={asset('img/p-care.webp')} srcSet={asset('img/p-care-m.webp 800w, img/p-care.webp 1200w')} sizes="(max-width: 819px) 60vw, 1200px" alt="A nurse checks a woman’s blood pressure on her sofa at home" width="1200" height="900" /><div>
          <h2>Bring care closer</h2>
          <p>SozoRock<sup className="r">®</sup>{" Health brings care to places people already trust: the library, the community center, the living room."}</p>
          <span className="btn">See SozoRock<sup className="r">®</sup>{" Health"}</span>
        </div></a>
      <a href={to('workforce')}><img src={asset('img/p-work.webp')} srcSet={asset('img/p-work-m.webp 800w, img/p-work.webp 1200w')} sizes="(max-width: 819px) 60vw, 1200px" alt="Three coworkers share a laptop. One uses a wheelchair" width="1200" height="900" loading="lazy" /><div>
          <h2>Open the door to better work</h2>
          <p>Workforce Capacity builds job-ready skills on real projects, for anyone ready to learn.</p>
          <span className="btn">See Workforce Capacity</span>
        </div></a>
      <a href={to('ai-society')}><img src={asset('img/p-society.webp')} srcSet={asset('img/p-society-m.webp 800w, img/p-society.webp 1200w')} sizes="(max-width: 819px) 60vw, 1200px" alt="People raise their hands in a full room" width="1200" height="900" loading="lazy" /><div>
          <h2>Give the public a say</h2>
          <p>{"AI & Society puts the people AI affects at the table where it is decided."}</p>
          <span className="btn">{"See AI & Society"}</span>
        </div></a>
      <a href={to('ai-lab')}><img src={asset('img/p-lab.webp')} srcSet={asset('img/p-lab-m.webp 800w, img/p-lab.webp 1200w')} sizes="(max-width: 819px) 60vw, 1200px" alt="Four people gather around one screen" width="1200" height="900" loading="lazy" /><div>
          <h2>Make AI everyone’s tool</h2>
          <p>SozoRock AI Lab runs free classes every Tuesday, and a 90-day program for nonprofits, libraries and colleges.</p>
          <span className="btn">See SozoRock AI Lab</span>
        </div></a>
    </section>
    <section className="band ice">
      <h2>Open to you today.</h2>
      <p className="lead">No fee and no sign-up to read. Take a class, look up your county or ask us to come to you.</p>
      <ul className="tiles mosaic">
        <li><a className="tile photo" href={to('ai-lab')}><img loading="lazy" src={asset('img/c6.webp')} alt="A class around laptops in the AI Lab" width="1200" height="900" /><span className="tt"><small>Every Tuesday</small><b>Free AI classes</b><span>For beginners, in Albany, New York State.</span></span></a></li>
        <li><a className="tile photo" href={to('health-access', 'my-county')}><img src={asset('img/p-land.webp')} srcSet={asset('img/p-land-m.webp 800w, img/p-land.webp 1200w')} sizes="(max-width: 819px) 60vw, 1200px" alt="Farms and hills seen from above" width="1200" height="900" loading="lazy" /><span className="tt"><small>Any time</small><b>Your county’s health data</b><span>Free maps and figures for a health plan or a grant application.</span></span></a></li>
        <li><a className="tile photo" href={to('health-access-day', 'day-regions')}><img loading="lazy" src={asset('img/c1.webp')} alt="The mobile clinic with its door open" width="1200" height="900" /><span className="tt"><small>On request</small><b>Health Access Day</b><span>Screenings and health education, in any region of New York.</span></span></a></li>
        <li><a className="tile photo" href={to('research')}><img loading="lazy" src={asset('img/a-outlook.webp')} srcSet={asset('img/a-outlook-m.webp 800w, img/a-outlook.webp 1620w')} sizes="(max-width: 819px) 60vw, 1200px" alt="A stethoscope whose blue tube climbs steeply" width="1440" height="1080" /><span className="tt"><small>Free to read</small><b>{"Insights & Research"}</b><span>What changed, and what to do about it.</span></span></a></li>
      </ul>
    </section>
    <section className="band last blue">
      <div className="end">
        <h2>Tell us what your community needs.</h2>
        <p className="act cta"><a className="btn" href={to('get-involved')}>Get involved</a></p>
      </div>
    </section>
  </>);
}
