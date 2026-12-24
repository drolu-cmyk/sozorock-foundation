import type {MetadataRoute} from 'next';
import {origin} from '@/lib/site';

export const dynamic = 'force-static';
// Search and answer engines that cite and link back are welcome. Model training stays opted out.
export default function robots(): MetadataRoute.Robots {
  return {rules: [{userAgent: ['*', 'OAI-SearchBot', 'ChatGPT-User', 'PerplexityBot', 'Claude-SearchBot', 'Claude-User'], allow: '/'}, {userAgent: 'GPTBot', disallow: '/'}], sitemap: origin + '/sitemap.xml'};
}
