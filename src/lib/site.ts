// Every address on the site. Page files link with to('page') or to('page', 'section'), so an address changes in one place.
export const origin = 'https://www.sozorockfoundation.org';
export const health = 'https://health.sozorockfoundation.org';
export const lab = 'https://ai-lab.sozorockfoundation.org';

export const paths = {
  home: '/',
  work: '/platforms',
  'health-access': '/platforms/health',
  'health-access-day': '/health-access-day',
  'primary-care': '/primary-care',
  workforce: '/workforce',
  'ai-society': '/ai-society',
  'ai-lab': '/platforms/ai-lab',
  research: '/publications',
  'security-review-2': '/publication/security-review-no-2',
  'security-review-1': '/publication/security-review-no-1',
  'security-review-2-full': '/publication/security-review-no-2/full-review',
  'security-review-1-full': '/publication/security-review-no-1/full-review',
  outlook: '/publication/economic-outlook-december-2026',
  'outlook-october': '/publication/economic-outlook-october-2026',
  'health-systems-assurance': '/publication/hsa-v1-2026',
  'rural-governance': '/publication/rrg-v1-2025',
  'rural-equity': '/publication/rebs-v1-2025',
  'shelf-life': '/shelf-life',
  events: '/events',
  about: '/about',
  leadership: '/leadership',
  'get-involved': '/get-involved',
  support: '/support',
  contact: '/contact',
  privacy: '/privacy',
  terms: '/terms',
  accessibility: '/accessibility',
  nondiscrimination: '/nondiscrimination'
} as const;
export type Page = keyof typeof paths;
export const pages = Object.keys(paths) as Page[];

export const to = (page: Page, section = '') => paths[page] + (section && `#${section}`);
export const asset = (list: string) => list.replace(/(^|, )(?=(img|media)\/)/g, '$1/');

// Where a page sits: the trail above its headline and in search results.
const parent: Partial<Record<Page, Page>> = {
  'health-access': 'work', 'health-access-day': 'health-access', 'primary-care': 'health-access', workforce: 'work', 'ai-society': 'work', 'ai-lab': 'work',
  'security-review-2': 'research', 'security-review-1': 'research', 'security-review-2-full': 'security-review-2', 'security-review-1-full': 'security-review-1', outlook: 'research', 'outlook-october': 'research', 'health-systems-assurance': 'research',
  'rural-governance': 'research', 'rural-equity': 'research', 'shelf-life': 'research', leadership: 'about', contact: 'about', support: 'get-involved'
};
export const trail = (page: Page): Page[] => { const up: Page[] = []; for (let p: Page | undefined = page; p; p = parent[p]) up.unshift(p); return up; };

// A full review shares its summary page's card picture.
export const share = (page: Page) => `/share/${page.replace('-full', '')}.jpg`;

// Reports open directly, with no sign-up. The file sits beside its page's address.
export const report = (page: Page) => paths[page] + '.pdf';
