import {to} from '@/lib/site';

export default function Privacy() {
  return (<>
    <section className="hero flat ice">
      <div className="say">
        <nav className="crumbs" aria-label="Breadcrumb">
          <ol><li><a href={to('home')}>Home</a></li><li aria-current="page">Privacy Policy</li></ol>
        </nav>
        <h1>Privacy Policy</h1>
        <p>What we collect on this website, why we need it, and how you stay in control. Last updated December 24, 2026.</p>
      </div>
    </section>
    <section className="band">
      <div className="policy">
        <nav aria-label="On this page">
          <b>On this page</b>
          <a href="#privacy-the-short-version">The short version</a>
          <a href="#privacy-what-this-page-covers">What this page covers</a>
          <a href="#privacy-what-we-collect-and-why">What we collect, and why</a>
          <a href="#privacy-please-keep-health-details-out-of-our-forms">Please keep health details out of our forms</a>
          <a href="#privacy-cookies-films-and-links">Cookies, films and links</a>
          <a href="#privacy-who-else-handles-it">Who else handles it</a>
          <a href="#privacy-gifts">Gifts</a>
          <a href="#privacy-how-we-protect-it">How we protect it</a>
          <a href="#privacy-your-choices">Your choices</a>
          <a href="#privacy-children-and-teenagers">Children and teenagers</a>
          <a href="#privacy-visitors-from-other-countries">Visitors from other countries</a>
          <a href="#privacy-changes-and-questions">Changes and questions</a>
        </nav>
        <div className="legalese">
          <section id="privacy-the-short-version">
            <h2>The short version</h2>
            <ul>
              <li>You can read every page and open every report without giving your name.</li>
              <li>This website sets no advertising or tracking cookies.</li>
              <li>We do not sell your personal information.</li>
              <li>You can ask to see, correct or delete what you sent us.</li>
            </ul>
          </section>
          <section id="privacy-what-this-page-covers">
            <h2>What this page covers</h2>
            <p>This page covers the main website of The SozoRock Foundation, Inc. and its forms.</p>
            <p>SozoRock<sup className="r">®</sup>{" Health and SozoRock AI Lab have their own websites. SozoRock"}<sup className="r">®</sup>{" Health offers more features, so it has "}<a rel="noopener noreferrer" href="https://health.sozorockfoundation.org/privacy">its own privacy notice</a>. That notice covers the interest list for the Primary Care Access Program.</p>
            <p>A licensed provider you see by video uses their own platform and keeps your medical record. Their privacy notice applies to your visit.</p>
          </section>
          <section id="privacy-what-we-collect-and-why">
            <h2>What we collect, and why</h2>
            <table>
              <thead><tr><th scope="col">What</th><th scope="col">Why</th><th scope="col">How long</th></tr></thead>
              <tbody>
                <tr>
                  <td data-h="What"><b>Messages and requests.</b>{" Your name, email, who you are, your place or topic, and what you write."}</td>
                  <td data-h="Why">To answer you and plan what you asked for.</td>
                  <td data-h="How long">One year. We keep it longer if we start working together or the law asks us to.</td>
                </tr>
                <tr>
                  <td data-h="What"><b>Email sign-up.</b>{" Your email address."}</td>
                  <td data-h="Why">To send new insights, research and event invitations.</td>
                  <td data-h="How long">Until you unsubscribe or ask us to delete it. We stop within 10 business days, and keep only a note not to email you again.</td>
                </tr>
                <tr>
                  <td data-h="What"><b>Technical records.</b>{" Your network address, browser type, the page you asked for and the time."}</td>
                  <td data-h="Why">To run the site, fix errors and stop abuse.</td>
                  <td data-h="How long">A limited time, set by the services that host and protect the site.</td>
                </tr>
              </tbody>
            </table>
            <p>The Shelf-Life Test runs in your browser. Your answers are never sent to us.</p>
          </section>
          <section id="privacy-please-keep-health-details-out-of-our-forms">
            <h2>Please keep health details out of our forms</h2>
            <p>Our forms are for questions and plans. Please do not send medical, insurance, bank or account details, or details about another person.</p>
            <p>HIPAA is the federal health privacy law. It covers most providers and health plans, and those who handle records for them. It may not cover a message you send through this website. We protect your message in the ways this page describes.</p>
          </section>
          <section id="privacy-cookies-films-and-links">
            <h2>Cookies, films and links</h2>
            <p>We do not use cookies to follow you here or on other websites. Our films play from this website, and only when you press play.</p>
            <p>When you follow a link to YouTube, Instagram, X, RoundUp or another website, that website’s own rules apply. If we ever add tools that measure visits or ads, we will update this page first and ask for your consent where the law requires it.</p>
          </section>
          <section id="privacy-who-else-handles-it">
            <h2>Who else handles it</h2>
            <p>We use service providers to host this website, protect it, store messages and send email. They handle your information so that they can do that work for us.</p>
            <p>We may also share information when the law requires it, or to protect someone’s safety or our services.</p>
          </section>
          <section id="privacy-gifts">
            <h2>Gifts</h2>
            <p>We keep donors’ names private. We do not sell, trade or share them, unless the law requires it.</p>
            <p>We do not take card or bank details on this website. If you write to us about a gift, we use your details to answer you. Gifts made through RoundUp are handled under RoundUp’s own privacy policy.</p>
          </section>
          <section id="privacy-how-we-protect-it">
            <h2>How we protect it</h2>
            <p>Messages travel over an encrypted connection and are stored encrypted. Our forms also limit repeat sending and filter out automated messages.</p>
            <p>No website or email is fully safe. If a breach affects your private information, we will tell you and the State as New York law requires.</p>
          </section>
          <section id="privacy-your-choices">
            <h2>Your choices</h2>
            <ul>
              <li><b>See it, correct it or delete it.</b>{" Write to "}<a data-mail="" href={to('contact', 'hello')}>our contact form</a>{" and say what you need. We will check that the request is yours and answer within 30 days."}</li>
              <li><b>Stop our emails.</b>{" Use the unsubscribe link in any update, or write to us."}</li>
              <li><b>Send nothing.</b>{" You can use the site without filling in a form."}</li>
            </ul>
            <p>You can ask wherever you live. We may need to keep some records for safety or by law. If so, we will tell you.</p>
          </section>
          <section id="privacy-children-and-teenagers">
            <h2>Children and teenagers</h2>
            <p>This website is for a general audience. Our forms are not for children under 13, and we do not knowingly collect their information. If a child has sent us something, tell us and we will delete it. If you are under 18, please ask a parent or guardian to write to us.</p>
          </section>
          <section id="privacy-visitors-from-other-countries">
            <h2>Visitors from other countries</h2>
            <p>The Foundation is in New York. What you send us is handled in the United States, where privacy laws may differ from yours.</p>
          </section>
          <section id="privacy-changes-and-questions">
            <h2>Changes and questions</h2>
            <p>{"When what we do changes, we change this page and its date. For any privacy question, write to "}<a data-mail="" href={to('contact', 'hello')}>our contact form</a>{" with “Privacy” in the subject line. Our postal address is on the "}<a href={to('contact')}>Contact page</a>.</p>
          </section>
        </div>
      </div>
    </section>
  </>);
}
