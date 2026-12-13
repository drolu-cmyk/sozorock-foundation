// Shelf-Life Test model. Pure functions only: the page keeps answers in memory and sends nothing.
// Mosca's inequality: data is exposed now when the years it must stay secret plus the years
// needed to switch encryption are greater than or equal to the years left before Q-Day.

export const LIMITS = {
  secret: { min: 1, max: 50 },
  switchYears: { min: 1, max: 15 },
  qDay: { min: 3, max: 20, initial: 8 },
};

export const AUDIENCES = {
  you: {
    label: "You", example: "A health record", secret: 50, switchYears: 3,
    secretHelp: "Think about how long a record could affect you.",
    switchHelp: "Consider the time a provider might need to update its systems.",
    actionsTitle: "Ask who protects your records",
    actions: ["Ask your bank or health provider how it protects records that need to stay private for many years.", "Use its usual contact information if a message asks you to install an update."],
  },
  business: {
    label: "Business", example: "A trade secret", secret: 20, switchYears: 5,
    secretHelp: "Use the time a business record might retain its value.",
    switchHelp: "Include planning, testing and work with suppliers.",
    actionsTitle: "Start with the longest commitments",
    actions: ["Identify the records that must stay private the longest.", "Ask suppliers how long they expect a change in encryption to take."],
  },
  government: {
    label: "Government", example: "A resident’s record", secret: 25, switchYears: 7,
    secretHelp: "Consider how long the agency needs to protect the record.",
    switchHelp: "Include approvals, funding, procurement and testing.",
    actionsTitle: "Plan around the people in the records",
    actions: ["Ask records managers and service owners to agree on confidentiality periods.", "Compare those periods with the time needed to fund and test changes."],
  },
};

export const years = (value) => `${value} ${value === 1 ? "year" : "years"}`;
export const secretLabel = (value) => (years(value));

const clamp = (value, { min, max }) => Math.min(max, Math.max(min, Math.round(Number(value) || min)));

export function shelfLife({ secret, switchYears, qDay }) {
  const s = clamp(secret, LIMITS.secret);
  const w = clamp(switchYears, LIMITS.switchYears);
  const q = clamp(qDay, LIMITS.qDay);
  const need = s + w;
  const margin = q - need;
  const verdict = margin <= 0 ? "exposed" : margin <= 3 ? "close" : "inside";
  const scale = Math.max(need, q);
  const pct = (value) => Math.round((value / scale) * 1000) / 10;
  return {
    secret: s,
    switchYears: w,
    qDay: q,
    need,
    margin,
    verdict,
    title: margin === 0 ? "No margin" : { exposed: "Time shortfall", close: "Cutting it close", inside: "Inside your margin" }[verdict],
    value: Math.abs(margin),
    unit: margin < 0 ? `${margin === -1 ? "year" : "years"} short` : `${margin === 1 ? "year" : "years"} of margin`,
    bar: {
      protectedPct: pct(Math.min(need, q)),
      exposedPct: pct(Math.max(0, need - q)),
      marginPct: pct(Math.max(0, q - need)),
    },
  };
}
