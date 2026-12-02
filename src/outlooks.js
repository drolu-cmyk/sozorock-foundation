import december2026 from "./outlooks/december-2026.json" with { type: "json" };
import october2026 from "./outlooks/october-2026.json" with { type: "json" };

export const economicOutlooks = [december2026, october2026].sort((a, b) => b.dateMachine.localeCompare(a.dateMachine));
export const [latestOutlook, ...previousOutlooks] = economicOutlooks;
