import {to} from '@/lib/site';

export default function Accessibility() {
  return (<>
    <section className="hero flat ice">
      <div className="say">
        <nav className="crumbs" aria-label="Breadcrumb"><ol><li><a href={to('home')}>Home</a></li><li aria-current="page">Accessibility</li></ol></nav>
        <h1>Accessibility</h1>
        <p>Everyone should be able to use our website, read our reports and join our events. Last updated December 24, 2026.</p>
      </div>
    </section>
    <section className="band">
      <div className="policy">
        <nav aria-label="On this page">
          <b>On this page</b>
          <a href="#accessibility-our-aim">Our aim</a>
          <a href="#accessibility-what-works-today">What works today</a>
          <a href="#accessibility-what-still-needs-work">What still needs work</a>
          <a href="#accessibility-how-we-check">How we check</a>
          <a href="#accessibility-ask-for-help-or-tell-us-about-a-problem">Ask for help or tell us about a problem</a>
          <a href="#accessibility-if-our-answer-does-not-help">If our answer does not help</a>
        </nav>
        <div className="legalese">
          <section id="accessibility-our-aim">
            <h2>Our aim</h2>
            <p>We design to WCAG 2.2, Level AA. It is the widely used international standard for websites that people with disabilities can use.</p>
          </section>
          <section id="accessibility-what-works-today">
            <h2>What works today</h2>
            <ul>
              <li><b>Keyboard.</b>{" You can reach every menu, button and form without a mouse, and see where you are."}</li>
              <li><b>Screen readers.</b>{" Pages have headings in order, labels on forms and words for pictures."}</li>
              <li><b>Sight.</b>{" Text has strong contrast, and you can make it larger in your browser."}</li>
              <li><b>Sound.</b>{" Our films have captions, and nothing plays until you press play."}</li>
              <li><b>Movement.</b>{" If your device is set to reduce motion, the site moves less."}</li>
            </ul>
          </section>
          <section id="accessibility-what-still-needs-work">
            <h2>What still needs work</h2>
            <ul>
              <li><b>Some reports.</b>{" The Outlooks and Rethinking Rural Governance are PDFs without the tags that screen readers rely on. Their main findings are on the web page. Ask us for the full text in a format that works for you."}</li>
              <li><b>The 3D pictures and map.</b>{" They are drawn by your browser. The same facts are in words beside them."}</li>
              <li><b>Other websites.</b>{" Some links lead to services that we do not run."}</li>
            </ul>
          </section>
          <section id="accessibility-how-we-check">
            <h2>How we check</h2>
            <p>We scan every page at computer and phone sizes with an automated tool, and test menus, films and forms by hand. The last scan was on December 24, 2026. Tools find only some of the problems, so your report helps us find the rest.</p>
          </section>
          <section id="accessibility-ask-for-help-or-tell-us-about-a-problem">
            <h2>Ask for help or tell us about a problem</h2>
            <p>{"Write to "}<a data-mail="" href={to('contact', 'hello')}>our contact form</a>{" with “Accessibility” in the subject line. We aim to reply within 5 business days. It helps to include:"}</p>
            <ul>
              <li>the page, report or event</li>
              <li>what got in your way</li>
              <li>the format or help you need, such as large print, plain text or an interpreter</li>
            </ul>
            <p>You do not have to tell us about your disability. For an event, please write as early as you can, so there is time to arrange it.</p>
          </section>
          <section id="accessibility-if-our-answer-does-not-help">
            <h2>If our answer does not help</h2>
            <p>{"Ask us to look again. You can also contact the "}<a rel="noopener noreferrer" href="https://dhr.ny.gov/report">New York State Division of Human Rights</a>{" or file a complaint with the "}<a rel="noopener noreferrer" href="https://www.ada.gov/file-a-complaint/">U.S. Department of Justice</a>.</p>
          </section>
        </div>
      </div>
    </section>
  </>);
}
