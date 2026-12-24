import type {MetadataRoute} from 'next';
import {meta} from '@/content/meta';

export const dynamic = 'force-static';
export default function manifest(): MetadataRoute.Manifest {
  return {name: 'The SozoRock Foundation', short_name: 'SozoRock', description: meta.home[1], start_url: '/', display: 'browser', background_color: '#FFFFFF', theme_color: '#0644AD', icons: [192, 512].map(n => ({src: `/icon-${n}.png`, sizes: `${n}x${n}`, type: 'image/png'}))};
}
