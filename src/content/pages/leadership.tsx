import {asset, to} from '@/lib/site';

export default function Leadership() {
  return (<>
    <section className="hero flat ice">
      <div className="say">
        <nav className="crumbs" aria-label="Breadcrumb">
          <ol>
            <li><a href={to('home')}>Home</a></li>
            <li><a href={to('about')}>About us</a></li>
            <li aria-current="page">Leadership</li>
          </ol>
        </nav>
        <h1>Real people answer for this work.</h1>
        <p>Meet the people who lead our programs and stand behind the results.</p>
      </div>
    </section>
    <section className="band leaders">
      <article id="nike-oye">
        <img loading="lazy" src={asset('img/lead-nike-oye.webp')} alt="Portrait of Nike Oye, MBA" width="800" height="1000" />
        <div>
          <h2>Nike Oye, MBA</h2>
          <p className="role">Director of Health Partnerships</p>
          <p>Care reaches people when every partner knows its part. Nike Oye leads our partnerships in health access and settles three things early: what each partner brings, who is responsible for what and what it takes to deliver.</p>
          <p>Her work helps providers, libraries, counties and community groups act as one team in places where care is hard to reach. Nike holds a Master of Business Administration.</p>
          <p className="act"><a className="txt" href={to('health-access')}>See the health access work</a></p>
        </div>
      </article>
      <article id="anthony-abraham">
        <img loading="lazy" src={asset('img/lead-anthony-abraham-2026.webp')} alt="Portrait of Anthony Abraham, MSc" width="800" height="1000" />
        <div>
          <h2>Anthony Abraham, MSc</h2>
          <p className="role">Director of External Affairs</p>
          <p>Health, academic and development organizations often want the same result but answer to different rules. Anthony Abraham helps them work together.</p>
          <p>Anthony leads our work with outside institutions, at home and across borders, and keeps clear what each one may do, where, and who answers for it. That clarity lets partners commit with confidence. Anthony holds a master’s degree from Cranfield University in the United Kingdom.</p>
          <p className="act"><a className="txt" href={to('get-involved')}>Build something together</a></p>
        </div>
      </article>
      <article id="jordan-hare">
        <img loading="lazy" src={asset('img/lead-jordan-hare.webp')} alt="Portrait of Jordan Hare, BSN, RN" width="800" height="1000" />
        <div>
          <h2>Jordan Hare, BSN, RN</h2>
          <p className="role">Director of Health Education and Community Health</p>
          <p>Jordan Hare is a registered nurse who helps people understand their health before a small problem becomes an emergency. She leads our health education and community learning, with a focus on health literacy, prevention and living well with chronic illness.</p>
          <p>{"She guides the education at Health Access Day and supports mentorship for people building health careers. She also contributed to our "}<a href={to('rural-equity')}>report on rural health equity</a>{" in New York State (2025). Jordan holds a Bachelor of Science in Nursing."}</p>
          <p className="act"><a className="txt" href={to('health-access-day')}>See Health Access Day</a></p>
        </div>
      </article>
      <article id="oluwabiyi-adeyemo">
        <img loading="lazy" src={asset('img/lead-dr-oluwabiyi-adeyemo.webp')} alt="Portrait of Dr. Oluwabiyi Adeyemo" width="800" height="1000" />
        <div>
          <h2>Dr. Oluwabiyi Adeyemo</h2>
          <p className="role">Director of Strategic Initiatives</p>
          <p>Dr. Oluwabiyi Adeyemo leads the Foundation’s work in health equity, workforce development, applied research and trusted AI. His focus is how organizations adopt AI responsibly, strengthen cybersecurity and prepare their people for change.</p>
          <p>{"He is the author of "}<i>UnReady to Lead: How America’s Leaders Are Built</i>{" and of the Foundation’s policy to practice publications. He holds a Doctor of Business Administration in Strategic Management, with distinction, from Liberty University."}</p>
          <p className="act"><a className="txt" href={to('research')}>Read the research</a></p>
        </div>
      </article>
    </section>
    <section className="band last blue">
      <div className="end">
        <h2>Meet us in person.</h2>
        <p className="act cta"><a className="btn" href={to('events')}>View events</a></p>
      </div>
    </section>
  </>);
}
