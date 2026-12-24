import {to} from '@/lib/site';

export default function Nondiscrimination() {
  return (<>
    <section className="hero flat ice">
      <div className="say">
        <nav className="crumbs" aria-label="Breadcrumb">
          <ol><li><a href={to('home')}>Home</a></li><li aria-current="page">Nondiscrimination</li></ol>
        </nav>
        <h1>Nondiscrimination</h1>
        <p>Everyone is welcome, and everyone is treated with respect. Last updated December 24, 2026.</p>
      </div>
    </section>
    <section className="band">
      <div className="policy">
        <nav aria-label="On this page">
          <b>On this page</b>
          <a href="#nondiscrimination-our-promise">Our promise</a>
          <a href="#nondiscrimination-programs-with-their-own-rules">Programs with their own rules</a>
          <a href="#nondiscrimination-language-and-disability-help">Language and disability help</a>
          <a href="#nondiscrimination-our-partners-and-providers">Our partners and providers</a>
          <a href="#nondiscrimination-raise-a-concern">Raise a concern</a>
          <a href="#nondiscrimination-other-places-to-go">Other places to go</a>
        </nav>
        <div className="legalese">
          <section id="nondiscrimination-our-promise">
            <h2>Our promise</h2>
            <p>The Foundation does not discriminate in its programs, events, partnerships or public resources. We do not turn people away, or treat them worse, because of:</p>
            <ul>
              <li>race, creed, color, religion, ethnicity, ancestry or national origin</li>
              <li>citizenship or immigration status, or the language they speak</li>
              <li>sex, pregnancy, sexual orientation, or gender identity or expression</li>
              <li>age, disability or marital status</li>
              <li>military or veteran status</li>
              <li>being a victim of domestic violence</li>
              <li>any other status that federal, state or local law protects</li>
            </ul>
          </section>
          <section id="nondiscrimination-programs-with-their-own-rules">
            <h2>Programs with their own rules</h2>
            <p>Some programs are for a certain group. For example, the Primary Care Access Program is for New Yorkers who are 64 or younger, have a chronic condition and have financial need. We publish these rules and apply them to everyone in the same way.</p>
          </section>
          <section id="nondiscrimination-language-and-disability-help">
            <h2>Language and disability help</h2>
            <p>{"Tell us what would help you take part, such as an interpreter, large print, a step-free room or a quiet space. Write to "}<a data-mail="" href={to('contact', 'hello')}>our contact form</a>{", as early as you can before an event. Our "}<a href={to('accessibility')}>Accessibility page</a>{" has more."}</p>
          </section>
          <section id="nondiscrimination-our-partners-and-providers">
            <h2>Our partners and providers</h2>
            <p>We expect every library, employer, university and provider that works with us to treat people with respect and follow the law. Licensed providers are responsible for the care they give. If something goes wrong at a place where we work, tell us as well as them.</p>
          </section>
          <section id="nondiscrimination-raise-a-concern">
            <h2>Raise a concern</h2>
            <p>{"Write to "}<a data-mail="" href={to('contact', 'hello')}>our contact form</a>{" with “Fair treatment” in the subject line. Tell us what happened, when, where and how to reach you. We will reply within 5 business days, look into it and aim to tell you what we find within 30 days."}</p>
            <p>No one may punish you for raising a concern or for helping someone else to raise one.</p>
          </section>
          <section id="nondiscrimination-other-places-to-go">
            <h2>Other places to go</h2>
            <p>You do not have to come to us first.</p>
            <ul>
              <li><b>New York State Division of Human Rights:</b>{" "}<a rel="noopener noreferrer" href="https://dhr.ny.gov/report">file a complaint</a>{" or call 1-888-392-3644."}</li>
              <li><b>U.S. Department of Health and Human Services, Office for Civil Rights:</b>{" "}<a rel="noopener noreferrer" href="https://www.hhs.gov/civil-rights/filing-a-complaint/index.html">for health programs that get federal funds</a>.</li>
            </ul>
          </section>
        </div>
      </div>
    </section>
  </>);
}
