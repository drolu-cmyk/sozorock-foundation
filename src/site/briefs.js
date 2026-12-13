// Web editions keep the original data groups, source keys, calendar and citations.
// The full publication and its download record stay intact.
const december = {
  summary: "A family deciding whether to renew coverage faces a different question from a hospital trying to hire. Both need to know what care will cost and whether services will be there when they need them.",
  intro: "National growth can hide pressure on household budgets. This edition looks at coverage, hiring, AI, cybersecurity and how institutions respond when a public service is at risk.",
  outlook_heading: "Which decisions can leaders make now?",
  outlook: "Help families compare costs after credits. Plan staffing around the work people do. Give patients a way to request human review. Check who can reach critical systems. Rehearse how to keep essential services available during a disruption.",
  methods: "The Foundation compared government records, surveys and incident reports available through December 1, 2026. Each source describes its own population. The Foundation conducted no survey and did not pool estimates.",
  context: {
    2: "KFF averaged the second lowest silver premium in each county before tax credits. KFF updated the 2027 figures on November 6, 2026.",
    4: "SozoRock calculated the shares using seasonally adjusted payrolls. The October 2026 estimates were preliminary and subject to revision.",
    5: "KFF surveyed 1,343 US adults from February 24 to March 2, 2026. Sampling error was about three percentage points for all respondents and larger for users. People could choose multiple reasons.",
    7: "The FBI Internet Crime Complaint Center counts complaints. Some incidents go unreported.",
    9: "Dates reflect publication or the start of a policy. The 2019 entry refers to $144.9 million in budget funding.",
    11: "The stage names come from the framework. Descriptions summarize the reference case in Delaware County, New York State.",
  },
  findings: {
    2: ["What families pay depends on tax credits", "Benchmark premiums rose sharply",
      "KFF puts the national monthly benchmark for a person aged 40 at $625 in 2026 and $703 in 2027. A family comparing plans needs the price after credits, the deductible and the list of participating providers.",
      "Some adults will face new Medicaid reporting requirements. Eligibility, exemptions and timing vary. The Congressional Budget Office figures in the report are projections."],
    4: ["Health care accounts for much of hiring", "Health care contributed disproportionately to job growth",
      "Health care accounted for 11.7 percent of US payroll jobs in October 2026 and 42.6 percent of the net jobs added over the previous year. The October figures were preliminary.",
      "A hospital planning a new service can ask which roles it will need to fill and which local training programs prepare people for those roles."],
    5: ["Patients want a person to decide", "Speed leads the reasons for using chatbots",
      "In KFF’s survey, 32 percent of US adults had used an AI chatbot for health information or advice in the past year. People could select several reasons for using one.",
      "Pew asked a different question. Only 3 percent of respondents would accept a diagnosis by AI alone. Health systems can explain when a clinician reviews an answer and how patients can ask questions."],
    7: ["Service interruptions can delay care", "Health care led reported ransomware complaints",
      "Health care and public health organizations filed 460 ransomware complaints with the FBI in 2025. Reports to the FBI capture only part of the problem.",
      "A health system can start by identifying which services depend on outside vendors. Ask who checks access and how patients will reach the service if the usual channel closes."],
    9: ["Warnings need an owner", "Canada issued warnings before reporting an incident",
      "Canada reported discovering an intrusion on November 25, 2026. The discovery date does not establish when the incident began. Early assessments of AI use remained uncertain.",
      "A warning gives leaders a chance to decide who must act, by when and how to confirm the response."],
    11: ["Public agencies can test their response", "The framework connects planning to daily operations",
      "Who sees a warning, who can authorize action and who can verify the result? Asking those questions together can reveal gaps between a policy and the people available to carry it out.",
      "The Foundation’s rural governance framework describes a way to test those responsibilities. The stages illustrate a planning process. They do not establish that a county has adopted it."],
  },
};

const october = {
  summary: "Two employers can spend similar amounts on family coverage while their workers pay very different shares. The same distinction matters in training and AI adoption. What changes for the people doing the work?",
  intro: "The October edition compares household costs, job openings and what employees know about their organization’s use of AI.",
  outlook_heading: "The outlook through October 2027",
  outlook: "Ask whether fewer people miss care because of cost, whether graduates stay employed after training and whether employers resolve errors in services that use AI. These are questions for the coming year.",
  methods: "The Foundation reviewed published statistics and surveys on October 27, 2026. The sources cover different populations and periods. Estimates remain separate. Labor projections describe a decade, while the outlook considers the coming year.",
  context: {
    3: "KFF surveyed 1,937 public and private employers outside the federal government with at least 10 workers from January to July 2026. The response rate was 11 percent. The employer share equals the premium less the worker share.",
    4: "The Bureau of Labor Statistics projects three percent growth across all occupations over a decade. Annual openings include transfers and exits from the workforce. Growth rates are rounded.",
    5: "Gallup surveyed US employees aged 18 and older. Occasional use means at least a few times a year. A clear plan means the employer explained how it intends to use AI. An employee could report both.",
  },
  findings: {
    3: ["Coverage can still leave care unaffordable", "Workers at smaller firms paid more",
      "In the Federal Reserve survey, 38 percent of adults with family income below $25,000 missed care because of cost. The share was 13 percent for those with family income of $100,000 or more.",
      "KFF found that covered workers at smaller firms paid $2,847 more on average toward family premiums. Employers can compare the amount a worker pays with the total cost of the plan."],
    4: ["Job growth and openings measure different things", "Security analysts have stronger projected growth",
      "Employment can fall even while employers recruit replacements. The Bureau of Labor Statistics counts openings created when people retire or move into a different occupation.",
      "Before launching a training cohort, ask employers which roles they expect to fill and what a new hire must be able to do."],
    5: ["Workers need clear guidance on AI", "Employee use grew faster than reported planning",
      "In August 2026, 53 percent of US employees surveyed by Gallup reported using AI at least occasionally. Only 26 percent reported that their organization had communicated a clear plan.",
      "The questions measure different things. A practical next step is to ask workers which tasks they may use AI for and who reviews the results."],
  },
};

const editions = { "economic-outlook-december-2026": december, "economic-outlook-october-2026": october };

export function webEdition(outlook) {
  const brief = editions[outlook.slug];
  if (!brief) return outlook.article;
  const sections = outlook.article.sections.map(section => {
    const [heading, finding, ...paragraphs] = brief.findings[section.exhibit];
    return { ...section, heading, finding, context: brief.context[section.exhibit], paragraphs };
  });
  return { ...outlook.article, ...brief, sections };
}
