import {to, type Page} from './site';

// The menu and the footer are both drawn from this one list.
type Item = [page: Page, label: string, section?: string];
export const groups: {label: string; page: Page; items: Item[]}[] = [
  {label: 'Our work', page: 'work', items: [['health-access', 'SozoRock Health'], ['health-access-day', 'Health Access Day'], ['primary-care', 'Primary Care Access Program'], ['workforce', 'Workforce Capacity'], ['ai-society', 'AI & Society'], ['ai-lab', 'SozoRock AI Lab']]},
  {label: 'Insights & Research', page: 'research', items: [['research', 'Policy to Practice', 'policy-to-practice'], ['research', 'SozoRock Outlook', 'outlooks'], ['research', 'SozoRock Security Review', 'security-reviews'], ['shelf-life', 'The Shelf-Life Test']]},
  {label: 'Events', page: 'events', items: [['events', 'Firesides', 'fireside'], ['events', 'Working Roundtables', 'roundtable'], ['events', 'Who Decides? Forum', 'who-decides'], ['health-access-day', 'Health Access Day'], ['events', 'Past events', 'past-events']]},
  {label: 'About', page: 'about', items: [['about', 'About us'], ['leadership', 'Leadership'], ['contact', 'Contact']]}
];
export const legal: [Page, string][] = [['privacy', 'Privacy Policy'], ['terms', 'Terms of Use'], ['accessibility', 'Accessibility'], ['nondiscrimination', 'Nondiscrimination']];
export const href = ([page, , section]: Item) => to(page, section);
export const slug = (t: string) => t.toLowerCase().match(/[a-z]+/g)!.join('-');
