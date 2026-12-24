import {asset, to} from '@/lib/site';
import {ContactForm} from '@/components/ContactForm';

export default function Support() {
  return (<>
    <section className="hero flat white give">
      <div className="say">
        <nav className="crumbs" aria-label="Breadcrumb">
          <ol>
            <li><a href={to('home')}>Home</a></li>
            <li><a href={to('get-involved')}>Get involved</a></li>
            <li aria-current="page">Support our work</li>
          </ol>
        </nav>
        <h1>A doctor for a year changes what comes next.</h1>
        <p>$4,320 funds that year for one New Yorker: primary care, telehealth and help with transportation.</p>
        <div className="levels" role="group" aria-label="Gift levels, and how many people each one gives a year of care">
          <button data-n="1" aria-pressed="false">$5,000<span>1 person</span></button>
          <button data-n="2" aria-pressed="false">$10,000<span>2 people</span></button>
          <button data-n="5" aria-pressed="true">$25,000<span>5 people</span></button>
          <button data-n="11" aria-pressed="false">$50,000<span>11 people</span></button>
        </div>
        <p className="act cta"><a className="btn" href="#support-form">Contact us</a></p>
        <p className="by">Contributions are tax deductible. EIN 39-4736725.</p>
      </div>
      <div className="side">
        <img loading="lazy" id="gift" src={asset('img/p-3d-gift5.webp')} srcSet={asset('img/p-3d-gift5-m.webp 800w, img/p-3d-gift5.webp 1200w')} sizes="(max-width: 819px) 60vw, 1200px" alt="Five open doors, with a person walking through each one" width="1200" height="900" />
        <p id="gift-say" role="status" />
      </div>
    </section>
    <section className="band ice">
      <h2>Other doors you can open.</h2>
      <ul className="tiles fours">
        <li><a className="tile photo" href={to('workforce')}><img src={asset('img/p-mentor.webp')} srcSet={asset('img/p-mentor-m.webp 800w, img/p-mentor.webp 1200w')} sizes="(max-width: 819px) 60vw, 1200px" alt="" width="1200" height="900" loading="lazy" /><span className="tt"><b>Job-ready skills</b><span>Mentored learning on real projects.</span></span></a></li>
        <li><a className="tile photo" href={to('ai-society')}><img src={asset('img/p-hand.webp')} srcSet={asset('img/p-hand-m.webp 800w, img/p-hand.webp 1200w')} sizes="(max-width: 819px) 60vw, 1200px" alt="" width="1200" height="900" loading="lazy" /><span className="tt"><b>A public voice</b><span>People paid for their time, open rooms and published findings.</span></span></a></li>
        <li><a className="tile photo" href={to('research')}><img src={asset('img/p-land.webp')} srcSet={asset('img/p-land-m.webp 800w, img/p-land.webp 1200w')} sizes="(max-width: 819px) 60vw, 1200px" alt="" width="1200" height="900" loading="lazy" /><span className="tt"><b>Knowledge</b><span>Independent research and free data for every county.</span></span></a></li>
        <li><a className="tile photo" href={to('ai-lab', 'lab-teams')}><img src={asset('img/p-lab.webp')} srcSet={asset('img/p-lab-m.webp 800w, img/p-lab.webp 1200w')} sizes="(max-width: 819px) 60vw, 1200px" alt="" width="1200" height="900" loading="lazy" /><span className="tt"><b>AI for nonprofits</b><span>A 90-day program at no cost to them.</span></span></a></li>
      </ul>
    </section>
    <section className="band blue" id="support-form">
      <div className="join">
        <div>
          <h2>You see the results, and care stays independent.</h2>
          <ol className="steps down">
            <li><b>Funds first</b><p>A full year is funded before anyone enrolls.</p></li>
            <li><b>Regular reports</b><p>At months 3, 6, 9 and 12.</p></li>
            <li><b>Independent care</b><p>Funders never choose who joins or influence clinical decisions.</p></li>
            <li><b>Your choice</b><p>Renew after the first year, or not.</p></li>
          </ol>
          <p className="lead small">{"Want to start smaller? Round up everyday purchases through "}<a rel="noopener noreferrer" href="https://www.roundup.org/nonprofits/the-sozorock-foundation-ny-albany-p9q164l">RoundUp</a>.</p>
        </div>
        <ContactForm
          id="gift-form"
          title="Start a conversation."
          intro="Tell us what you have in mind, and we will plan it with you."
          button="Send message"
          who={["Individual or family","Community organization","Licensed provider or health organization","County, state, or public agency","University or researcher","Foundation or funder","Corporate organization","Other"]}
          fields={[["amount","What you have in mind",["Primary care","Job-ready skills","Public forums on AI","Research","AI for nonprofits","Technology or expertise","Not sure yet"]],["message","What matters most to you?","text"]]}
        />
      </div>
    </section>
  </>);
}
