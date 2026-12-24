import {asset, to} from '@/lib/site';
import {Film} from '@/components/Film';

export default function Home() {
  return (<>
    <section id="stage" aria-label="Our work, as a walk through one town">
      <div id="view" data-still="0"><canvas id="town" aria-hidden="true" /></div>
      <article className="open">
        <div>
          <h1><span>Healthier communities.</span>{" "}<span>Stronger systems.</span>{" "}<span>A say in what’s next.</span></h1>
          <p>{"We help people in rural and underserved communities reach a doctor, build skills for better work and have a say in how AI is used."}</p>
          <p className="act cta"><a className="btn" href={to('work')}>Explore our work</a></p>
          <a className="fresh" href={to('security-review-2')}><span>New research, December 21, 2026</span><b>Erie County stopped the cyberattack and still lost its Monday.</b></a>
        </div>
      </article>
      <section id="ground" className="band navy" aria-labelledby="h-doors">
        <h2 id="h-doors">Which door is yours?</h2>
        <ul className="doors">
          <li><a href={to('primary-care')}><span className="frame"><img src={asset('img/d0.webp')} alt="" width="540" height="960" loading="lazy" /><i /></span><b>Residents</b><span>Find care near you</span></a></li>
          <li><a href={to('health-access', 'byop')}><span className="frame"><img src={asset('img/d1.webp')} alt="" width="540" height="960" loading="lazy" /><i /></span><b>Licensed providers</b><span>Bring your own platform</span></a></li>
          <li><a href={to('health-access', 'my-county')}><span className="frame"><img src={asset('img/d2.webp')} alt="" width="540" height="960" loading="lazy" /><i /></span><b>Counties</b><span>Plan with free local data</span></a></li>
          <li><a href={to('workforce')}><span className="frame"><img src={asset('img/d3.webp')} alt="" width="540" height="960" loading="lazy" /><i /></span><b>Universities and employers</b><span>Host a cohort or share a project</span></a></li>
          <li><a href={to('health-access-day')}><span className="frame"><img src={asset('img/d4.webp')} alt="" width="540" height="960" loading="lazy" /><i /></span><b>Libraries and community groups</b><span>Bring care to your building</span></a></li>
          <li><a href={to('support')}><span className="frame"><img src={asset('img/d5.webp')} alt="" width="540" height="960" loading="lazy" /><i /></span><b>Funders</b><span>See what a gift does</span></a></li>
        </ul>
      </section>
      <article id="t-clinic">
        <div className="card">
          <p className="tag"><b>Health Access Day</b></p>
          <h2>Care comes to you.</h2>
          <p>For one day, screenings by licensed providers, health education and interpretation come to your neighborhood. Our 2027 schedule covers all ten regions of New York.</p>
          <p className="fact"><b className="y">Why it matters</b><strong>51 of 62 counties</strong><span>have fewer doctors for their people than the state does. Rides, cost, internet and language keep people from care too.</span><small>County Health Rankings, September 2025</small></p>
          <a className="btn" href={to('health-access-day')}>Request a Health Access Day</a>
        </div>
      </article>
      <article id="t-library">
        <div className="card">
          <p className="tag"><b>Health Equity Initiative</b></p>
          <h2>Your next doctor’s visit could be at your library.</h2>
          <p>If the doctor is far or home internet is weak, use a private room nearby. You see your own provider on a SozoRock secure tablet.</p>
          <p className="fact"><b className="y">Why it matters</b><strong>1 in 4 New Yorkers</strong><span>live where primary care is in short supply.</span><small>HRSA, September 2026; Census ACS 2024</small></p>
          <a className="btn" href={to('health-access', 'hubs')}>See how it works</a>
        </div>
      </article>
      <article id="t-home">
        <div className="card">
          <p className="tag"><b>Primary Care Access Program</b></p>
          <h2>A doctor for the whole year.</h2>
          <p>Someone who knows your name, your history and your next step. Primary care, telehealth and help with transportation, for New Yorkers with a chronic illness and financial need.</p>
          <p className="fact"><b className="y">Why it matters</b><strong>38 of every 100 adults</strong><span>with family income under $25,000 skipped care in 2025 because of the cost.</span><small>SozoRock Outlook, October 2026, page 4; Federal Reserve</small></p>
          <a className="btn" href={to('primary-care')}>Learn who can join</a>
        </div>
      </article>
      <article id="t-learning">
        <div className="card">
          <p className="tag"><b>Workforce Capacity</b></p>
          <h2>Get the experience every job asks for.</h2>
          <p>You need experience to get the job, and the job to get experience. Build it here, on real projects.</p>
          <p className="fact"><b className="y">Why it matters</b><strong>64 of every 100 workers</strong><span>will need new training by 2032, employers say.</span><small>World Economic Forum, December 2026</small></p>
          <a className="btn" href={to('workforce')}>Explore the program</a>
        </div>
      </article>
      <article id="t-forum">
        <div className="card">
          <p className="tag"><b>{"AI & Society"}</b></p>
          <h2>Have a say when AI decides about you.</h2>
          <p>You apply for a job. A computer may read it first. We put you in the room with the leaders who decide how.</p>
          <p className="fact"><b className="y">Why it matters</b><strong>More than half of Americans</strong><span>are more concerned than excited about AI in daily life.</span><small>Pew Research Center, June 2026</small></p>
          <a className="btn" href={to('ai-society')}>{"Explore AI & Society"}</a>
        </div>
      </article>
      <article id="t-ai-lab" className="late">
        <div className="card">
          <p className="tag"><b>SozoRock AI Lab</b></p>
          <h2>On Tuesdays, AI is free.</h2>
          <p>Hand AI a chore, make a film or build an app. Every Tuesday, 6:30 to 8:00 pm, Beacon Bank community room, Albany, New York State.</p>
          <p className="fact"><b className="y">Why it matters</b><strong>53 of every 100 employees</strong><span>now use AI at work. Only 26 hear a clear plan for it.</span><small>SozoRock Outlook, October 2026, page 7; Gallup</small></p>
          <a className="btn" href={to('ai-lab')}>View classes</a>
        </div>
      </article>
    </section>
    <nav id="jump" aria-label="Places in the town">
      <a href="#t-clinic">Clinic</a>
      <a href="#t-library">Library</a>
      <a href="#t-home">Home</a>
      <a href="#t-learning">Learning</a>
      <a href="#t-forum">Forum</a>
      <a href="#t-ai-lab">AI Lab</a>
    </nav>
    <section className="cinema" id="home-film" aria-labelledby="h-film">
      <Film id="launch" title="You always knew: The SozoRock Foundation" length="1 min 27 sec" />
      <div className="under"><h2 id="h-film">You know what home needs, so we ask before we build.</h2></div>
      <div className="reels">
        <ul>
          <li><a href={to('health-access-day', 'day-film')} data-watch=""><span className="pic"><img src={asset('media/had.webp')} alt="" width="1280" height="720" loading="lazy" /><i aria-hidden="true" /><small aria-hidden="true">1:05</small></span><b>Step inside a Health Access Day</b></a></li>
          <li><a href={to('health-access-day', 'regions-film')} data-watch=""><span className="pic"><img src={asset('media/regions.webp')} alt="" width="1280" height="720" loading="lazy" /><i aria-hidden="true" /><small aria-hidden="true">0:36</small></span><b>Ten regions, ten different needs</b></a></li>
          <li><a href={to('about', 'doors-film')} data-watch=""><span className="pic"><img src={asset('media/doors.webp')} alt="" width="1280" height="720" loading="lazy" /><i aria-hidden="true" /><small aria-hidden="true">0:23</small></span><b>We open doors</b></a></li>
          <li><a href={to('security-review-2', 'sr2-film')} data-watch=""><span className="pic"><img src={asset('media/ssr2.webp')} alt="" width="1280" height="720" loading="lazy" /><i aria-hidden="true" /><small aria-hidden="true">2:18</small></span><b>They got in through the phones</b></a></li>
          <li><a href={to('security-review-1', 'sr1-film')} data-watch=""><span className="pic"><img src={asset('media/ssr1.webp')} alt="" width="1280" height="720" loading="lazy" /><i aria-hidden="true" /><small aria-hidden="true">0:50</small></span><b>Three attacks, three open doors</b></a></li>
        </ul>
      </div>
    </section>
    <section className="spread ice" id="findings">
      <div className="say">
        <h2>In Orleans County, there is 1 doctor for every 9,830 people.</h2>
        <p>Across New York State it is 1 for every 1,210. Orleans is not alone. In 51 of New York’s 62 counties, each doctor looks after more people than that, so neighbors drive farther, wait longer or go without.</p>
        <p className="todo"><b>What we do about it</b>Health Equity Hubs put a private room, a SozoRock secure tablet and secure Wi-Fi in a place people trust, so a licensed provider can see them there.</p>
        <p className="act"><a className="btn" href={to('health-access', 'barriers')}>See what keeps people from care</a></p>
        <p className="by">Primary care physicians. County Health Rankings, September 2025.</p>
      </div>
      <figure>
        <img src={asset('img/p-3d-doctor.webp')} srcSet={asset('img/p-3d-doctor-m.webp 800w, img/p-3d-doctor.webp 1200w')} sizes="(max-width: 819px) 60vw, 1200px" alt="A crowd of neighbors, and one doctor in front of them" width="1200" height="900" loading="lazy" />
      </figure>
    </section>
    <section className="spread white flip">
      <div className="say">
        <p className="tag"><b>What our research found</b></p>
        <h2>More than 1 in 4 people in Delaware County are 60 or older.</h2>
        <p>They are the county’s fastest-growing group. The county delivers care well, but its staff, budget and need sit in separate files, so plans come late.</p>
        <p className="todo"><b>What should happen</b>Plan nurses, rides and prevention together, from data the county already holds.</p>
        <p className="act"><a className="btn" href={to('rural-governance')}>Read the report</a></p>
        <p className="by">Rethinking Rural Governance, Volume 1, pages 10 to 14.</p>
      </div>
      <figure>
        <img src={asset('img/p-farm.webp')} srcSet={asset('img/p-farm-m.webp 800w, img/p-farm.webp 1200w')} sizes="(max-width: 819px) 60vw, 1200px" alt="An older couple load seedlings onto a farm truck" width="1200" height="900" loading="lazy" />
      </figure>
    </section>
    <section className="band navy" id="home-regions">
      <h2>What does your part of New York need most?</h2>
      <p className="lead">Our 2027 schedule brings a Health Access Day to all ten regions. Choose yours to see its sharpest need and the program that answers it.</p>
      <ul className="ribbon">
        <li className="on"><a href={to('health-access-day', 'region-western-new-york')}><img src={asset('img/r-western-new-york.webp')} srcSet={asset('img/r-western-new-york-m.webp 700w, img/r-western-new-york.webp 1024w')} sizes="(max-width: 819px) 78vw, 50vw" alt="" width="1024" height="683" loading="lazy" /><span className="nm">Western New York</span><span className="st"><b>Every county here is short of doctors.</b><small>Niagara Falls</small></span></a></li>
        <li><a href={to('health-access-day', 'region-finger-lakes')}><img src={asset('img/r-finger-lakes.webp')} srcSet={asset('img/r-finger-lakes-m.webp 700w, img/r-finger-lakes.webp 1024w')} sizes="(max-width: 819px) 78vw, 50vw" alt="" width="1024" height="683" loading="lazy" /><span className="nm">Finger Lakes</span><span className="st"><b>One city’s doctors hide a rural shortage.</b><small>Seneca Lake, Geneva</small></span></a></li>
        <li><a href={to('health-access-day', 'region-southern-tier')}><img src={asset('img/r-southern-tier.webp')} srcSet={asset('img/r-southern-tier-m.webp 700w, img/r-southern-tier.webp 1024w')} sizes="(max-width: 819px) 78vw, 50vw" alt="" width="1024" height="683" loading="lazy" /><span className="nm">Southern Tier</span><span className="st"><b>Care costs more than many families have.</b><small>A dairy farm near Candor, Tioga County</small></span></a></li>
        <li><a href={to('health-access-day', 'region-central-new-york')}><img src={asset('img/r-central-new-york.webp')} srcSet={asset('img/r-central-new-york-m.webp 700w, img/r-central-new-york.webp 1024w')} sizes="(max-width: 819px) 78vw, 50vw" alt="" width="1024" height="683" loading="lazy" /><span className="nm">Central New York</span><span className="st"><b>It trains 81 fewer nurses a year than it did in 2020.</b><small>A farm near Aurelius, Cayuga County</small></span></a></li>
        <li><a href={to('health-access-day', 'region-mohawk-valley')}><img src={asset('img/r-mohawk-valley.webp')} srcSet={asset('img/r-mohawk-valley-m.webp 700w, img/r-mohawk-valley.webp 1024w')} sizes="(max-width: 819px) 78vw, 50vw" alt="" width="1024" height="683" loading="lazy" /><span className="nm">Mohawk Valley</span><span className="st"><b>High blood pressure is more common here than in any other region.</b><small>Union Station, Utica</small></span></a></li>
        <li><a href={to('health-access-day', 'region-north-country')}><img src={asset('img/r-north-country.webp')} srcSet={asset('img/r-north-country-m.webp 700w, img/r-north-country.webp 1024w')} sizes="(max-width: 819px) 78vw, 50vw" alt="" width="1024" height="683" loading="lazy" /><span className="nm">North Country</span><span className="st"><b>Fewer doctors per person than any other region.</b><small>A lake in the Adirondacks</small></span></a></li>
        <li><a href={to('health-access-day', 'region-capital-region')}><img src={asset('img/r-capital-region.webp')} srcSet={asset('img/r-capital-region-m.webp 700w, img/r-capital-region.webp 1024w')} sizes="(max-width: 819px) 78vw, 50vw" alt="" width="1024" height="683" loading="lazy" /><span className="nm">Capital Region</span><span className="st"><b>An older region with fewer doctors to go around.</b><small>The State Capitol, Albany</small></span></a></li>
        <li><a href={to('health-access-day', 'region-mid-hudson')}><img src={asset('img/r-mid-hudson.webp')} srcSet={asset('img/r-mid-hudson-m.webp 700w, img/r-mid-hudson.webp 1024w')} sizes="(max-width: 819px) 78vw, 50vw" alt="" width="1024" height="683" loading="lazy" /><span className="nm">Mid-Hudson</span><span className="st"><b>Sullivan needs doctors. Rockland needs care in more languages.</b><small>Bear Mountain Bridge, Hudson River</small></span></a></li>
        <li><a href={to('health-access-day', 'region-new-york-city')}><img src={asset('img/r-new-york-city.webp')} srcSet={asset('img/r-new-york-city-m.webp 700w, img/r-new-york-city.webp 1024w')} sizes="(max-width: 819px) 78vw, 50vw" alt="" width="1024" height="683" loading="lazy" /><span className="nm">New York City</span><span className="st"><b>The doctor may be near and still out of reach.</b><small>Queensboro Bridge</small></span></a></li>
        <li><a href={to('health-access-day', 'region-long-island')}><img src={asset('img/r-long-island.webp')} srcSet={asset('img/r-long-island-m.webp 700w, img/r-long-island.webp 1024w')} sizes="(max-width: 819px) 78vw, 50vw" alt="" width="1024" height="683" loading="lazy" /><span className="nm">Long Island</span><span className="st"><b>Care thins out as you drive east.</b><small>Montauk Point</small></span></a></li>
      </ul>
    </section>
    <section className="spark" aria-label="Thank you, Walmart Spark Good">
      <img src={asset('img/spark-good.webp')} alt="Walmart Spark Good" width="954" height="420" loading="lazy" />
      <p>Thank you to Walmart Spark Good for supporting our work to bring care closer.</p>
    </section>
    <section className="split navy home">
      <div className="say">
        <p className="tag"><b>SozoRock Security Review, No. 2</b></p>
        <h2>Erie County stopped the attack and still lost its Monday.</h2>
        <p>The AI-driven cyberattack came on a weekend. By Monday the servers were coming back, but residents were still waiting for services.</p>
        <p className="act"><a className="btn" href={to('security-review-2')}>Read the review</a></p>
        <div className="prev">
          <p className="tag"><b>Previous edition</b></p>
          <ul>
            <li><a href={to('security-review-1')}><b>Attackers now move in hours. Most institutions still plan in weeks.</b><span>After one Microsoft fix, attacks on more than 1,000 organizations began in under a day. Read it for four questions to settle with your team.</span><small>No. 1, December 11, 2026</small></a></li>
          </ul>
        </div>
      </div>
      <figure>
        <img src={asset('img/a-ssr2.webp')} srcSet={asset('img/a-ssr2-m.webp 800w, img/a-ssr2.webp 1800w')} sizes="(max-width: 819px) 60vw, 1200px" alt="A county hall at night. Its doors are shut, and the entrance is roped off and empty" width="1800" height="1125" loading="lazy" />
      </figure>
    </section>
    <section className="band" aria-labelledby="h-research">
      <div className="head stack">
        <p className="tag"><a href={to('research')}><b>{"Insights & Research"}</b></a></p>
        <h2 id="h-research">Research you can act on, free to read.</h2>
      </div>
      <ul className="tiles">
        <li className="a"><a className="tile ice" href={to('outlook')}><img src={asset('img/a-outlook.webp')} srcSet={asset('img/a-outlook-m.webp 800w, img/a-outlook.webp 1620w')} sizes="(max-width: 819px) 60vw, 1200px" alt="A stethoscope whose blue tube runs level, then climbs steeply" width="1440" height="1080" loading="lazy" /><span className="tt"><small>SozoRock Outlook, December 2026. By Dr. Oluwabiyi Adeyemo</small><b>What will health care cost you in 2027?</b><span>Premiums are up 41% in two years, so 2027 budgets need a plan now.</span></span></a><div className="prev">
            <p className="tag"><b>Previous edition</b></p>
            <ul>
              <li><a href={to('outlook-october')}><b>The economy is growing. Is it reaching you?</b><span>Workers at smaller firms pay $2,847 more a year for family coverage. Read it for three tests of who growth leaves out.</span><small>October 2026</small></a></li>
            </ul>
          </div></li>
        <li className="b"><a className="tile mist" href={to('health-systems-assurance')}><img src={asset('img/a-hsa.webp')} srcSet={asset('img/a-hsa-m.webp 800w, img/a-hsa.webp 1440w')} sizes="(max-width: 819px) 60vw, 1200px" alt="An arch of nineteen blocks. Six are solid blue, thirteen are clear glass" width="1440" height="1080" loading="lazy" /><span className="tt"><small>Health Systems Assurance Series, Volume 1, 2026. By Dr. Oluwabiyi Adeyemo</small><b>When should we trust digital health?</b><span>Only 6 of 19 AI governance frameworks rest on primary studies. Read it for what to ask before patients depend on a new tool.</span></span></a><div className="prev">
            <p className="tag"><b>Also in Policy to Practice</b></p>
            <ul>
              <li><a href={to('rural-governance')}><b>Your county already has the data. Put it to work.</b><span>In Delaware County, staff, budget and need sit in separate files. Read it for a way to plan from all three at once.</span><small>Rethinking Rural Governance, Volume 1, 2025</small></a></li>
              <li><a href={to('rural-equity')}><b>Why is care nearby still out of reach?</b><span>A clinic can be ten minutes away and still feel far. Read it for the four parts a county has to link.</span><small>Rural Equity Blueprint, Volume 1, 2025</small></a></li>
            </ul>
          </div></li>
      </ul>
      <p className="act"><a className="btn" href={to('research', 'archive')}>See previous editions</a></p>
    </section>
  </>);
}
