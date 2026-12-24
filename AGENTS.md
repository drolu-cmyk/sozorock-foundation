# SozoRock Foundation website: rules

This repository is the live website of The SozoRock Foundation. These rules, set in December 2026, replace every earlier one.

## Words

- Plain, short and specific. Reading level grade 10 at most, 6 is better. Each section says the problem, who it affects, what SozoRock does and what to do next.
- Public words only: no internal planning terms, no claims of proof, no invented quotes, results, dates, sites or partners.
- The homepage headline stays: "Healthier communities. Stronger systems. A say in what's next."
- Write names in full. Name a collaborator only where the work is theirs. Walmart Spark Good is the only supporter named. Follow its brand rules.
- "SozoRock® Health" always carries the mark, right against the k. No other name does.
- "All care is delivered by licensed providers." Primary care: age 64 or younger, with no explanation, no membership and no start month. Stay silent on group size.
- Workforce Capacity is for everyone. It is not limited to cloud or security. Say "students" only for Capella University and student nurses.
- Contributions are tax deductible. EIN 39-4736725. Do not mention donor names, sponsor buttons or program totals.
- Leadership profiles carry no personal email, LinkedIn, ORCID or Google Scholar.
- Never caption a stock photo as our patients, learners or staff. Pictures across each page reflect all of New York.

## Data and research

- Every figure is recent, in context, and credited with its source and date. Label other people's findings as theirs.
- Three collections: Policy to Practice, SozoRock Outlook, SozoRock Security Review. Show the current edition first, then the earlier ones.
- Reports open directly. Never ask anyone to register.
- Keep `/publication/rrg-v1-2025` and `/publication/rebs-v1-2025`. Their DOI records point there.

## Design

- SozoRock blue `#0644AD` and `#071D3B`, white and pale blue. Instrument Sans. No cream, gradients, divider lines, boxed grids or bar charts.
- One button in a page opening. Menu and footer come from one list in `src/lib/nav.ts`.
- Films play only when asked, have captions and a strong first frame, and never repeat between pages. Play buttons do not cover words.
- Interface sounds mix with media that is already playing.
- Works at 320 to 1920 pixels, by keyboard, with reduced motion, and in under 2.5 seconds on a slow phone.

## Security and privacy

- `script-src 'self'`: no script inside a page, and no third-party script, font or tracker.
- Responses carry no personal data, ask browsers for no extra client data and send no reports to others. The live monitor checks this every six hours.
- Forms send only to `/api/contact` on this address. They never ask for health or financial details.
- Never commit mail or DNS credentials, internal plans or private correspondence.
- Keep the Sites runtime contract: `.openai/hosting.json`, `worker/index.js` and `tests/sites-worker.test.mjs`.

## Before a release

`npm run build`, `npm run check`, `npm run test:sites`, `npm run test:aws`, then look at the changed pages on a computer and a phone. SozoRock Health, AI Lab and CB-CAP have their own repositories.
