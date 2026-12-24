import type {Metadata} from 'next';
import {notFound} from 'next/navigation';
import {Shell} from '@/components/Shell';
import {content} from '@/content/pages';
import {meta} from '@/content/meta';
import {linkedData} from '@/lib/linked-data';
import {origin, pages, paths, share} from '@/lib/site';

type Props = {params: Promise<{path?: string[]}>};
const find = async ({params}: Props) => { const address = '/' + ((await params).path ?? []).join('/'); return pages.find(p => paths[p] === address); };

export const dynamicParams = false;
export const generateStaticParams = () => pages.map(p => ({path: paths[p].split('/').filter(Boolean)}));

export async function generateMetadata(props: Props): Promise<Metadata> {
  const page = await find(props); if (!page) return {};
  const mark = (t: string) => t.replace(/SozoRock Health\b/g, 'SozoRock® Health');
  const [title, description, kind, work] = [mark(meta[page][0]), mark(meta[page][1]), meta[page][2], meta[page][3]], image = {url: share(page), width: 1200, height: 630, type: 'image/jpeg', alt: title};
  const shared = {siteName: 'The SozoRock Foundation', locale: 'en_US', title, description, url: paths[page], images: [image]};
  // Citation tags let library catalogs and research search engines list each report correctly.
  const authors = work && ['Adeyemo, Oluwabiyi', ...(work.contributor ? [work.contributor.replace(/^(.+) (\S+)$/, '$2, $1')] : [])];
  const citation: Record<string, string | string[]> = work && authors ? {
    citation_title: work.name ?? title, citation_author: authors, citation_publication_date: work.date.replaceAll('-', '/'),
    citation_technical_report_institution: 'The SozoRock Foundation', citation_technical_report_number: `${work.series}, ${work.no}`, citation_language: 'en',
    ...(work.isbn && {citation_isbn: work.isbn}), ...(work.doi && {citation_doi: work.doi}), ...(work.pdf && {citation_pdf_url: `${origin}${paths[page]}.pdf`})
  } : {};
  return {
    title, description, other: citation, alternates: {canonical: paths[page]},
    robots: {index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1, 'max-video-preview': -1},
    openGraph: kind ? {...shared, type: 'article', publishedTime: work?.date} : {...shared, type: 'website'},
    twitter: {card: 'summary_large_image', site: '@srockfoundation', title, description, images: [{url: image.url, alt: title}]}
  };
}

export default async function Route(props: Props) {
  const page = await find(props); if (!page) notFound();
  const Body = content[page];
  return (
    <Shell page={page}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{__html: linkedData(page)}} />
      <Body />
    </Shell>
  );
}
