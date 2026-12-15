import { films } from "./site/films.js";
import { economicOutlooks } from "./outlooks.js";
import { securityReviews } from "./reviews.js";
import { leaders, publications } from "./siteData.js";

export const SITE_ORIGIN = "https://www.sozorockfoundation.org";
export const SITE_NAME = "The SozoRock Foundation";
export const DEFAULT_SOCIAL_IMAGE = `${SITE_ORIGIN}/media/foundation-access-capacity-trust-2026.png`;
export const ORGANIZATION_ID = `${SITE_ORIGIN}/#organization`;
export const WEBSITE_ID = `${SITE_ORIGIN}/#website`;

const routeSeo = {
  "/design": {
    title: "Design system | The SozoRock Foundation",
    description: "Explore The SozoRock Foundation’s typography, color, data exhibits, media and accessible page components.",
    pageType: "WebPage",
    robots: "noindex, nofollow, noarchive",
  },
  "/ai-society": {
    title: "AI & Society | Who Decides? | The SozoRock Foundation",
    description: "Who Decides? is a developing public process for participation, human review, decision records and institutional response when AI affects learning or work.",
    pageType: "WebPage",
  },
  "/contact": {
    title: "Contact the Foundation | SozoRock",
    description: "Bring SozoRock a defined question about research, health access, public systems, rural and place-based work, community participation or applied learning.",
    pageType: "ContactPage",
  },
  "/": {
    title: "The SozoRock Foundation | Health Access, Workforce Capacity & Trusted AI",
    description: "Healthier communities, stronger systems and a say in what’s next. We expand primary care access, build health workforce capacity and shape trusted AI.",
    pageType: "WebPage",
  },
  "/workforce": {
    title: "Workforce Capacity | Cloud, Security & AI Skills | SozoRock",
    description: "Hands on learning in cloud computing, cloud security, identity and access, governance and AI, built with universities, employers and health systems.",
    pageType: "WebPage",
    image: `${SITE_ORIGIN}/media/foundation-workforce-capacity-2026.png`,
  },
  "/platforms": {
    title: "Platforms | The SozoRock Foundation",
    description: "Explore SozoRock Health, CB-CAP, the Global Institute and AI Lab: health access, county evidence, public-interest research and applied AI.",
    pageType: "CollectionPage",
  },
  "/platforms/institute": {
    title: "SozoRock Global Institute | Research & Convening",
    description: "Research on governance, health access, systems assurance and public decisions, including the capacity of rural institutions.",
    pageType: "WebPage",
  },
  "/platforms/health": {
    title: "SozoRock Health | Systems for Health Access",
    description: "Community access, place-based evidence, digital assurance and workforce capacity. Explore SozoRock Health, an initiative of The SozoRock Foundation.",
    pageType: "WebPage",
  },
  "/platforms/ai-lab": {
    title: "SozoRock AI Lab | Free AI Training and AI Enablement",
    description: "Free weekly AI sessions for individuals and platform neutral AI enablement, train the trainer programs and AI governance for mission driven organizations.",
    pageType: "WebPage",
  },
  "/security-review": {
    title: "SozoRock Security Review | The SozoRock Foundation",
    description: "Cybersecurity research for leaders responsible for public services, institutional readiness and public trust.",
    pageType: "CollectionPage",
    image: SITE_ORIGIN + "/media/security-review/no-1/social-card.png",
  },
  "/publications": {
    title: "Research & Publications | The SozoRock Foundation",
    description: "Browse permanent public-interest publication records on health systems assurance, governance, health access and rural equity.",
    pageType: "CollectionPage",
  },
  "/insights": {
    title: "Insights | The SozoRock Foundation",
    description: "Read field updates and decision-focused analysis on health access, public systems, county evidence and applied AI.",
    pageType: "CollectionPage",
  },
  "/events": {
    title: "Events | The SozoRock Foundation",
    description: "Explore SozoRock Firesides, roundtables and briefings that connect lived experience, public evidence and institutional response.",
    pageType: "CollectionPage",
  },
  "/about": {
    title: "About | The SozoRock Foundation",
    description: "Learn how SozoRock connects research, health access, public systems, rural equity, community participation and applied AI to decisions and delivery.",
    pageType: "AboutPage",
  },
  "/leadership": {
    title: "Leadership | The SozoRock Foundation",
    description: "Meet the leaders accountable for The SozoRock Foundation's global health partnerships, global affairs, health education and strategic initiatives.",
    pageType: "AboutPage",
  },
  "/partner": {
    title: "Partner | The SozoRock Foundation",
    description: "Define a decision and discuss a scoped SozoRock engagement in health access, public evidence, research, public systems or applied learning.",
    pageType: "WebPage",
  },
  "/support": {
    title: "Support | The SozoRock Foundation",
    description: "Support independent research, public access, health-access work, community participation and task-based applied learning.",
    pageType: "WebPage",
  },
  "/shelf-life": {
    title: "Shelf-Life Test: Is your data already exposed? | The SozoRock Foundation",
    description: "A two-minute test, based on Mosca’s inequality, that shows whether your data must stay secret longer than the time left before quantum computers can break it.",
    pageType: "WebPage",
    image: `${SITE_ORIGIN}/media/shelf-life/shelf-life-share.png`,
  },
  "/standards": {
    title: "Standards & Policies | The SozoRock Foundation",
    description: "Review SozoRock standards for evidence, independence, corrections, funding, authorship, AI use, privacy, citations and accessibility.",
    pageType: "WebPage",
  },
  "/privacy": {
    title: "Privacy Notice | The SozoRock Foundation",
    description: "Learn how The SozoRock Foundation handles information submitted through inquiries, participation forms, publication access and this website.",
    pageType: "WebPage",
  },
  "/accessibility": {
    title: "Accessibility | The SozoRock Foundation",
    description: "Review The SozoRock Foundation's digital accessibility approach, accommodation pathway, feedback process and ongoing review.",
    pageType: "WebPage",
  },
  "/nondiscrimination": {
    title: "Nondiscrimination | The SozoRock Foundation",
    description: "Review The SozoRock Foundation's commitment to equal access, dignity, accommodation and nondiscrimination.",
    pageType: "WebPage",
  },
  "/terms": {
    title: "Website Terms | The SozoRock Foundation",
    description: "Terms governing lawful use of The SozoRock Foundation website, public forms, public-interest materials, external links and marks.",
    pageType: "WebPage",
  },
};

const routeKeywords = {
  "/shelf-life": ["post-quantum cryptography", "harvest now decrypt later", "Q-Day", "ML-KEM", "quantum readiness", "Shelf-Life Test"],
  "/ai-society": ["AI and society", "community participation", "human review", "AI governance", "institutional response", "public accountability"],
  "/": ["SozoRock Foundation", "primary care access", "health access", "health workforce", "workforce capacity", "trusted AI", "responsible AI", "public trust in AI", "health systems assurance", "rural health"],
  "/workforce": ["workforce capacity", "health workforce", "experiential learning", "work integrated learning", "cloud computing training", "cloud security", "identity and access management", "governance risk and compliance", "AI skills", "cybersecurity workforce development"],
  "/platforms": ["SozoRock platforms", "Global Institute", "SozoRock Health", "SozoRock AI Lab", "county evidence", "public systems"],
  "/platforms/institute": ["public-interest research", "governance research", "health systems assurance", "public decisions", "rural institutions", "SozoRock Global Institute"],
  "/platforms/health": ["health access", "place intelligence", "community health evidence", "rural health", "SozoRock Health"],
  "/platforms/ai-lab": ["free AI classes", "AI enablement", "AI for nonprofits", "train the trainer", "AI governance", "AI agents", "SozoRock AI Lab"],
  "/security-review": ["cybersecurity", "institutional readiness", "public trust"],
  "/publications": ["health systems publications", "governance research", "rural governance research", "health equity research", "public-interest reports"],
  "/insights": ["health access insights", "public systems", "county evidence", "applied AI insights"],
  "/events": ["public-interest briefings", "health-access roundtables", "community deliberation", "AI and society events", "SozoRock events"],
  "/about": ["SozoRock Foundation mission", "public-interest foundation", "health access", "public systems", "rural equity", "applied AI"],
  "/leadership": ["SozoRock Foundation leadership", "global health leadership", "public-interest governance"],
  "/partner": ["partner with SozoRock", "health access partnership", "research partnership", "public systems", "AI and society"],
  "/support": ["support SozoRock Foundation", "support health access", "support public-interest research", "support community participation"],
};

const breadcrumbNames = {
  "ai-society": "AI & Society",
  contact: "Contact",
  platforms: "Our Work",
  workforce: "Workforce Capacity",
  institute: "SozoRock Global Institute",
  health: "SozoRock Health",
  "ai-lab": "SozoRock AI Lab",
  publications: "Publications",
  publication: "Publications",
  insights: "Insights",
  events: "Events",
  about: "About",
  leadership: "Leadership",
  partner: "Partner",
  support: "Support",
  standards: "Standards",
  privacy: "Privacy Notice",
  accessibility: "Accessibility",
  nondiscrimination: "Nondiscrimination",
  terms: "Website Terms",
  "shelf-life": "Shelf-Life Test",
};

function conciseDescription(value) {
  const text = String(value || "").trim();
  if (text.length <= 160) return text;
  const candidate = text.slice(0, 157);
  const boundary = candidate.lastIndexOf(" ");
  const end = boundary >= 120 ? boundary : 157;
  return `${candidate.slice(0, end).replace(/[,:;.\s]+$/u, "")}…`;
}

function cleanPath(pathname = "/") {
  const value = pathname.split(/[?#]/u)[0] || "/";
  return value.length > 1 ? value.replace(/\/+$/u, "") : "/";
}

function publicationForPath(pathname) {
  return [...publications, ...economicOutlooks, ...securityReviews].find((publication) => publication.path === pathname);
}

function accessPublicationForPath(pathname) {
  return [...publications, ...economicOutlooks].find((publication) => publication.accessPath === pathname);
}

function breadcrumbsForPath(pathname, publication) {
  if (pathname === "/") return null;
  const items = [{ "@type": "ListItem", position: 1, name: "Home", item: SITE_ORIGIN }];
  if (publication || pathname.startsWith("/publication/")) {
    items.push({ "@type": "ListItem", position: 2, name: "Publications", item: `${SITE_ORIGIN}/publications` });
    if (publication) items.push({ "@type": "ListItem", position: 3, name: publication.title, item: `${SITE_ORIGIN}${publication.path}` });
  } else {
    const parts = pathname.split("/").filter(Boolean);
    let accumulated = "";
    parts.forEach((part, index) => {
      accumulated += `/${part}`;
      items.push({
        "@type": "ListItem",
        position: index + 2,
        name: breadcrumbNames[part] || part.replace(/-/gu, " "),
        item: `${SITE_ORIGIN}${accumulated}`,
      });
    });
  }
  return { "@type": "BreadcrumbList", "@id": `${SITE_ORIGIN}${pathname}/#breadcrumb`, itemListElement: items };
}

const SCHOLAR_PROFILE = "https://scholar.google.com/citations?user=O1FiCLEAAAAJ";
const OLU_PERSON = {
  "@type": "Person",
  "@id": `${SITE_ORIGIN}/leadership#oluwabiyi-adeyemo`,
  name: "Dr. Oluwabiyi Adeyemo",
  jobTitle: "Director of Strategic Initiatives",
  url: `${SITE_ORIGIN}/leadership`,
  image: `${SITE_ORIGIN}/leadership/dr-oluwabiyi-adeyemo-headshot.jpg`,
  sameAs: [SCHOLAR_PROFILE],
};
const personFor = (name) => (/Adeyemo/u.test(name) ? { ...OLU_PERSON, worksFor: { "@id": ORGANIZATION_ID } } : { "@type": "Person", name });

function publicationSchema(publication, canonicalUrl) {
  return {
    "@type": publication.kind ? ["Report", "Article"] : ["Report", "ScholarlyArticle"],
    "@id": `${canonicalUrl}/#report`,
    name: publication.bibliographicTitle || `${publication.title}, ${publication.volume}`,
    alternateName: publication.subtitle,
    headline: publication.tagline || publication.displayTitle,
    description: publication.minimalMetadata ? publication.metaDescription : publication.abstract || publication.description,
    author: publication.author ? personFor(publication.author) : undefined,
    contributor: publication.contributor ? { "@type": "Person", name: publication.contributor } : undefined,
    publisher: { "@id": ORGANIZATION_ID },
    datePublished: publication.dateMachine || publication.date,
    dateModified: publication.dateModified,
    abstract: ["economic-outlook", "security-review"].includes(publication.kind) ? publication.abstract : undefined,
    isAccessibleForFree: true,
    isPartOf: publication.series ? { "@type": "CreativeWorkSeries", name: publication.series, publisher: { "@id": ORGANIZATION_ID } } : undefined,
    genre: publication.theme,
    inLanguage: publication.languageCode || "en-US",
    pagination: publication.pages,
    url: canonicalUrl,
    mainEntityOfPage: { "@id": `${canonicalUrl}/#webpage` },
    image: publication.socialImage ? [`${SITE_ORIGIN}${publication.socialImage}`, `${SITE_ORIGIN}${publication.cover}`] : `${SITE_ORIGIN}${publication.cover}`,
    keywords: publication.metadataKeywords || [publication.theme, "public-interest research", "systems intelligence"].filter(Boolean),
    identifier: [
      publication.isbn ? { "@type": "PropertyValue", propertyID: "ISBN", value: publication.isbn } : null,
      publication.doi ? { "@type": "PropertyValue", propertyID: "DOI", value: publication.doi } : null,
    ].filter(Boolean),
  };
}

export function getSeoForPath(inputPathname = "/") {
  const pathname = cleanPath(inputPathname);
  const publication = publicationForPath(pathname);
  const accessPublication = accessPublicationForPath(pathname);
  const canonicalPath = accessPublication ? accessPublication.accessPath : pathname;
  const canonicalUrl = `${SITE_ORIGIN}${canonicalPath === "/" ? "" : canonicalPath}`;
  const base = publication
    ? {
        title: (() => { const name = publication.bibliographicTitle || `${publication.title}, ${publication.volume}`; return /SozoRock/u.test(name) ? name : `${name} | SozoRock`; })(),
        description: publication.metaDescription || publication.description,
        pageType: "WebPage",
        ogType: "article",
        image: `${SITE_ORIGIN}${publication.socialImage || publication.cover}`,
      }
    : accessPublication
      ? {
          title: `Get ${accessPublication.bibliographicTitle || accessPublication.title} | SozoRock`,
          description: `Get free verified access to ${accessPublication.bibliographicTitle || accessPublication.title}.`,
          pageType: "WebPage",
          robots: "noindex, nofollow, noarchive",
        }
      : routeSeo[pathname] || {
          title: `Page not found | ${SITE_NAME}`,
          description: "The requested page is not available.",
          pageType: "WebPage",
          robots: "noindex, follow",
        };

  const description = conciseDescription(base.description);
  const image = base.image || DEFAULT_SOCIAL_IMAGE;
  const keywords = publication
    ? publication.metadataKeywords || [publication.theme, publication.title, "public-interest research", "systems intelligence"].filter(Boolean)
    : routeKeywords[pathname] || ["SozoRock Foundation", "public-interest research"];
  const breadcrumb = breadcrumbsForPath(pathname, publication);
  const graph = [
    {
      "@type": "NGO",
      "@id": ORGANIZATION_ID,
      name: SITE_NAME,
      legalName: "The SozoRock Foundation, Inc.",
      nonprofitStatus: "https://schema.org/Nonprofit501c3",
      taxID: "39-4736725",
      alternateName: "SozoRock Foundation",
      url: SITE_ORIGIN,
      logo: {
        "@type": "ImageObject",
        url: `${SITE_ORIGIN}/media/sozorock-logo.png`,
        width: 236,
        height: 48,
      },
      slogan: "Healthier communities. Stronger systems. A say in what’s next.",
      publishingPrinciples: `${SITE_ORIGIN}/standards`,
      ethicsPolicy: `${SITE_ORIGIN}/standards`,
      knowsAbout: [
        "health access",
        "health systems assurance",
        "public systems",
        "governance",
        "systems intelligence",
        "county evidence",
        "rural health",
        "rural equity",
        "community participation",
        "applied artificial intelligence",
        "workforce capacity",
        "health workforce",
        "cloud security",
        "AI literacy",
        "responsible AI",
        "public trust in AI",
      ],
      sameAs: ["https://x.com/srockfoundation", "https://www.instagram.com/srockfoundation/", "https://www.youtube.com/@srockfoundation"],
    },
    {
      "@type": "WebSite",
      "@id": WEBSITE_ID,
      url: SITE_ORIGIN,
      name: SITE_NAME,
      description: routeSeo["/"].description,
      publisher: { "@id": ORGANIZATION_ID },
      inLanguage: "en-US",
    },
    {
      "@type": base.pageType,
      "@id": `${canonicalUrl}/#webpage`,
      url: canonicalUrl,
      name: base.title,
      description,
      keywords: keywords.join(", "),
      isPartOf: { "@id": WEBSITE_ID },
      about: { "@id": ORGANIZATION_ID },
      breadcrumb: breadcrumb ? { "@id": breadcrumb["@id"] } : undefined,
      inLanguage: "en-US",
      primaryImageOfPage: { "@type": "ImageObject", url: image, width: 1200, height: 630 },
      mainEntity: publication ? { "@id": `${canonicalUrl}/#report` } : undefined,
    },
    breadcrumb,
    pathname === "/platforms/ai-lab"
      ? {
          "@type": "VideoObject",
          "@id": `${SITE_ORIGIN}/platforms/ai-lab#ai-lab-film`,
          name: "Eric is 85. Last week he knew nothing about AI.",
          description: "Eric, 85, a retired immigration lawyer, and Edward, a small business owner, on what they learned at the free weekly classes of the SozoRock AI Lab in Albany, New York State.",
          thumbnailUrl: [`${SITE_ORIGIN}/media/ai-lab/ai-lab-film-poster.jpg`],
          uploadDate: "2026-10-28T20:07:20Z",
          duration: "PT1M42S",
          contentUrl: `${SITE_ORIGIN}/media/ai-lab/ai-lab-film-1080.mp4`,
          inLanguage: "en-US",
          publisher: { "@id": ORGANIZATION_ID },
        }
      : null,
    ...Object.entries(films).filter(([, film]) => film.path === pathname).map(([name, film]) => ({
      "@type": "VideoObject",
      "@id": canonicalUrl + "/#film-" + name,
      name: film.title,
      description: film.script[0],
      thumbnailUrl: [SITE_ORIGIN + "/media/films/" + name + ".webp"],
      contentUrl: SITE_ORIGIN + (name === "foundation" ? "/media/foundation-film-1080.mp4" : "/media/films/" + name + ".mp4"),
      duration: "PT" + film.duration + "S",
      uploadDate: "2026-12-13",
      publisher: { "@id": ORGANIZATION_ID },
      inLanguage: "en-US",
    })),
    publication ? publicationSchema(publication, canonicalUrl) : null,
    pathname === "/leadership"
      ? {
          "@type": "ItemList",
          "@id": `${canonicalUrl}/#leadership`,
          name: "Leadership",
          itemListElement: leaders.map((leader, index) => ({
            "@type": "ListItem",
            position: index + 1,
            item: /Adeyemo/u.test(leader.name) ? personFor(leader.name) : { "@type": "Person", name: leader.name, jobTitle: leader.title, worksFor: { "@id": ORGANIZATION_ID } },
          })),
        }
      : null,
  ].filter(Boolean);

  return {
    pathname,
    isNotFound: !publication && !accessPublication && !routeSeo[pathname],
    title: base.title,
    description,
    keywords: keywords.join(", "),
    canonicalUrl,
    robots: base.robots || "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",
    ogType: base.ogType || "website",
    image,
    imageWidth: 1200,
    imageHeight: 630,
    socialTitle: publication?.shareTitle,
    socialDescription: publication?.shareDescription ? conciseDescription(publication.shareDescription) : undefined,
    imageAlt: publication ? publication.imageAlt || `${publication.title}${publication.volume ? `, ${publication.volume}` : ""} publication preview` : "The SozoRock Foundation. Healthier communities. Stronger systems. A say in what’s next.",
    schema: { "@context": "https://schema.org", "@graph": graph },
    publication,
  };
}
