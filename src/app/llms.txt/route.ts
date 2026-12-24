import {meta} from '@/content/meta';
import {origin, pages, paths, type Page} from '@/lib/site';

export const dynamic = 'force-static';
const sections: [string, Page[]][] = [
  ['Our work', ['work', 'health-access', 'health-access-day', 'primary-care', 'workforce', 'ai-society', 'ai-lab']],
  ['Insights & Research', [...pages.filter(p => meta[p][2]), 'research', 'shelf-life']],
  ['Events', ['events']],
  ['About', ['about', 'leadership', 'get-involved', 'support', 'contact']]
];
// A plain summary of the site for AI answers.
export const GET = () => new Response(`# The SozoRock Foundation\n\n> The SozoRock Foundation, Inc. is a 501(c)(3) public charity (EIN 39-4736725) in Albany, New York State. It works on health access, workforce capacity and trusted AI.\n\n${sections.map(([t, list]) => `## ${t}\n${list.map(p => `- [${meta[p][0]}](${origin + paths[p]}): ${meta[p][1]}`).join('\n')}`).join('\n\n')}\n`.replace(/SozoRock Health\b/g, 'SozoRock® Health'));
