import type { MetadataRoute } from 'next';
import { LEGAL_LINKS } from '@/lib/legal';
import { SITE_URL } from '@/lib/site';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${SITE_URL}/`, changeFrequency: 'monthly', priority: 1 },
    ...LEGAL_LINKS.map(({ slug }) => ({
      url: `${SITE_URL}/${slug}/`,
      changeFrequency: 'yearly' as const,
      priority: 0.5,
    })),
  ];
}
