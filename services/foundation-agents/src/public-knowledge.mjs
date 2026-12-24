export const PUBLIC_KNOWLEDGE_VERSION = "2026-12-24-website";

// Facts here follow the live pages. Change them when the pages change.
const primaryCareAccessSummary = "The Primary Care Access Program gives New Yorkers with a chronic condition and financial need a doctor for the whole year. One year includes primary care for 12 months, telehealth from home, help with transportation and health education. It is open to people aged 64 or younger, one person per household, in any of New York's 62 counties. Joining the list does not enroll you or promise a place. All care is delivered by licensed providers. The program is not health insurance.";

export const PUBLIC_ROUTES = Object.freeze({
  platforms: { label: "Our work", href: "/platforms" },
  health: { label: "SozoRock® Health", href: "/platforms/health" },
  accessDay: { label: "Health Access Day", href: "/health-access-day" },
  primaryCare: { label: "Primary Care Access Program", href: "/primary-care" },
  workforce: { label: "Workforce Capacity", href: "/workforce" },
  aiSociety: { label: "AI & Society", href: "/ai-society" },
  aiLab: { label: "SozoRock AI Lab", href: "/platforms/ai-lab" },
  publications: { label: "Insights & Research", href: "/publications" },
  events: { label: "Events", href: "/events" },
  partner: { label: "Get involved", href: "/get-involved" },
  support: { label: "Support our work", href: "/support" },
  standards: { label: "Our standards", href: "/about#standards" },
  about: { label: "About us", href: "/about" },
});

export function publicKnowledgeSnapshot() {
  return {
    version: PUBLIC_KNOWLEDGE_VERSION,
    purpose: "The SozoRock Foundation is a New York public charity that works on health access, workforce capacity and trusted AI, starting with rural and underserved communities.",
    platforms: {
      health: `SozoRock® Health brings care to places people already trust. Health Equity Hubs offer a private room, a SozoRock secure tablet and secure Wi-Fi for telehealth visits with licensed providers. Health Access Day brings health education, interpretation and screenings by licensed providers to every region of New York. ${primaryCareAccessSummary}`,
      workforce: "Workforce Capacity builds job-ready skills on real projects, with mentors and written feedback. It is open to everyone ready to learn. In collaboration with Capella University, graduate students take part in the SozoRock Resilience and AI-Agent Risk Lab. Capella University keeps academic oversight and grading.",
      aiSociety: "AI & Society puts the people AI affects in the room with the leaders who decide how it is used, then publishes what they recommend. Its public forum is called Who Decides?",
      aiLab: "SozoRock AI Lab runs free classes every Tuesday in Albany, New York State, and has its own website.",
      cbcap: "The county health profiles are free public data for community health planning, on their own website.",
      research: "Insights & Research holds the Rural Equity Blueprint, Rethinking Rural Governance and Health Systems Assurance series, SozoRock Outlook and SozoRock Security Review. Every report is free, with no sign-up.",
    },
    engagement: {
      partner: "Libraries, counties, universities, employers, funders and licensed providers can use Get involved to say what their community needs.",
      support: "Support our work explains how to fund care, learning and research. Contributions are tax deductible.",
    },
    evidencePolicy: "Distinguish planned work, observed activity, modeled estimates and measured outcomes. Never turn participation, funding or a proposed partnership into an endorsement or an achieved result.",
    publicationPolicy: "Use only the Foundation's publication pages. Never invent a DOI, ISBN, release, award, partner, metric or publication status.",
    safety: "This guide helps people find pages. It does not give medical, legal, financial, emergency or eligibility advice and must not collect sensitive information.",
    routes: PUBLIC_ROUTES,
  };
}

const boundaryMessages = Object.freeze({
  none: null,
  privacy: "Please do not share personal, patient, student, employee, financial, legal, account or other sensitive information.",
  medical: "For medical questions, contact a qualified health professional. This website navigator can only help you find Foundation programs and public information.",
  emergency: "If this may be an emergency, contact local emergency services now. This website navigator cannot provide emergency help.",
  out_of_scope: "I can help you find SozoRock Foundation pages on health access, workforce capacity, AI & Society, research, events and ways to get involved.",
});

export function normalizePublicAnswer(value) {
  const answer = typeof value?.answer === "string" ? value.answer.trim().slice(0, 1200) : "";
  const keys = Array.isArray(value?.linkKeys) ? value.linkKeys : [];
  const seen = new Set();
  const links = keys.filter((key) => Object.hasOwn(PUBLIC_ROUTES, key) && !seen.has(key) && seen.add(key)).slice(0, 3).map((key) => ({ key, ...PUBLIC_ROUTES[key] }));
  const boundary = Object.hasOwn(boundaryMessages, value?.boundary) ? value.boundary : "out_of_scope";
  return { answer: answer || boundaryMessages.out_of_scope, links, notice: boundaryMessages[boundary], knowledgeVersion: PUBLIC_KNOWLEDGE_VERSION };
}

function includesAny(value, terms) {
  return terms.some((term) => value.includes(term));
}

export function resolvePublicNavigation(question) {
  const value = String(question || "").toLowerCase();
  if (includesAny(value, ["emergency", "911", "urgent danger", "life threatening"])) return normalizePublicAnswer({ answer: "This website guide cannot provide emergency help.", linkKeys: [], boundary: "emergency" });
  if (includesAny(value, ["medical advice", "diagnosis", "symptom", "medication", "treatment"])) return normalizePublicAnswer({ answer: "I can only help you find the Foundation's health programs and information.", linkKeys: ["health"], boundary: "medical" });
  if (includesAny(value, ["capella", "capstone", "experiential learning", "applied learning", "work-based learning", "workforce development", "graduate learner", "cybersecurity learner", "university nonprofit", "university collaboration", "student project", "iam", "grc"])) {
    return normalizePublicAnswer({ answer: "Workforce Capacity gives people experience on real projects, with a mentor and written feedback. It is open to everyone ready to learn. In collaboration with Capella University, graduate students take part in the SozoRock Resilience and AI-Agent Risk Lab. Capella University keeps academic oversight and grading.", linkKeys: ["workforce", "partner"], boundary: "none" });
  }
  if (includesAny(value, ["cloud credit", "cloud credits", "ai credit", "ai credits", "technology credit", "sponsor", "sponsorship", "funder", "funding", "in-kind", "in kind", "technology partner"])) return normalizePublicAnswer({ answer: "Funders and technology partners can support care, learning and research. The Foundation keeps support separate from what its research concludes.", linkKeys: ["support", "partner"], boundary: "none" });
  if (includesAny(value, ["who decides", "ai society", "ai governance", "human review", "community participation", "algorithmic decision", "automated decision"])) return normalizePublicAnswer({ answer: "AI & Society puts the people AI affects in the room with the leaders who decide how it is used, then publishes what they recommend. Its public forum is called Who Decides?", linkKeys: ["aiSociety", "events"], boundary: "none" });
  if (includesAny(value, ["publication", "paper", "report", "research", "doi", "isbn", "citation"])) return normalizePublicAnswer({ answer: "Insights & Research holds our reports on rural health, governance, digital health, the economy and security. Every report is free, with no sign-up.", linkKeys: ["publications"], boundary: "none" });
  if (includesAny(value, ["event", "calendar", "attend", "registration", "fireside", "roundtable"])) return normalizePublicAnswer({ answer: "Events covers Firesides, Working Roundtables, the Who Decides? Forum and Health Access Day. Leave your email to hear first when a date is set, or host one where you live.", linkKeys: ["events", "accessDay", "aiSociety"], boundary: "none" });
  if (includesAny(value, ["partner", "partnership", "pilot", "hub", "briefing", "organization", "public sector", "institutional inquiry", "university", "employer"])) return normalizePublicAnswer({ answer: "Libraries, counties, universities, employers, funders and licensed providers can work with us. Get involved shows what each one brings and gets.", linkKeys: ["partner", "platforms"], boundary: "none" });
  if (includesAny(value, ["donate", "fund", "support", "contribute"])) return normalizePublicAnswer({ answer: "Contributions fund care, learning and research. They are tax deductible.", linkKeys: ["support", "partner"], boundary: "none" });
  if (includesAny(value, ["artificial intelligence", "ai lab", "ai learning", "applied ai", "automation"])) return normalizePublicAnswer({ answer: "SozoRock AI Lab runs free AI classes every Tuesday in Albany, New York State. AI & Society gives the public a say in how AI is used.", linkKeys: ["aiLab", "aiSociety"], boundary: "none" });
  if (includesAny(value, ["cb-cap", "cbcap", "county profile", "county data", "place intelligence"])) return normalizePublicAnswer({ answer: "The county health profiles give free local data for community health planning. Start on the SozoRock® Health page and choose a county.", linkKeys: ["health", "publications"], boundary: "none" });
  if (includesAny(value, ["primary care", "chronic condition", "a doctor"])) return normalizePublicAnswer({ answer: primaryCareAccessSummary, linkKeys: ["primaryCare", "health"], boundary: "none" });
  if (includesAny(value, ["access day", "screening"])) return normalizePublicAnswer({ answer: "Health Access Day brings health education, interpretation and screenings by licensed providers to every region of New York.", linkKeys: ["accessDay", "health"], boundary: "none" });
  if (includesAny(value, ["health", "underserved", "telehealth"])) return normalizePublicAnswer({ answer: "SozoRock® Health brings care to places people already trust, through Health Equity Hubs, the Primary Care Access Program and Health Access Day. All care is delivered by licensed providers.", linkKeys: ["health", "primaryCare", "accessDay"], boundary: "none" });
  if (includesAny(value, ["institute", "institutional learning", "public systems", "governance", "assurance"])) return normalizePublicAnswer({ answer: "Our research series cover rural health, county governance, digital health and security. Every report is free, with no sign-up.", linkKeys: ["publications", "events"], boundary: "none" });
  if (includesAny(value, ["platform", "program", "what do you do", "foundation work"])) return normalizePublicAnswer({ answer: "We work on health access, workforce capacity and AI in society, starting with rural and underserved communities in New York State.", linkKeys: ["platforms", "about", "partner"], boundary: "none" });
  if (includesAny(value, ["standard", "privacy", "accessibility", "responsible", "evidence", "correction", "funding disclosure"])) return normalizePublicAnswer({ answer: "Our standards explain how we check evidence, correct errors and keep support separate from findings.", linkKeys: ["standards", "about"], boundary: "none" });
  if (includesAny(value, ["about", "leadership", "who is", "mission", "purpose"])) return normalizePublicAnswer({ answer: "The SozoRock Foundation is a New York public charity working on health access, workforce capacity and trusted AI.", linkKeys: ["about", "platforms"], boundary: "none" });
  return normalizePublicAnswer({ answer: "", linkKeys: ["platforms", "about"], boundary: "out_of_scope" });
}