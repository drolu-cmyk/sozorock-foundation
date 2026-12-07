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
    label: "You",
    example: "Health record",
    secret: 50,
    switchYears: 3,
    secretHelp: "Count from today. A health record stays personal for the rest of your life.",
    switchHelp: "This is the time your bank, doctor and apps need to upgrade.",
    actionsTitle: "What you can do now",
    actions: [
      "Ignore any text, email or call about a ‘quantum upgrade.’ Open your bank or provider app directly.",
      "Turn on automatic updates on your phone and computer; the new locks arrive through updates.",
      "Ask your bank, insurer and health portal when they will support post-quantum encryption.",
    ],
  },
  business: {
    label: "Business",
    example: "Trade secret or customer data",
    secret: 20,
    switchYears: 5,
    secretHelp: "Count from today. Trade secrets and customer data can stay valuable for decades.",
    switchHelp: "This is the time to find, test and replace encryption across your systems and vendors.",
    actionsTitle: "What your business can do now",
    actions: [
      "List where encryption protects your data: websites, VPNs, payments, backups, software signing.",
      "Ask every vendor for its post-quantum date; CISA publishes the questions to use.",
      "Protect the longest-lived data first: contracts, customer records, product plans.",
    ],
  },
  government: {
    label: "Government",
    example: "Classified or citizen records",
    secret: 25,
    switchYears: 7,
    secretHelp: "Count from today. Classified and citizen records are often protected for 25 years or more.",
    switchHelp: "This is the time to find, fund and replace encryption across agency systems and contracts.",
    actionsTitle: "What government can do now",
    actions: [
      "Inventory vulnerable cryptography and fund the work against the December 31, 2030 federal deadline.",
      "Train staff every quarter, not once a year; the threat moves as AI moves.",
      "Require post-quantum readiness in every new procurement.",
    ],
  },
};

export const years = (value) => `${value} ${value === 1 ? "year" : "years"}`;
export const secretLabel = (value) => (value >= LIMITS.secret.max ? "Lifetime" : years(value));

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
    title: { exposed: "Exposed today", close: "Cutting it close", inside: "Inside your margin" }[verdict],
    value: Math.abs(margin),
    unit: margin < 0 ? `${margin === -1 ? "year" : "years"} still sensitive after Q-Day` : `${margin === 1 ? "year" : "years"} of margin`,
    bar: {
      protectedPct: pct(Math.min(need, q)),
      exposedPct: pct(Math.max(0, need - q)),
      marginPct: pct(Math.max(0, q - need)),
    },
  };
}
