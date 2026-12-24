import {to} from '@/lib/site';

export default function Terms() {
  return (<>
    <section className="hero flat ice">
      <div className="say">
        <nav className="crumbs" aria-label="Breadcrumb"><ol><li><a href={to('home')}>Home</a></li><li aria-current="page">Terms of Use</li></ol></nav>
        <h1>Terms of Use</h1>
        <p>The rules for using this website and the work we publish on it. Last updated December 24, 2026.</p>
      </div>
    </section>
    <section className="band">
      <div className="policy">
        <nav aria-label="On this page">
          <b>On this page</b>
          <a href="#terms-using-this-website">Using this website</a>
          <a href="#terms-if-it-is-an-emergency">If it is an emergency</a>
          <a href="#terms-information-not-advice">Information, not advice</a>
          <a href="#terms-our-reports-and-data">Our reports and data</a>
          <a href="#terms-pictures-films-and-d-scenes">Pictures, films and 3D scenes</a>
          <a href="#terms-quoting-and-sharing-our-work">Quoting and sharing our work</a>
          <a href="#terms-what-we-ask-of-you">What we ask of you</a>
          <a href="#terms-report-a-security-problem">Report a security problem</a>
          <a href="#terms-forms-requests-and-gifts">Forms, requests and gifts</a>
          <a href="#terms-other-websites">Other websites</a>
          <a href="#terms-copyright-concerns">Copyright concerns</a>
          <a href="#terms-limits">Limits</a>
          <a href="#terms-changes-and-questions">Changes and questions</a>
        </nav>
        <div className="legalese">
          <section id="terms-using-this-website">
            <h2>Using this website</h2>
            <p>These terms are between you and The SozoRock Foundation, Inc., a New York 501(c)(3) public charity. By using this website, you agree to them. If you do not agree, please do not use it.</p>
          </section>
          <section id="terms-if-it-is-an-emergency">
            <h2>If it is an emergency</h2>
            <p>Call 911. If you are in crisis or thinking about suicide, call or text 988. We do not watch our forms around the clock.</p>
          </section>
          <section id="terms-information-not-advice">
            <h2>Information, not advice</h2>
            <p>This website gives general information. It is not medical, legal, tax, financial or security advice, and reading it does not make you our patient or client. Please talk to a professional about your own case.</p>
            <p>SozoRock<sup className="r">®</sup>{" Health connects people with care. Licensed providers deliver that care and are responsible for their own clinical decisions."}</p>
          </section>
          <section id="terms-our-reports-and-data">
            <h2>Our reports and data</h2>
            <p>Each report gives its date and sources. Figures can change after we publish. Estimates and forecasts are marked as such. Before you rely on a figure for funding or policy, check the latest one at its source.</p>
            <p>AI tools may help us research, design and write code. Named people review our work and answer for it.</p>
          </section>
          <section id="terms-pictures-films-and-d-scenes">
            <h2>Pictures, films and 3D scenes</h2>
            <p>The photographs, films, 3D scenes and maps on this website are there to illustrate. The photographs and film footage of people come from stock libraries, except the portraits of our leaders. They do not show our patients, learners or staff, and a scene is not a record of a real visit, class or event.</p>
            <p>Photo credits: Carol M. Highsmith, Library of Congress; Brent Singleton and other photographers on Pexels; and photographers on Unsplash.</p>
            <p>Our films are made with digital and AI tools. Facts and figures in them come from the sources named in the film or on its page.</p>
          </section>
          <section id="terms-quoting-and-sharing-our-work">
            <h2>Quoting and sharing our work</h2>
            <ul>
              <li>You may link to any page, and quote short passages if you credit us.</li>
              <li>Use the citation on the report’s page. Where a report has a DOI, please include it.</li>
              <li>Ask us before you copy, translate, adapt or sell a full report. Some material belongs to others, and each report says so.</li>
              <li>Our names, logos and films may not be used to suggest that we support you or your product.</li>
            </ul>
            <p>SozoRock is a registered trademark of SozoRock Tech Inc., used by the Foundation under license.</p>
          </section>
          <section id="terms-what-we-ask-of-you">
            <h2>What we ask of you</h2>
            <ul>
              <li>Give correct details, and write only for yourself or for people who have agreed.</li>
              <li>Do not break the law, harass anyone or pretend to speak for the Foundation.</li>
              <li>Do not send harmful code, overload the site, or collect other people’s information from it.</li>
            </ul>
          </section>
          <section id="terms-report-a-security-problem">
            <h2>Report a security problem</h2>
            <p>{"If you find a weakness in this website, write to "}<a data-mail="" href={to('contact', 'hello')}>our contact form</a>{" with “Security” in the subject line. Tell us how to see it. Please do not open, copy or change anyone’s information, and give us time to fix it before you share it."}</p>
          </section>
          <section id="terms-forms-requests-and-gifts">
            <h2>Forms, requests and gifts</h2>
            <p>Sending a form starts a conversation. It does not create a partnership, a grant, a place in a program or a care relationship. Those need a separate agreement or an enrollment step.</p>
            <p>Contributions are tax deductible as the law allows. Our EIN is 39-4736725.</p>
          </section>
          <section id="terms-other-websites">
            <h2>Other websites</h2>
            <p>We link to other websites when they help you check a fact or take a next step. We do not control them. A link does not mean that we endorse them, or that they endorse us.</p>
          </section>
          <section id="terms-copyright-concerns">
            <h2>Copyright concerns</h2>
            <p>{"If you think something here uses your work without permission, write to "}<a data-mail="" href={to('contact', 'hello')}>our contact form</a>. Name the work, give the address of the page, and tell us who you are and how to reach you. We will look into it.</p>
          </section>
          <section id="terms-limits">
            <h2>Limits</h2>
            <p>We work to keep this website correct and open. We offer it as it is, and cannot promise that it will always be complete, up to date or available. As far as the law allows, the Foundation is not responsible for losses that come from using it. Nothing here takes away a right that the law gives you.</p>
          </section>
          <section id="terms-changes-and-questions">
            <h2>Changes and questions</h2>
            <p>{"We may update these terms, and the date at the top shows when. For questions or permissions, write to "}<a data-mail="" href={to('contact', 'hello')}>our contact form</a>.</p>
          </section>
        </div>
      </div>
    </section>
  </>);
}
