import type { MetadataRoute } from 'next';
import { SITE } from '../lib/site';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: SITE.name,
    short_name: SITE.shortName,
    description:
      'Residential and commercial pest control services based in Mugappair West, Chennai.',
    start_url: '/',
    display: 'standalone',
    background_color: '#f6f5ef',
    theme_color: '#17382b',
    icons: [
      {
        src: '/icon.png',
        sizes: '256x256',
        type: 'image/png',
      },
    ],
  };
}
