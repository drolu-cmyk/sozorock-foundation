import {meta, service} from '@/content/meta';
import {groups} from './nav';
import {origin, paths, share as card, trail, type Page} from './site';

// The same page, described for search engines and AI answers (schema.org). The author is a name only: no profile links and no address.
const id = origin + '/#organization';
const me = {'@id': id};
const city = {'@type': 'PostalAddress', addressLocality: 'Albany', addressRegion: 'NY', addressCountry: 'US'};
const organization = {
  '@type': 'NGO', '@id': id, name: 'The SozoRock Foundation', legalName: 'The SozoRock Foundation, Inc.', nonprofitStatus: 'https://schema.org/Nonprofit501c3', taxID: '39-4736725', url: origin + '/',
  logo: {'@type': 'ImageObject', url: origin + '/icon-512.png', width: 512, height: 512}, areaServed: {'@type': 'State', name: 'New York'},
  knowsAbout: ['Health equity', 'Rural health', 'Barriers to care', 'Primary care access', 'Telehealth', 'Health literacy', 'Chronic disease prevention', 'Health workforce development', 'AI governance', 'Cyber resilience'],
  slogan: 'Healthier communities. Stronger systems. A say in what’s next.', address: city, publishingPrinciples: origin + '/about#standards',
  sameAs: ['https://x.com/srockfoundation', 'https://www.instagram.com/srockfoundation', 'https://www.youtube.com/@srockfoundation']
};
const kinds: Partial<Record<Page, string>> = {about: 'AboutPage', contact: 'ContactPage', research: 'CollectionPage', events: 'CollectionPage'};
const labels = Object.fromEntries(groups.flatMap(g => [[g.page, g.label], ...g.items.filter(i => !i[2]).map(i => [i[0], i[1]])]));
export const nameOf = (page: Page): string => page === 'home' ? 'Home' : page === 'work' || page === 'research' || page === 'events' || page === 'about' ? {work: 'Our work', research: 'Insights & Research', events: 'Events', about: 'About us'}[page] : labels[page] ?? (page.endsWith('-full') ? 'Full review' : meta[page][3] ? [meta[page][3]!.series.replace(/ Series$/, ''), meta[page][3]!.no].join(', ') : page === 'get-involved' ? 'Get involved' : page === 'support' ? 'Support our work' : meta[page][0].split(' | ')[0]);

// The films on each page, so search engines can list them.
export const films: Partial<Record<Page, [file: string, name: string, about: string, seconds: number][]>> = {
  home: [['launch', 'You always knew: The SozoRock Foundation', 'What The SozoRock Foundation does for communities across New York, from health access to workforce skills and AI.', 87]],
  about: [['doors', 'We open doors: The SozoRock Foundation', 'The SozoRock Foundation opens doors to care, skills and a say in AI.', 23]],
  'health-access-day': [['had', 'Health Access Day', 'How Health Access Day brings licensed care, health education and technology to a community.', 65], ['regions', 'Health Access Day in all ten regions of New York', 'The need in each of the ten regions of New York, and what Health Access Day brings.', 36]],
  'security-review-2': [['ssr2', 'SozoRock Security Review No. 2', 'The questions and findings of SozoRock Security Review No. 2.', 139]],
  'security-review-1': [['ssr1', 'SozoRock Security Review No. 1', 'The questions and findings of SozoRock Security Review No. 1.', 50]],
  'shelf-life': [['shelf-life', 'The Shelf-Life Test, explained by Dr. Oluwabiyi Adeyemo', 'What harvest now, decrypt later means for people, businesses and government.', 75]]
};

export function linkedData(page: Page) {
  const [title, description, kind, work] = meta[page], url = origin + paths[page], share = origin + card(page), about = service[page];
  const graph: object[] = [
    page === 'home' ? organization : page === 'contact' ? {...organization, address: {...city, streetAddress: '69 State Street, Suite 1300', postalCode: '12207'}} : {'@type': 'NGO', '@id': id, name: organization.name, url: organization.url},
    {'@type': 'WebSite', '@id': origin + '/#website', url: origin + '/', name: organization.name, publisher: me, inLanguage: 'en-US'},
    {'@type': kinds[page] ?? 'WebPage', '@id': url + '#webpage', url, name: title, description, isPartOf: {'@id': origin + '/#website'}, about: me, primaryImageOfPage: share, inLanguage: 'en-US'}
  ];
  if (page !== 'home') graph.push({'@type': 'BreadcrumbList', itemListElement: (['home', ...trail(page)] as Page[]).map((p, i) => ({'@type': 'ListItem', position: i + 1, name: nameOf(p), item: origin + paths[p]}))});
  if (about) graph.push({'@type': 'Service', '@id': url + '#service', name: about[0], serviceType: about[1], description, url, provider: me, areaServed: {'@type': 'State', name: 'New York'}, audience: {'@type': 'Audience', audienceType: about[2]}});
  for (const [file, name, description, seconds] of films[page] ?? []) graph.push({'@type': 'VideoObject', '@id': `${url}#film-${file}`, name, description, thumbnailUrl: `${origin}/media/${file}.webp`, contentUrl: `${origin}/media/${file}.mp4`, uploadDate: '2026-12-24T12:00:00-05:00', duration: `PT${seconds}S`, publisher: me, inLanguage: 'en-US', isAccessibleForFree: true});
  if (kind && work) graph.push({
    '@type': kind, '@id': url + '#work', headline: title, name: work.name ?? title, description, image: share, datePublished: work.date, publisher: me, about: work.about,
    author: {'@type': 'Person', name: 'Oluwabiyi Adeyemo', jobTitle: 'Director of Strategic Initiatives', worksFor: me},
    contributor: work.contributor && {'@type': 'Person', name: work.contributor}, sameAs: work.doi && 'https://doi.org/' + work.doi,
    mainEntityOfPage: {'@id': url + '#webpage'}, isPartOf: {'@type': 'CreativeWorkSeries', name: work.series}, position: work.no, isAccessibleForFree: true, inLanguage: 'en-US',
    spatialCoverage: work.spatial && {'@type': 'AdministrativeArea', name: work.spatial},
    encoding: work.pdf && {'@type': 'MediaObject', encodingFormat: 'application/pdf', contentUrl: url + '.pdf'},
    identifier: [['ISBN', work.isbn], ['DOI', work.doi]].filter(i => i[1]).map(([propertyID, value]) => ({'@type': 'PropertyValue', propertyID, value}))
  });
  return JSON.stringify({'@context': 'https://schema.org', '@graph': graph}).replace(/</g, '\\u003c').replace(/SozoRock Health\b/g, 'SozoRock® Health');
}
