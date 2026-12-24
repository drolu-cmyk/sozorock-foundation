import {asset, to} from '@/lib/site';
import {ContactForm} from '@/components/ContactForm';
import {Figures} from '@/components/Figures';

export default function AiSociety() {
  return (<>
    <section className="hero white shot">
      <div className="say">
        <nav className="crumbs" aria-label="Breadcrumb">
          <ol>
            <li><a href={to('home')}>Home</a></li>
            <li><a href={to('work')}>Our work</a></li>
            <li aria-current="page">{"AI & Society"}</li>
          </ol>
        </nav>
        <h1>Have a say when AI decides about you.</h1>
        <p>You apply for a job. A computer may read it first. We put you in the room with the leaders who decide how, then publish what you recommend.</p>
        <p className="act cta"><a className="btn" href="#ai-say">Submit a question</a></p>
      </div>
      <figure>
        <img loading="lazy" src={asset('img/h-society.webp')} srcSet={asset('img/h-society-m.webp 800w, img/h-society.webp 1500w')} sizes="(max-width: 819px) 100vw, 55vw" alt="People raise their hands in a full room" width="1500" height="1500" />
      </figure>
    </section>
    <section className="band ">
      <p className="tag"><b>Why it matters</b></p>
      <h2>More Americans are worried about AI than five years ago.</h2>
      <p className="lead">Each dark figure is one of every 100 adults who is more concerned than excited about AI in daily life. They need a place to be heard before the rules are set.</p>
      <div className="then">
        <div>
          <Figures of="sy-person" className="dt sy " viewBox="0 0 200 50" label="37 of every 100 Americans" classes={["on",""]} at="0 0 0 0,10 0 0 1,20 0 0 2,30 0 0 3,40 0 0 4,50 0 0 5,60 0 0 6,70 0 0 7,80 0 0 8,90 0 0 9,100 0 0 10,110 0 0 11,120 0 0 12,130 0 0 13,140 0 0 14,150 0 0 15,160 0 0 16,170 0 0 17,180 0 0 18,190 0 0 19,0 10 0 20,10 10 0 21,20 10 0 22,30 10 0 23,40 10 0 24,50 10 0 25,60 10 0 26,70 10 0 27,80 10 0 28,90 10 0 29,100 10 0 30,110 10 0 31,120 10 0 32,130 10 0 33,140 10 0 34,150 10 0 35,160 10 0 36,170 10 1,180 10 1,190 10 1,0 20 1,10 20 1,20 20 1,30 20 1,40 20 1,50 20 1,60 20 1,70 20 1,80 20 1,90 20 1,100 20 1,110 20 1,120 20 1,130 20 1,140 20 1,150 20 1,160 20 1,170 20 1,180 20 1,190 20 1,0 30 1,10 30 1,20 30 1,30 30 1,40 30 1,50 30 1,60 30 1,70 30 1,80 30 1,90 30 1,100 30 1,110 30 1,120 30 1,130 30 1,140 30 1,150 30 1,160 30 1,170 30 1,180 30 1,190 30 1,0 40 1,10 40 1,20 40 1,30 40 1,40 40 1,50 40 1,60 40 1,70 40 1,80 40 1,90 40 1,100 40 1,110 40 1,120 40 1,130 40 1,140 40 1,150 40 1,160 40 1,170 40 1,180 40 1,190 40 1" />
          <p><strong>37</strong>of every 100 Americans in 2021</p>
        </div>
        <div>
          <Figures of="sy-person" className="dt sy " viewBox="0 0 200 50" label="52 of every 100 Americans" classes={["on",""]} at="0 0 0 0,10 0 0 1,20 0 0 2,30 0 0 3,40 0 0 4,50 0 0 5,60 0 0 6,70 0 0 7,80 0 0 8,90 0 0 9,100 0 0 10,110 0 0 11,120 0 0 12,130 0 0 13,140 0 0 14,150 0 0 15,160 0 0 16,170 0 0 17,180 0 0 18,190 0 0 19,0 10 0 20,10 10 0 21,20 10 0 22,30 10 0 23,40 10 0 24,50 10 0 25,60 10 0 26,70 10 0 27,80 10 0 28,90 10 0 29,100 10 0 30,110 10 0 31,120 10 0 32,130 10 0 33,140 10 0 34,150 10 0 35,160 10 0 36,170 10 0 37,180 10 0 38,190 10 0 39,0 20 0 40,10 20 0 41,20 20 0 42,30 20 0 43,40 20 0 44,50 20 0 45,60 20 0 46,70 20 0 47,80 20 0 48,90 20 0 49,100 20 0 50,110 20 0 51,120 20 1,130 20 1,140 20 1,150 20 1,160 20 1,170 20 1,180 20 1,190 20 1,0 30 1,10 30 1,20 30 1,30 30 1,40 30 1,50 30 1,60 30 1,70 30 1,80 30 1,90 30 1,100 30 1,110 30 1,120 30 1,130 30 1,140 30 1,150 30 1,160 30 1,170 30 1,180 30 1,190 30 1,0 40 1,10 40 1,20 40 1,30 40 1,40 40 1,50 40 1,60 40 1,70 40 1,80 40 1,90 40 1,100 40 1,110 40 1,120 40 1,130 40 1,140 40 1,150 40 1,160 40 1,170 40 1,180 40 1,190 40 1" />
          <p><strong>52</strong>of every 100 Americans in 2026</p>
        </div>
      </div>
      <p className="fine">U.S. adults. Pew Research Center, 2021 and June 2026. AI in hiring: SHRM survey of human resources professionals, December 2025.</p>
    </section>
    <section className="band ice">
      <h2>Come to a forum, or host one where you live.</h2>
      <ul className="tiles three-up">
        <li><a className="tile photo" href={to('events', 'who-decides')}><img src={asset('img/p-hand.webp')} srcSet={asset('img/p-hand-m.webp 800w, img/p-hand.webp 1200w')} sizes="(max-width: 819px) 60vw, 1200px" alt="" width="1200" height="900" loading="lazy" /><span className="tt"><small>Who Decides? Forum</small><b>AI, learning and work</b><span>The public has its say, and leaders listen.</span></span></a></li>
        <li><a className="tile photo" href={to('events', 'roadshow')}><img src={asset('img/p-mic.webp')} srcSet={asset('img/p-mic-m.webp 800w, img/p-mic.webp 1200w')} sizes="(max-width: 819px) 60vw, 1200px" alt="" width="1200" height="900" loading="lazy" /><span className="tt"><small>Who Decides? on the road</small><b>Your campus, workplace or public space</b><span>We bring the conversation to you.</span></span></a></li>
        <li><a className="tile photo" href={to('events', 'fireside')}><img src={asset('img/p-chairs.webp')} srcSet={asset('img/p-chairs-m.webp 800w, img/p-chairs.webp 1200w')} sizes="(max-width: 819px) 60vw, 1200px" alt="" width="1200" height="900" loading="lazy" /><span className="tt"><small>Fireside</small><b>AI in health and public services</b><span>Leaders and residents weigh the choices, face to face.</span></span></a></li>
      </ul>
    </section>
    <section className="band blue" id="ai-say">
      <div className="join">
        <div>
          <h2>Your question could change the answer.</h2>
          <p className="lead">In 15 months, AI use at work rose 13 points. Clear plans for it rose 4. People need a say while the rules are still being written.</p>
          <small><a href={to('outlook-october')}>SozoRock Outlook, October 2026</a>, page 7. Gallup surveys of U.S. employees, May 2025 to August 2026.</small>
          <ol className="steps down">
            <li><b>Ask</b><p>We start from one real decision in learning, work or health.</p></li>
            <li><b>Hear</b><p>From the people it touches. No technical background needed.</p></li>
            <li><b>Recommend</b><p>Safeguards people can see and test.</p></li>
            <li><b>Publish</b><p>The evidence, and how institutions respond.</p></li>
          </ol>
        </div>
        <ContactForm
          id="ask"
          title="Have your say."
          button="Submit question"
          who={["Learner","Educator","Worker","Job seeker","Employer","Researcher","Community organization","Public sector","Technology practitioner","Other"]}
          fields={[["question","Your question about AI","text"]]}
        />
      </div>
    </section>
  </>);
}
