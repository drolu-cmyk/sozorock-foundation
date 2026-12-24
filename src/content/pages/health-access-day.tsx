import type {CSSProperties} from 'react';
import {asset, to} from '@/lib/site';
import {Film} from '@/components/Film';
import {ContactForm} from '@/components/ContactForm';

export default function HealthAccessDay() {
  return (<>
    <section className="hero blue">
      <div className="say">
        <nav className="crumbs" aria-label="Breadcrumb">
          <ol>
            <li><a href={to('home')}>Home</a></li>
            <li><a href={to('work')}>Our work</a></li>
            <li><a href={to('health-access')}>SozoRock<sup className="r">®</sup>{" Health"}</a></li>
            <li aria-current="page">Health Access Day</li>
          </ol>
        </nav>
        <h1>One day can start a lifetime of care.</h1>
        <p>Many New Yorkers live with an illness no one has found yet, because care is far, costly or hard to understand. For one day, we bring screenings, health education and interpretation to them.</p>
        <p className="act cta"><a className="btn" href="#day-form">Request a Health Access Day</a></p>
        <p className="by">All care is delivered by licensed providers.</p>
      </div>
      <div className="scene" data-stop="1" style={{backgroundImage: `url(${asset('img/c1.webp')})`}} />
    </section>
    <section className="band ice" id="day-film">
      <div className="two film-side">
        <div>
          <h2>What a neighbor finds inside.</h2>
          <dl className="rows down">
            <div>
              <dt>A screening</dt>
              <dd>A licensed provider checks for problems such as high blood pressure, and explains the next step.</dd>
            </div>
            <div><dt>Health education</dt><dd>Plain answers about prevention and chronic illness.</dd></div>
            <div><dt>Interpretation</dt><dd>So no one misses care over words.</dd></div>
            <div><dt>Privacy</dt><dd>Counties receive totals only. No one is identified.</dd></div>
          </dl>
        </div>
        <Film id="had" title="Health Access Day" length="1 min 5 sec" />
      </div>
    </section>
    <section className="band navy journey" id="day-regions">
      <div className="intro">
        <h2>Ten regions. Ten different reasons to go.</h2>
        <p className="lead">Our 2027 schedule brings a Health Access Day to every region of New York, with dates and places agreed with each community. Choose one to see what people there are up against, and what we bring.</p>
      </div>
      <div className="atlas">
        <div className="stage3">
          <img className="still" src={asset('img/ny-still.webp')} alt="" width="1200" height="1000" loading="lazy" />
          <canvas id="ny-map" aria-hidden="true" />
          <div className="pins" aria-hidden="true" />
        </div>
        <div className="tour">
          <button type="button" className="step" data-go="-1" aria-label="Previous region"><svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">
              <path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
            </svg></button>
          <button type="button" className="play" aria-pressed="false">Tour the regions</button>
          <button type="button" className="step" data-go="1" aria-label="Next region"><svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">
              <path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
            </svg></button>
        </div>
        <div className="picks" role="tablist" aria-label="Regions of New York">
          <button type="button" role="tab" id="t-region-western-new-york" aria-controls="region-western-new-york" aria-selected="true" tabIndex={0}>Western New York</button>
          <button type="button" role="tab" id="t-region-finger-lakes" aria-controls="region-finger-lakes" aria-selected="false" tabIndex={-1}>Finger Lakes</button>
          <button type="button" role="tab" id="t-region-southern-tier" aria-controls="region-southern-tier" aria-selected="false" tabIndex={-1}>Southern Tier</button>
          <button type="button" role="tab" id="t-region-central-new-york" aria-controls="region-central-new-york" aria-selected="false" tabIndex={-1}>Central New York</button>
          <button type="button" role="tab" id="t-region-mohawk-valley" aria-controls="region-mohawk-valley" aria-selected="false" tabIndex={-1}>Mohawk Valley</button>
          <button type="button" role="tab" id="t-region-north-country" aria-controls="region-north-country" aria-selected="false" tabIndex={-1}>North Country</button>
          <button type="button" role="tab" id="t-region-capital-region" aria-controls="region-capital-region" aria-selected="false" tabIndex={-1}>Capital Region</button>
          <button type="button" role="tab" id="t-region-mid-hudson" aria-controls="region-mid-hudson" aria-selected="false" tabIndex={-1}>Mid-Hudson</button>
          <button type="button" role="tab" id="t-region-new-york-city" aria-controls="region-new-york-city" aria-selected="false" tabIndex={-1}>New York City</button>
          <button type="button" role="tab" id="t-region-long-island" aria-controls="region-long-island" aria-selected="false" tabIndex={-1}>Long Island</button>
        </div>
        <div className="tales">
          <div id="region-western-new-york" role="tabpanel" aria-labelledby="t-region-western-new-york">
            <figure>
              <img src={asset('img/r-western-new-york.webp')} alt="Niagara Falls" width="1024" height="683" loading="lazy" />
              <figcaption>Niagara Falls</figcaption>
            </figure>
            <div className="tale">
              <p className="tag"><b>Western New York</b><span>Third quarter of 2027, tentative</span></p>
              <h3>Every county here is short of doctors.</h3>
              <p className="big"><strong>3,590</strong><span>people for each primary care doctor in Allegany County. Across the state it is 1,210.</span></p>
              <p>All five counties fall behind the state. In Cattaraugus County, nearly 1 in 5 people live in poverty too, so cost and distance add up.</p>
              <p className="todo"><b>What we bring</b>A Health Equity Hub gives neighbors a private room where a licensed provider can see them on a SozoRock secure tablet.</p>
              <p className="act"><a className="btn" href="#day-form" data-region="Western New York">Request a visit</a><a className="txt" href={to('health-access', 'hubs')}>See Health Equity Hubs</a></p>
            </div>
          </div>
          <div id="region-finger-lakes" role="tabpanel" aria-labelledby="t-region-finger-lakes" hidden>
            <figure>
              <img src={asset('img/r-finger-lakes.webp')} alt="Seneca Lake, Geneva" width="1024" height="683" loading="lazy" />
              <figcaption>Seneca Lake, Geneva</figcaption>
            </figure>
            <div className="tale">
              <p className="tag"><b>Finger Lakes</b><span>Third quarter of 2027, tentative</span></p>
              <h3>One city’s doctors hide a rural shortage.</h3>
              <p className="big"><strong>9,830</strong><span>people for each primary care doctor in Orleans County, the highest in the state.</span></p>
              <p>The region looks average because Monroe County, home to Rochester, has the doctors. The other eight counties do not. In Yates County, 1 in 5 homes has no internet either.</p>
              <p className="todo"><b>What we bring</b>A Health Equity Hub brings the visit, a SozoRock secure tablet and the Wi-Fi to a building people already use.</p>
              <p className="act"><a className="btn" href="#day-form" data-region="Finger Lakes">Request a visit</a><a className="txt" href={to('health-access', 'hubs')}>See Health Equity Hubs</a></p>
            </div>
          </div>
          <div id="region-southern-tier" role="tabpanel" aria-labelledby="t-region-southern-tier" hidden>
            <figure>
              <img src={asset('img/r-southern-tier.webp')} alt="A dairy farm near Candor, Tioga County" width="1024" height="683" loading="lazy" />
              <figcaption>A dairy farm near Candor, Tioga County</figcaption>
            </figure>
            <div className="tale">
              <p className="tag"><b>Southern Tier</b><span>Third quarter of 2027, tentative</span></p>
              <h3>Care costs more than many families have.</h3>
              <p className="big"><strong>18.5%</strong><span>of people in Broome County live in poverty.</span></p>
              <p>No region outside New York City has more poverty. In Delaware County, more than 1 in 4 people are 65 or older, often on a fixed income.</p>
              <p className="todo"><b>What we bring</b>The Primary Care Access Program gives a person with a chronic illness and financial need a doctor for the year.</p>
              <p className="act"><a className="btn" href="#day-form" data-region="Southern Tier">Request a visit</a><a className="txt" href={to('primary-care')}>See Primary Care Access Program</a></p>
            </div>
          </div>
          <div id="region-central-new-york" role="tabpanel" aria-labelledby="t-region-central-new-york" hidden>
            <figure>
              <img src={asset('img/r-central-new-york.webp')} alt="A farm near Aurelius, Cayuga County" width="1024" height="683" loading="lazy" />
              <figcaption>A farm near Aurelius, Cayuga County</figcaption>
            </figure>
            <div className="tale">
              <p className="tag"><b>Central New York</b><span>Second quarter of 2027, tentative</span></p>
              <h3>It trains 81 fewer nurses a year than it did in 2020.</h3>
              <p className="big"><strong>424</strong><span>new registered nurses in 2024. In 2020 there were 505.</span></p>
              <p>More than half of the New York nursing programs surveyed turned qualified people away in 2025. Many lacked teachers and places to train. Four of the five counties here are already short of doctors.</p>
              <p className="todo"><b>What we bring</b>Workforce Capacity invites nursing programs and care sites here to open places where student nurses can learn.</p>
              <p className="act"><a className="btn" href="#day-form" data-region="Central New York">Request a visit</a><a className="txt" href={to('workforce', 'nurse-pathway')}>See the student nurse pathway</a></p>
            </div>
          </div>
          <div id="region-mohawk-valley" role="tabpanel" aria-labelledby="t-region-mohawk-valley" hidden>
            <figure>
              <img src={asset('img/r-mohawk-valley.webp')} alt="Union Station, Utica" width="1024" height="683" loading="lazy" />
              <figcaption>Union Station, Utica</figcaption>
            </figure>
            <div className="tale">
              <p className="tag"><b>Mohawk Valley</b><span>Second quarter of 2027, tentative</span></p>
              <h3>High blood pressure is more common here than in any other region.</h3>
              <p className="big"><strong>36.0%</strong><span>of adults have high blood pressure.</span></p>
              <p>It can harm the heart for years before anyone feels it. More than 1 in 5 people here are 65 or older, and five of the six counties are short of doctors.</p>
              <p className="todo"><b>What we bring</b>Health Access Day brings early screening by licensed providers to the places neighbors already go.</p>
              <p className="act"><a className="btn" href="#day-form" data-region="Mohawk Valley">Request a visit</a><a className="txt" href={to('health-access-day')}>See Health Access Day</a></p>
            </div>
          </div>
          <div id="region-north-country" role="tabpanel" aria-labelledby="t-region-north-country" hidden>
            <figure>
              <img src={asset('img/r-north-country.webp')} alt="A lake in the Adirondacks" width="1024" height="683" loading="lazy" />
              <figcaption>A lake in the Adirondacks</figcaption>
            </figure>
            <div className="tale">
              <p className="tag"><b>North Country</b><span>Second quarter of 2027, tentative</span></p>
              <h3>Fewer doctors per person than any other region.</h3>
              <p className="big"><strong>1,652</strong><span>people for each primary care doctor, across seven counties.</span></p>
              <p>In Hamilton County, 1 in 3 people is 65 or older. The region also trained 34 fewer nurses in 2024 than in 2020.</p>
              <p className="todo"><b>What we bring</b>Licensed providers from anywhere in New York can see patients here through Bring Your Own Platform.</p>
              <p className="act"><a className="btn" href="#day-form" data-region="North Country">Request a visit</a><a className="txt" href={to('health-access', 'byop')}>See Bring Your Own Platform</a></p>
            </div>
          </div>
          <div id="region-capital-region" role="tabpanel" aria-labelledby="t-region-capital-region" hidden>
            <figure>
              <img src={asset('img/r-capital-region.webp')} alt="The State Capitol, Albany" width="1024" height="683" loading="lazy" />
              <figcaption>The State Capitol, Albany</figcaption>
            </figure>
            <div className="tale">
              <p className="tag"><b>Capital Region</b><span>First quarter of 2027, tentative</span></p>
              <h3>An older region with fewer doctors to go around.</h3>
              <p className="big"><strong>26%</strong><span>of people in Columbia County are 65 or older.</span></p>
              <p>Six of the eight counties have fewer doctors for their people than the state does. Greene County has 3,700 people for each one.</p>
              <p className="todo"><b>What we bring</b>Health Access Day brings screenings and health education close to home, so an older neighbor can skip the long drive.</p>
              <p className="act"><a className="btn" href="#day-form" data-region="Capital Region">Request a visit</a><a className="txt" href={to('health-access-day')}>See Health Access Day</a></p>
            </div>
          </div>
          <div id="region-mid-hudson" role="tabpanel" aria-labelledby="t-region-mid-hudson" hidden>
            <figure>
              <img src={asset('img/r-mid-hudson.webp')} alt="Bear Mountain Bridge, Hudson River" width="1024" height="683" loading="lazy" />
              <figcaption>Bear Mountain Bridge, Hudson River</figcaption>
            </figure>
            <div className="tale">
              <p className="tag"><b>Mid-Hudson</b><span>Fourth quarter of 2027, tentative</span></p>
              <h3>Sullivan needs doctors. Rockland needs care in more languages.</h3>
              <p className="big"><strong>1 in 5</strong><span>people in Rockland County speak limited English.</span></p>
              <p>To the northwest, Sullivan County has 3,980 people for each doctor. One region holds two very different needs.</p>
              <p className="todo"><b>What we bring</b>Health Access Day brings interpreters. A Health Equity Hub brings the provider.</p>
              <p className="act"><a className="btn" href="#day-form" data-region="Mid-Hudson">Request a visit</a><a className="txt" href={to('health-access-day')}>See Health Access Day</a></p>
            </div>
          </div>
          <div id="region-new-york-city" role="tabpanel" aria-labelledby="t-region-new-york-city" hidden>
            <figure>
              <img src={asset('img/r-new-york-city.webp')} alt="Queensboro Bridge" width="1024" height="683" loading="lazy" />
              <figcaption>Queensboro Bridge</figcaption>
            </figure>
            <div className="tale">
              <p className="tag"><b>New York City</b><span>Fourth quarter of 2027, tentative</span></p>
              <h3>The doctor may be near and still out of reach.</h3>
              <p className="big"><strong>698,000</strong><span>adults have no reliable way to get to an appointment.</span></p>
              <p>The city also has the most poverty and the most diabetes, and the Bronx leads the state on all three. In Queens, 28 of every 100 people speak limited English.</p>
              <p className="todo"><b>What we bring</b>The Primary Care Access Program covers a doctor for the year and helps with transportation.</p>
              <p className="act"><a className="btn" href="#day-form" data-region="New York City">Request a visit</a><a className="txt" href={to('primary-care')}>See Primary Care Access Program</a></p>
            </div>
          </div>
          <div id="region-long-island" role="tabpanel" aria-labelledby="t-region-long-island" hidden>
            <figure>
              <img src={asset('img/r-long-island.webp')} alt="Montauk Point" width="1024" height="683" loading="lazy" />
              <figcaption>Montauk Point</figcaption>
            </figure>
            <div className="tale">
              <p className="tag"><b>Long Island</b><span>Fourth quarter of 2027, tentative</span></p>
              <h3>Care thins out as you drive east.</h3>
              <p className="big"><strong>1,380</strong><span>people for each primary care doctor in Suffolk County. Next door in Nassau County, it is 720.</span></p>
              <p>More than 293,000 people on the island speak limited English. For them, care has to be close, and it has to be understood.</p>
              <p className="todo"><b>What we bring</b>Health Access Day brings interpreters and health education in words people know.</p>
              <p className="act"><a className="btn" href="#day-form" data-region="Long Island">Request a visit</a><a className="txt" href={to('health-access-day')}>See Health Access Day</a></p>
            </div>
          </div>
        </div>
      </div>
      <div className="year" id="day-schedule">
        <div className="intro">
          <h2>All ten regions, by the end of 2027.</h2>
          <p className="lead">This schedule is tentative. We will set each date and place with the community that hosts it.</p>
        </div>
        <ol className="qs">
          <li style={{"--n": 1} as CSSProperties}><h3>First quarter<small>January to March</small></h3><ul>
              <li><a href="#region-capital-region"><img src={asset('img/r-capital-region-m.webp')} alt="" width="700" height="467" loading="lazy" /><b>Capital Region</b></a></li>
            </ul></li>
          <li style={{"--n": 3} as CSSProperties}><h3>Second quarter<small>April to June</small></h3><ul>
              <li><a href="#region-mohawk-valley"><img src={asset('img/r-mohawk-valley-m.webp')} alt="" width="700" height="467" loading="lazy" /><b>Mohawk Valley</b></a></li>
              <li><a href="#region-north-country"><img src={asset('img/r-north-country-m.webp')} alt="" width="700" height="467" loading="lazy" /><b>North Country</b></a></li>
              <li><a href="#region-central-new-york"><img src={asset('img/r-central-new-york-m.webp')} alt="" width="700" height="467" loading="lazy" /><b>Central New York</b></a></li>
            </ul></li>
          <li style={{"--n": 3} as CSSProperties}><h3>Third quarter<small>July to September</small></h3><ul>
              <li><a href="#region-southern-tier"><img src={asset('img/r-southern-tier-m.webp')} alt="" width="700" height="467" loading="lazy" /><b>Southern Tier</b></a></li>
              <li><a href="#region-finger-lakes"><img src={asset('img/r-finger-lakes-m.webp')} alt="" width="700" height="467" loading="lazy" /><b>Finger Lakes</b></a></li>
              <li><a href="#region-western-new-york"><img src={asset('img/r-western-new-york-m.webp')} alt="" width="700" height="467" loading="lazy" /><b>Western New York</b></a></li>
            </ul></li>
          <li style={{"--n": 3} as CSSProperties}><h3>Fourth quarter<small>October to December</small></h3><ul>
              <li><a href="#region-mid-hudson"><img src={asset('img/r-mid-hudson-m.webp')} alt="" width="700" height="467" loading="lazy" /><b>Mid-Hudson</b></a></li>
              <li><a href="#region-new-york-city"><img src={asset('img/r-new-york-city-m.webp')} alt="" width="700" height="467" loading="lazy" /><b>New York City</b></a></li>
              <li><a href="#region-long-island"><img src={asset('img/r-long-island-m.webp')} alt="" width="700" height="467" loading="lazy" /><b>Long Island</b></a></li>
            </ul></li>
        </ol>
      </div>
      <div className="two film-side" id="regions-film">
        <div>
          <h2>See the plan in 36 seconds.</h2>
          <p className="lead">The need is different in each region, so each day is too.</p>
        </div>
        <Film id="regions" title="Health Access Day in all ten regions of New York" length="36 sec" />
      </div>
      <p className="fine">{"Doctors: County Health Rankings, September 2025, using 2022 counts; a region is its total people divided by its total primary care physicians. Age, poverty, language and internet: U.S. Census Bureau, 2020 to 2024. Rides and blood pressure: CDC PLACES, 2025 release, estimates for 2023. Nurses: "}<a rel="noopener noreferrer" href="https://www.chwsny.org/wp-content/uploads/2026/03/NY-RN-Education-Report-FINAL.pdf">Center for Health Workforce Studies, University at Albany</a>, March 2026. Land heights: U.S. Geological Survey.</p>
    </section>
    <section className="band  walls" id="day-why">
      <h2>Why one day matters.</h2>
      <p className="lead">People do not skip care for one reason. Each of these can stop a person at the door, so the day is planned around all of them.</p>
      <ol className="wall">
        <li><h3><button type="button" aria-expanded="true" aria-controls="day-why-0">No ride</button></h3><div className="face" id="day-why-0">
            <img src={asset('img/p-3d-ride.webp')} srcSet={asset('img/p-3d-ride-m.webp 800w, img/p-3d-ride.webp 1200w')} sizes="(max-width: 819px) 60vw, 1200px" alt="A person waits at a bus stop. The clinic is far down an empty road" width="1200" height="900" loading="lazy" />
            <div>
              <p className="n">1.3 million adults</p>
              <p>in New York do not have a reliable way to get where they need to go. More than half of them live in New York City.</p>
              <p className="todo"><b>What the day does</b>The day comes to a library, a community center or a street you already know.</p>
              <a className="btn" href="#day-form">Request a Health Access Day</a>
              <small>CDC PLACES, 2025 release. Estimate for 2023.</small>
            </div>
          </div></li>
        <li><h3><button type="button" aria-expanded="false" aria-controls="day-why-1">No doctor nearby</button></h3><div className="face" id="day-why-1" hidden>
            <img src={asset('img/p-3d-doctor.webp')} srcSet={asset('img/p-3d-doctor-m.webp 800w, img/p-3d-doctor.webp 1200w')} sizes="(max-width: 819px) 60vw, 1200px" alt="A crowd of neighbors, and one doctor in front of them" width="1200" height="900" loading="lazy" />
            <div>
              <p className="n">9,830 people for one doctor</p>
              <p>That is Orleans County, in rural New York. Across the state, each primary care doctor has about 1,210 people.</p>
              <p className="todo"><b>What the day does</b>Licensed providers come to the neighborhood, so a first conversation does not depend on where a clinic is.</p>
              <a className="btn" href="#day-form">Request a Health Access Day</a>
              <small>County Health Rankings, September 2025. Counts physicians, not nurse practitioners.</small>
            </div>
          </div></li>
        <li><h3><button type="button" aria-expanded="false" aria-controls="day-why-2">Long waits</button></h3><div className="face" id="day-why-2" hidden>
            <img src={asset('img/p-3d-wait.webp')} srcSet={asset('img/p-3d-wait-m.webp 800w, img/p-3d-wait.webp 1200w')} sizes="(max-width: 819px) 60vw, 1200px" alt="People sit in a row under a very large clock" width="1200" height="900" loading="lazy" />
            <div>
              <p className="n">62 of every 100 people</p>
              <p>on Medicare who looked for a new primary care provider did not get a first visit within two weeks. Waiting is harder when you are older or already ill.</p>
              <p className="todo"><b>What the day does</b>A screening can happen that day. No one has to wait weeks for a first answer.</p>
              <a className="btn" href="#day-form">Request a Health Access Day</a>
              <small>Nationwide. Medicare Payment Advisory Commission, March 2026, reported by MGMA, July 2026.</small>
            </div>
          </div></li>
        <li><h3><button type="button" aria-expanded="false" aria-controls="day-why-3">The cost</button></h3><div className="face" id="day-why-3" hidden>
            <img src={asset('img/p-3d-cost.webp')} srcSet={asset('img/p-3d-cost-m.webp 800w, img/p-3d-cost.webp 1200w')} sizes="(max-width: 819px) 60vw, 1200px" alt="A person looks up at a bill taller than they are" width="1200" height="900" loading="lazy" />
            <div>
              <p className="n">38 of every 100 adults</p>
              <p>with family income under $25,000 skipped care in 2025 because of the price. A problem left alone can end in an emergency visit, at about $1,200. A primary care visit costs about $300.</p>
              <p className="todo"><b>What the day does</b>A problem found early can be treated before it becomes an emergency. We also explain the programs that help with cost.</p>
              <a className="btn" href="#day-form">Request a Health Access Day</a>
              <small>Federal Reserve, May 2026; New York Health Foundation and Primary Care Development Corporation, 2026.</small>
            </div>
          </div></li>
        <li><h3><button type="button" aria-expanded="false" aria-controls="day-why-4">Language and health terms</button></h3><div className="face" id="day-why-4" hidden>
            <img src={asset('img/p-3d-words.webp')} srcSet={asset('img/p-3d-words-m.webp 800w, img/p-3d-words.webp 1200w')} sizes="(max-width: 819px) 60vw, 1200px" alt="Two people do not understand what a provider says" width="1200" height="900" loading="lazy" />
            <div>
              <p className="n">2.55 million New Yorkers</p>
              <p>do not speak English very well. Nationwide, 28 of every 100 working-age adults read at the lowest level, so a label or a form can stop care too.</p>
              <p className="todo"><b>What the day does</b>Interpreters and health education in plain words, so a person can ask, understand and decide.</p>
              <a className="btn" href="#day-form">Request a Health Access Day</a>
              <small>U.S. Census Bureau, 2020 to 2024; National Center for Education Statistics, 2023.</small>
            </div>
          </div></li>
        <li><h3><button type="button" aria-expanded="false" aria-controls="day-why-5">Aging and chronic illness</button></h3><div className="face" id="day-why-5" hidden>
            <img src={asset('img/p-3d-chronic.webp')} srcSet={asset('img/p-3d-chronic-m.webp 800w, img/p-3d-chronic.webp 1200w')} sizes="(max-width: 819px) 60vw, 1200px" alt="A weekly pill box, half open" width="1200" height="900" loading="lazy" />
            <div>
              <p className="n">More than 4 in 10 adults</p>
              <p>in New York live with a chronic disease. It causes 6 of every 10 deaths. High blood pressure can be found early, with a simple check.</p>
              <p className="todo"><b>What the day does</b>Licensed providers check for problems such as high blood pressure while they are still small.</p>
              <a className="btn" href="#day-form">Request a Health Access Day</a>
              <small>New York Health Foundation and Primary Care Development Corporation, 2026.</small>
            </div>
          </div></li>
        <li><h3><button type="button" aria-expanded="false" aria-controls="day-why-6">No connection</button></h3><div className="face" id="day-why-6" hidden>
            <img src={asset('img/p-3d-connect.webp')} srcSet={asset('img/p-3d-connect-m.webp 800w, img/p-3d-connect.webp 1200w')} sizes="(max-width: 819px) 60vw, 1200px" alt="A person sits at a laptop that cannot connect" width="1200" height="900" loading="lazy" />
            <div>
              <p className="n">1 in 4 rural homes</p>
              <p>does not have fast internet, so a video visit from home may not work.</p>
              <p className="todo"><b>What the day does</b>People meet face to face. No screen, account or fast internet is needed.</p>
              <a className="btn" href="#day-form">Request a Health Access Day</a>
              <small>New York Health Foundation and Primary Care Development Corporation, 2026.</small>
            </div>
          </div></li>
      </ol>
    </section>
    <section className="spread white">
      <div className="say">
        <h2>Going to people works when someone follows up.</h2>
        <p>A mobile clinic in a rural area short of doctors checked blood pressure 589 times. 6 in 10 readings were too high.</p>
        <blockquote>“All abnormal tests resulted in either a medication adjustment, scheduled follow-up at future mobile clinic, or referral to a provider.”</blockquote>
        <p className="todo"><b>Why it matters</b>A screening is the start. What counts is the next step for every person whose result needs one.</p>
        <p className="by">{"From a pharmacist-led mobile clinic, reported in the International Journal of Environmental Research and Public Health, May 2026. "}<a rel="noopener noreferrer" href="https://pmc.ncbi.nlm.nih.gov/articles/PMC13207266/">Read the study</a>.</p>
      </div>
      <figure>
        <img src={asset('img/p-day.webp')} srcSet={asset('img/p-day-m.webp 800w, img/p-day.webp 1200w')} sizes="(max-width: 819px) 60vw, 1200px" alt="A doctor checks a young man’s blood pressure" width="1200" height="900" loading="lazy" />
      </figure>
    </section>
    <section className="band ice" id="day-form">
      <div className="join">
        <div>
          <h2>It starts when someone asks.</h2>
          <ol className="steps down">
            <li><b>Ask</b><p>A library, a county, a clinic or a neighbor.</p></li>
            <li><b>Plan</b><p>We match the day to your county’s health plan, then agree the place and date with you.</p></li>
            <li><b>Open</b><p>Neighbors learn, ask and get screened.</p></li>
          </ol>
        </div>
        <ContactForm
          id="day"
          title="Request a Health Access Day."
          button="Submit request"
          who={["Individual or family","Community organization","Licensed provider or health organization","County, state, or public agency","University or researcher","Foundation or funder","Corporate organization","Other"]}
          fields={[["place","City, county or ZIP Code","line"],["message","What does your community need most?","text"]]}
        />
      </div>
    </section>
  </>);
}
