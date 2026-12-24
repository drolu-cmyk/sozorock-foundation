import type {Metadata, Viewport} from 'next';
import type {ReactNode} from 'react';
import {origin} from '@/lib/site';
import '@/styles/site.css';
import '@/styles/pages.css';
import '@/styles/pubs.css';
import '@/styles/calm.css';

export const viewport: Viewport = {width: 'device-width', initialScale: 1, themeColor: '#0644AD'};
export const metadata: Metadata = {metadataBase: new URL(origin), referrer: 'strict-origin-when-cross-origin', icons: {icon: [{url: '/favicon.ico', sizes: 'any'}, {url: '/favicon.svg', type: 'image/svg+xml'}], apple: '/apple-touch-icon.png'}};

export default function Layout({children}: {children: ReactNode}) {
  return <html lang="en"><body>{children}</body></html>;
}
