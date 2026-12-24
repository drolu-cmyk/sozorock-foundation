import {asset, to} from '@/lib/site';
import {Figures} from '@/components/Figures';

export default function HealthAccess() {
  return (<>
    <section className="hero white shot">
      <div className="say">
        <nav className="crumbs" aria-label="Breadcrumb">
          <ol>
            <li><a href={to('home')}>Home</a></li>
            <li><a href={to('work')}>Our work</a></li>
            <li aria-current="page">SozoRock<sup className="r">®</sup>{" Health"}</li>
          </ol>
        </nav>
        <h1>Care, close to home.</h1>
        <p>1 in 4 New Yorkers live where primary care is in short supply, so many people wait or go without. We bring care to places they already trust.</p>
        <p className="act cta"><a className="btn" href="#hubs">See how it works</a></p>
        <p className="by">HRSA, September 2026; Census ACS 2024. All care is delivered by licensed providers.</p>
      </div>
      <figure>
        <img loading="lazy" src={asset('img/h-health.webp')} srcSet={asset('img/h-health-m.webp 800w, img/h-health.webp 1500w')} sizes="(max-width: 819px) 100vw, 55vw" alt="A nurse checks a woman’s blood pressure on her sofa at home" width="1500" height="1500" />
      </figure>
    </section>
    <section className="band  walls" id="barriers">
      <h2>What keeps people from care?</h2>
      <p className="lead">Rural communities, older adults and underserved neighborhoods meet these barriers every day. Choose one to see what we do about it.</p>
      <ol className="wall">
        <li><h3><button type="button" aria-expanded="true" aria-controls="barriers-0">No doctor nearby</button></h3><div className="face" id="barriers-0">
            <img src={asset('img/p-3d-doctor.webp')} srcSet={asset('img/p-3d-doctor-m.webp 800w, img/p-3d-doctor.webp 1200w')} sizes="(max-width: 819px) 60vw, 1200px" alt="A crowd of neighbors, and one doctor in front of them" width="1200" height="900" loading="lazy" />
            <div>
              <p className="n">9,830 people for one doctor</p>
              <p>That is Orleans County, in rural New York. Across the state, each primary care doctor has about 1,210 people.</p>
              <p className="todo"><b>What we do</b>Health Equity Hubs bring a licensed provider to a private room nearby, on a SozoRock secure tablet.</p>
              <a className="btn" href="#hubs">See Health Equity Hubs</a>
              <small>County Health Rankings, September 2025. Counts physicians, not nurse practitioners.</small>
            </div>
          </div></li>
        <li><h3><button type="button" aria-expanded="false" aria-controls="barriers-1">Too few nurses</button></h3><div className="face" id="barriers-1" hidden>
            <img src={asset('img/p-3d-staff.webp')} srcSet={asset('img/p-3d-staff-m.webp 800w, img/p-3d-staff.webp 1200w')} sizes="(max-width: 819px) 60vw, 1200px" alt="Eight teaching posts. Seven have a nurse educator and one is empty" width="1200" height="900" loading="lazy" />
            <div>
              <p className="n">1 in 8 teaching jobs empty</p>
              <p>Nursing programs in New York are short of teachers, and more than half of those surveyed turned qualified people away in 2025. Rural communities hold 16 of every 100 New Yorkers, but fewer than 12 of every 100 registered nurses.</p>
              <p className="todo"><b>What we do</b>Workforce Capacity invites nursing programs and rural care sites to open places where student nurses can learn.</p>
              <a className="btn" href={to('workforce', 'nurse-pathway')}>See the student nurse pathway</a>
              <small>Center for Health Workforce Studies, University at Albany, March 2026.</small>
            </div>
          </div></li>
        <li><h3><button type="button" aria-expanded="false" aria-controls="barriers-2">Long waits</button></h3><div className="face" id="barriers-2" hidden>
            <img src={asset('img/p-3d-wait.webp')} srcSet={asset('img/p-3d-wait-m.webp 800w, img/p-3d-wait.webp 1200w')} sizes="(max-width: 819px) 60vw, 1200px" alt="People sit in a row under a very large clock" width="1200" height="900" loading="lazy" />
            <div>
              <p className="n">62 of every 100 people</p>
              <p>on Medicare who looked for a new primary care provider did not get a first visit within two weeks. Waiting is harder when you are older or already ill.</p>
              <p className="todo"><b>What we do</b>Licensed providers can see patients from anywhere in New York through our rooms, so an open hour in one county can help a patient in another.</p>
              <a className="btn" href="#byop">See Bring Your Own Platform</a>
              <small>Nationwide. Medicare Payment Advisory Commission, March 2026, reported by MGMA, July 2026.</small>
            </div>
          </div></li>
        <li><h3><button type="button" aria-expanded="false" aria-controls="barriers-3">No ride</button></h3><div className="face" id="barriers-3" hidden>
            <img src={asset('img/p-3d-ride.webp')} srcSet={asset('img/p-3d-ride-m.webp 800w, img/p-3d-ride.webp 1200w')} sizes="(max-width: 819px) 60vw, 1200px" alt="A person waits at a bus stop. The clinic is far down an empty road" width="1200" height="900" loading="lazy" />
            <div>
              <p className="n">1.3 million adults</p>
              <p>in New York do not have a reliable way to get where they need to go. More than half of them live in New York City.</p>
              <p className="todo"><b>What we do</b>Health Access Day comes to the neighborhood. The Primary Care Access Program helps with transportation all year.</p>
              <a className="btn" href={to('health-access-day')}>See Health Access Day</a>
              <small>CDC PLACES, 2025 release. Estimate for 2023.</small>
            </div>
          </div></li>
        <li><h3><button type="button" aria-expanded="false" aria-controls="barriers-4">The cost</button></h3><div className="face" id="barriers-4" hidden>
            <img src={asset('img/p-3d-cost.webp')} srcSet={asset('img/p-3d-cost-m.webp 800w, img/p-3d-cost.webp 1200w')} sizes="(max-width: 819px) 60vw, 1200px" alt="A person looks up at a bill taller than they are" width="1200" height="900" loading="lazy" />
            <div>
              <p className="n">38 of every 100 adults</p>
              <p>with family income under $25,000 skipped care in 2025 because of the price. A problem left alone can end in an emergency visit, at about $1,200. A primary care visit costs about $300.</p>
              <p className="todo"><b>What we do</b>The Primary Care Access Program gives a person with financial need a doctor for the whole year.</p>
              <a className="btn" href={to('primary-care')}>See Primary Care Access Program</a>
              <small>Federal Reserve, May 2026; New York Health Foundation and Primary Care Development Corporation, 2026.</small>
            </div>
          </div></li>
        <li><h3><button type="button" aria-expanded="false" aria-controls="barriers-5">No connection</button></h3><div className="face" id="barriers-5" hidden>
            <img src={asset('img/p-3d-connect.webp')} srcSet={asset('img/p-3d-connect-m.webp 800w, img/p-3d-connect.webp 1200w')} sizes="(max-width: 819px) 60vw, 1200px" alt="A person sits at a laptop that cannot connect" width="1200" height="900" loading="lazy" />
            <div>
              <p className="n">1 in 4 rural homes</p>
              <p>does not have fast internet, so a video visit from home may not work.</p>
              <p className="todo"><b>What we do</b>Every Health Equity Hub has a SozoRock secure tablet, secure Wi-Fi and a quiet room.</p>
              <a className="btn" href="#hubs">See Health Equity Hubs</a>
              <small>New York Health Foundation and Primary Care Development Corporation, 2026.</small>
            </div>
          </div></li>
        <li><h3><button type="button" aria-expanded="false" aria-controls="barriers-6">Language and health terms</button></h3><div className="face" id="barriers-6" hidden>
            <img src={asset('img/p-3d-words.webp')} srcSet={asset('img/p-3d-words-m.webp 800w, img/p-3d-words.webp 1200w')} sizes="(max-width: 819px) 60vw, 1200px" alt="Two people do not understand what a provider says" width="1200" height="900" loading="lazy" />
            <div>
              <p className="n">2.55 million New Yorkers</p>
              <p>do not speak English very well. Nationwide, 28 of every 100 working-age adults read at the lowest level, so a label or a form can stop care too.</p>
              <p className="todo"><b>What we do</b>Health Access Day brings interpretation and health education in plain words.</p>
              <a className="btn" href={to('health-access-day')}>See Health Access Day</a>
              <small>U.S. Census Bureau, 2020 to 2024; National Center for Education Statistics, 2023.</small>
            </div>
          </div></li>
        <li><h3><button type="button" aria-expanded="false" aria-controls="barriers-7">Aging and chronic illness</button></h3><div className="face" id="barriers-7" hidden>
            <img src={asset('img/p-3d-chronic.webp')} srcSet={asset('img/p-3d-chronic-m.webp 800w, img/p-3d-chronic.webp 1200w')} sizes="(max-width: 819px) 60vw, 1200px" alt="A weekly pill box, half open" width="1200" height="900" loading="lazy" />
            <div>
              <p className="n">More than 4 in 10 adults</p>
              <p>in New York live with a chronic disease. It causes 6 of every 10 deaths. High blood pressure can be found early, with a simple check.</p>
              <p className="todo"><b>What we do</b>Health Access Day offers screenings by licensed providers, so a problem is found while it is still small.</p>
              <a className="btn" href={to('health-access-day')}>See Health Access Day</a>
              <small>New York Health Foundation and Primary Care Development Corporation, 2026.</small>
            </div>
          </div></li>
      </ol>
    </section>
    <section className="band" id="hubs">
      <p className="tag"><b>Health Equity Initiative</b></p>
      <h2>Your next doctor’s visit could be at your library.</h2>
      <p className="lead">{"The Health Equity Initiative helps in three ways: a private room for a telehealth visit, a doctor for the whole year, and a day of screenings and plain answers. Libraries want to help: in a "}<a rel="noopener noreferrer" href="https://pmc.ncbi.nlm.nih.gov/articles/PMC12604070/">survey of 53 New York libraries</a>, more than 9 in 10 said a library is a good home for a telehealth hub.</p>
      <div className="hub">
        <img src={asset('img/p-library.webp')} srcSet={asset('img/p-library-m.webp 800w, img/p-library.webp 1200w')} sizes="(max-width: 819px) 60vw, 1200px" alt="Armchairs and tables between the shelves of a public library" width="1200" height="900" loading="lazy" />
        <div>
          <small>When care is too far</small>
          <h3>Health Equity Hubs</h3>
          <p className="lead">Reserve a private room close to home. A SozoRock secure tablet and secure Wi-Fi are ready. Your own provider is on the other side, and your record stays with them.</p>
          <dl className="rows down">
            <div><dt>Library Hub</dt><dd>Reserve a room in a public library.</dd></div>
            <div><dt>Community Hub</dt><dd>Join at scheduled events near you.</dd></div>
            <div><dt>Home Hub</dt><dd>Help to connect from home. Register your interest.</dd></div>
          </dl>
          <p className="act"><a rel="noopener noreferrer" className="btn" href="https://health.sozorockfoundation.org/work#hubs">See how the hubs work</a></p>
        </div>
      </div>
      <ul className="tiles halves">
        <li><a className="tile photo" href={to('primary-care')}><img src={asset('img/p-doctor.webp')} srcSet={asset('img/p-doctor-m.webp 800w, img/p-doctor.webp 1200w')} sizes="(max-width: 819px) 60vw, 1200px" alt="" width="1200" height="900" loading="lazy" /><span className="tt"><small>When care costs too much</small><b>Primary Care Access Program</b><span>A doctor for the whole year, for New Yorkers with a chronic condition and financial need.</span></span></a></li>
        <li><a className="tile photo" href={to('health-access-day')}><img src={asset('img/p-signing.webp')} srcSet={asset('img/p-signing-m.webp 800w, img/p-signing.webp 1200w')} sizes="(max-width: 819px) 60vw, 1200px" alt="" width="1200" height="900" loading="lazy" /><span className="tt"><small>When care is hard to understand</small><b>Health Access Day</b><span>Plain answers, your own language and screenings, in one day, in your neighborhood.</span></span></a></li>
      </ul>
    </section>
    <section className="byop blue" id="byop">
      <div className="top">
        <div><p className="tag"><b>For licensed providers</b></p><h2>Bring Your Own Platform.</h2></div>
        <p className="lead">Your patient lacks a quiet room or good Wi-Fi. You have the skill and the telehealth platform. We put the two together, at no cost to you.</p>
      </div>
      <div className="meet">
        <div>
          <img src={asset('img/p-3d-bring1.webp')} srcSet={asset('img/p-3d-bring1-m.webp 800w, img/p-3d-bring1.webp 1200w')} sizes="(max-width: 819px) 60vw, 1200px" alt="A licensed provider at a desk with a screen" width="1200" height="900" loading="lazy" />
          <h3>You bring</h3>
          <p>Your license, your platform, your patient records and every clinical decision.</p>
        </div>
        <div>
          <img src={asset('img/p-3d-bring2.webp')} srcSet={asset('img/p-3d-bring2-m.webp 800w, img/p-3d-bring2.webp 1200w')} sizes="(max-width: 819px) 60vw, 1200px" alt="A patient in an armchair talks with the provider on a SozoRock secure tablet" width="1200" height="900" loading="lazy" />
          <h3>We bring</h3>
          <p>A private room in a trusted place, a SozoRock secure tablet and secure Wi-Fi.</p>
        </div>
      </div>
      <div className="ready">
        <div>
          <h3>What you need to take part</h3>
          <p>Six requirements, drawn from New York and federal rules on telehealth and privacy.</p>
        </div>
        <ul>
          <li><b>A current New York license</b>in a profession the state allows to use telehealth.</li>
          <li><b>A platform that protects health information</b>and meets the federal privacy law, HIPAA.</li>
          <li><b>Consent and identity checks</b>that you carry out and keep in your own records.</li>
          <li><b>Insurance for telehealth</b>as part of your malpractice cover.</li>
          <li><b>A plan for follow-up and emergencies</b>that fits where the patient is sitting.</li>
          <li><b>Nothing left behind.</b>No recording, and no patient record stored on our tablet.</li>
        </ul>
      </div>
      <p className="act cta"><a className="btn" href={to('get-involved', 'partner-form')} data-area="Join as a licensed provider">Join as a provider</a></p>
      <p className="fine"><a rel="noopener noreferrer" href="https://www.nysenate.gov/legislation/laws/PBH/2999-CC">New York Public Health Law, section 2999-cc</a>{"; "}<a rel="noopener noreferrer" href="https://www.hhs.gov/hipaa/for-professionals/special-topics/telehealth/index.html">U.S. Department of Health and Human Services, HIPAA and telehealth</a>.</p>
    </section>
    <section className="band navy" id="my-county">
      <div className="head">
        <h2>What is your county up against?</h2>
        <div className="pick" role="group" aria-label="What the map shows">
          <button type="button" data-m="0" aria-pressed="true">Diabetes</button>
          <button type="button" data-m="1" aria-pressed="false">No ride</button>
          <button type="button" data-m="2" aria-pressed="false">No insurance</button>
        </div>
      </div>
      <p className="why"><b>Why it matters</b>Every county plans from a community health assessment. This free local data gives that work a head start.</p>
      <div className="map">
        <div className="land">
          <svg id="ny" role="img" aria-label="Map of New York State by county. Choose a county from the list to read its figures." />
          <p className="scale"><span id="lo" /><i /><i /><i /><i /><i /><span id="hi" /></p>
        </div>
        <div className="told">
          <label htmlFor="pick-county">County</label>
          <select id="pick-county" />
          <div id="told-dots">
            <Figures of="sy-person" className="dt sy " viewBox="0 0 200 50" label="People in every 100" classes={[""]} at="0 0,10 0,20 0,30 0,40 0,50 0,60 0,70 0,80 0,90 0,100 0,110 0,120 0,130 0,140 0,150 0,160 0,170 0,180 0,190 0,0 10,10 10,20 10,30 10,40 10,50 10,60 10,70 10,80 10,90 10,100 10,110 10,120 10,130 10,140 10,150 10,160 10,170 10,180 10,190 10,0 20,10 20,20 20,30 20,40 20,50 20,60 20,70 20,80 20,90 20,100 20,110 20,120 20,130 20,140 20,150 20,160 20,170 20,180 20,190 20,0 30,10 30,20 30,30 30,40 30,50 30,60 30,70 30,80 30,90 30,100 30,110 30,120 30,130 30,140 30,150 30,160 30,170 30,180 30,190 30,0 40,10 40,20 40,30 40,40 40,50 40,60 40,70 40,80 40,90 40,100 40,110 40,120 40,130 40,140 40,150 40,160 40,170 40,180 40,190 40" />
          </div>
          <p id="told-say" role="status" />
          <p className="act"><a rel="noopener noreferrer" className="btn" id="told-link" href="https://health.sozorockfoundation.org/explore">Open the full county profile</a></p>
        </div>
      </div>
      <p className="fine">Adults, modeled estimates for 2023, rounded to whole people. CDC PLACES, 2025 release. “No ride” means a lack of reliable transportation in the past 12 months. “No insurance” covers ages 18 to 64. Figures describe communities, not individuals or program results.</p>
    </section>
    <section className="spark" id="spark-good" aria-label="Thank you, Walmart Spark Good">
      <img src={asset('img/spark-good.webp')} alt="Walmart Spark Good" width="954" height="420" loading="lazy" />
      <p>Thank you to Walmart Spark Good for supporting our work to bring care closer.</p>
    </section>
    <section className="band last blue">
      <div className="end">
        <h2>Find care near you.</h2>
        <p className="act cta"><a rel="noopener noreferrer" className="btn" href="https://health.sozorockfoundation.org">Visit SozoRock<sup className="r">®</sup>{" Health"}</a></p>
      </div>
    </section>
  </>);
}
