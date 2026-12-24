import type {MetadataRoute} from 'next';
import {origin, pages, paths} from '@/lib/site';

export const dynamic = 'force-static';
const lastModified = new Date().toISOString().slice(0, 10);
export default function sitemap(): MetadataRoute.Sitemap { return pages.map(p => ({url: origin + paths[p], lastModified})); }
