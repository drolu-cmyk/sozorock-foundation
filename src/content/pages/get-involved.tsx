import {asset, to} from '@/lib/site';
import {ContactForm} from '@/components/ContactForm';

export default function GetInvolved() {
  return (<>
    <section className="hero flat blue">
      <div className="say">
        <nav className="crumbs" aria-label="Breadcrumb"><ol><li><a href={to('home')}>Home</a></li><li aria-current="page">Get involved</li></ol></nav>
        <h1>Open a door with us.</h1>
        <p>Bring a room, a project, a question or a gift. Someone is waiting on the other side of it.</p>
        <p className="act cta"><a className="btn" href="#partner-form">Contact us</a></p>
      </div>
      <div className="side">
        <img loading="lazy" src={asset('img/p-kitchen.webp')} srcSet={asset('img/p-kitchen-m.webp 800w, img/p-kitchen.webp 1200w')} sizes="(max-width: 819px) 60vw, 1200px" alt="A family of three generations around a kitchen table" width="1200" height="900" />
      </div>
    </section>
    <section className="band" id="partner-ways">
      <h2>I am a…</h2>
      <div className="pick who" role="group" aria-label="Who you are">
        <button type="button" data-way="0" aria-pressed="true">Library or community group</button>
        <button type="button" data-way="1" aria-pressed="false">Licensed provider</button>
        <button type="button" data-way="2" aria-pressed="false">County or public agency</button>
        <button type="button" data-way="3" aria-pressed="false">University or employer</button>
        <button type="button" data-way="4" aria-pressed="false">Event host</button>
        <button type="button" data-way="5" aria-pressed="false">Technology partner</button>
        <button type="button" data-way="6" aria-pressed="false">Funder</button>
      </div>
      <div className="way" aria-live="polite">
        <div className="hub">
          <img src={asset('img/p-family.webp')} srcSet={asset('img/p-family-m.webp 800w, img/p-family.webp 1200w')} sizes="(max-width: 819px) 60vw, 1200px" alt="" width="1200" height="900" loading="lazy" />
          <div>
            <h3>Your quiet room could be someone’s way to a doctor.</h3>
            <p className="lead">People trust your building. Many of them still have no private place, or no broadband, for a telehealth visit.</p>
            <p className="tag"><b>What you get</b></p>
            <ul className="gets">
              <li>A private room, a SozoRock secure tablet and secure Wi-Fi for visits</li>
              <li>A Health Access Day with licensed providers</li>
              <li>Help to set up the room and tell your neighbors</li>
            </ul>
            <p className="act"><a className="btn" href="#partner-form" data-area="Health Equity Hub">Host a hub</a></p>
          </div>
        </div>
        <div className="hub" hidden>
          <img src={asset('img/p-consult.webp')} srcSet={asset('img/p-consult-m.webp 800w, img/p-consult.webp 1200w')} sizes="(max-width: 819px) 60vw, 1200px" alt="" width="1200" height="900" loading="lazy" />
          <div>
            <h3>Bring Your Own Platform.</h3>
            <p className="lead">Patients in rural and underserved communities go without care when the drive is long or the home connection is weak.</p>
            <p className="tag"><b>What you get</b></p>
            <ul className="gets">
              <li>A private room, a SozoRock secure tablet and secure Wi-Fi close to your patient</li>
              <li>No cost to you, and your own telehealth platform</li>
              <li>Records and clinical decisions that stay with you</li>
            </ul>
            <p className="act"><a className="btn" href="#partner-form" data-area="Join as a licensed provider">Join as a provider</a></p>
          </div>
        </div>
        <div className="hub" hidden>
          <img src={asset('img/p-river.webp')} srcSet={asset('img/p-river-m.webp 800w, img/p-river.webp 1200w')} sizes="(max-width: 819px) 60vw, 1200px" alt="" width="1200" height="900" loading="lazy" />
          <div>
            <h3>Turn the data you hold into care people can reach.</h3>
            <p className="lead">Your health assessment and improvement plan have to meet the New York State Prevention Agenda, often with a small staff and shifting aid.</p>
            <p className="tag"><b>What you get</b></p>
            <ul className="gets">
              <li>Free county data for your assessment, plan and grant applications</li>
              <li>A Health Access Day matched to your priorities</li>
              <li>Totals you can plan with, and no one identified</li>
            </ul>
            <p className="act"><a className="btn" href="#partner-form" data-area="County planning">Plan with us</a></p>
          </div>
        </div>
        <div className="hub" hidden>
          <img src={asset('img/p-nurses.webp')} srcSet={asset('img/p-nurses-m.webp 800w, img/p-nurses.webp 1200w')} sizes="(max-width: 819px) 60vw, 1200px" alt="" width="1200" height="900" loading="lazy" />
          <div>
            <h3>Put real projects in capable hands.</h3>
            <p className="lead">Graduates need experience, and you need work done. One project can answer both.</p>
            <p className="tag"><b>What you get</b></p>
            <ul className="gets">
              <li>Real projects for your cohort or your team</li>
              <li>{"A say in the "}<a href={to('workforce', 'nurse-pathway')}>student nurse pathway</a></li>
              <li>Mentors and written feedback every week</li>
              <li>Finished work you can judge for yourself</li>
            </ul>
            <p className="act"><a className="btn" href="#partner-form" data-area="Host a cohort or share a project">Share a project</a></p>
          </div>
        </div>
        <div className="hub" hidden>
          <img src={asset('img/p-forum.webp')} srcSet={asset('img/p-forum-m.webp 800w, img/p-forum.webp 1200w')} sizes="(max-width: 819px) 60vw, 1200px" alt="" width="1200" height="900" loading="lazy" />
          <div>
            <h3>You bring the question. We bring the format.</h3>
            <p className="lead">Decisions about care and AI reach your community before your community is asked.</p>
            <p className="tag"><b>What you get</b></p>
            <ul className="gets">
              <li>A Fireside, a Working Roundtable or a Who Decides? Forum</li>
              <li>Residents and leaders in the same room</li>
              <li>A published record of what the room recommends</li>
            </ul>
            <p className="act"><a className="btn" href="#partner-form" data-area="Host an event">Host an event</a></p>
          </div>
        </div>
        <div className="hub" hidden>
          <img src={asset('img/p-visit.webp')} srcSet={asset('img/p-visit-m.webp 800w, img/p-visit.webp 1200w')} sizes="(max-width: 819px) 60vw, 1200px" alt="" width="1200" height="900" loading="lazy" />
          <div>
            <h3>Put your technology where it opens doors.</h3>
            <p className="lead">Good tools often stop short of the places that need them most.</p>
            <p className="tag"><b>What you get</b></p>
            <ul className="gets">
              <li>Libraries, clinics and classes ready to use them</li>
              <li>Devices, connectivity, cloud or expertise, for one shared project</li>
              <li>Roles, scope and data agreed in writing</li>
            </ul>
            <p className="act"><a className="btn" href="#partner-form" data-area="Technology">Share technology</a></p>
          </div>
        </div>
        <div className="hub" hidden>
          <img src={asset('img/p-funder.webp')} srcSet={asset('img/p-funder-m.webp 800w, img/p-funder.webp 1200w')} sizes="(max-width: 819px) 60vw, 1200px" alt="" width="1200" height="900" loading="lazy" />
          <div>
            <h3>Fund the door. See who walks through it.</h3>
            <p className="lead">You answer for where the money went and what changed.</p>
            <p className="tag"><b>What you get</b></p>
            <ul className="gets">
              <li>{"The need in your market, in the same measures for "}<a href={to('health-access-day', 'day-regions')}>all ten regions of New York</a></li>
              <li>One clear purpose, and reports at months 3, 6, 9 and 12 of a primary care year</li>
              <li>Findings published free, so what you fund helps the next county too</li>
            </ul>
            <p className="act"><a className="btn" href={to('support')}>See what a gift does</a></p>
          </div>
        </div>
      </div>
    </section>
    <section className="band navy" id="your-region">
      <h2>Which part of New York do you serve?</h2>
      <p className="lead">Our 2027 schedule brings a Health Access Day to every region. Choose yours to see its sharpest need and the program that answers it.</p>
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
    <section className="band ice" id="partner-form">
      <div className="join">
        <div>
          <h2>Clear from the first conversation.</h2>
          <ol className="steps down">
            <li><b>Talk</b><p>Tell us the problem and what you can bring. A few lines are enough.</p></li>
            <li><b>Plan</b><p>We agree who does what, and how people’s privacy is kept.</p></li>
            <li><b>Deliver</b><p>We run the work together.</p></li>
            <li><b>Publish</b><p>We share the results, with your consent.</p></li>
          </ol>
        </div>
        <ContactForm
          id="build"
          title="Start a conversation."
          button="Send message"
          who={["Individual or family","Community organization","Licensed provider or health organization","County, state, or public agency","University or researcher","Foundation or funder","Corporate organization","Other"]}
          fields={[["area","I am interested in",["Health Equity Hub","Health Access Day","Join as a licensed provider","County planning","Host a cohort or share a project","Host an event","SozoRock AI Lab","Research","Technology","Fund a program","Something else"]],["message","What would you like to build?","text"]]}
        />
      </div>
    </section>
  </>);
}
