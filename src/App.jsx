import { Frame, Opening } from "./site/press";
import { AboutPage, ContactPage, EventsPage, LeadershipPage, LegalPage, PartnerPage, SupportPage, legalPages } from "./site/about";

// The edge directs retired addresses to their current pages.
export const retiredRoutes = { "/platforms/applied-learning": "/workforce", "/platforms/institute": "/publications", "/insights": "/publications", "/shelf-life-test": "/shelf-life" };

const pages = {
  "/events": EventsPage,
  "/about": AboutPage,
  "/leadership": LeadershipPage,
  "/partner": PartnerPage,
  "/support": SupportPage,
  "/contact": ContactPage,
};

export function App({ initialPath }) {
  const Page = pages[initialPath];
  const policy = legalPages[initialPath];
  return <Frame>
    {Page ? <Page /> : policy ? <LegalPage {...policy} /> :
      <Opening label="Page unavailable" title="We could not find that page"
        intro="Find a program or search the research collection from the main menu."
        action={["Return home", "/"]} secondary={["Explore research", "/publications"]} />}
  </Frame>;
}
