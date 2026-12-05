import type { MetadataRoute } from 'next';
import { SITE_URL, serviceSlugs } from '@/config/site';
import { blogPosts } from '@/content/blog';
import { legalDocs } from '@/content/legal';

const locale = 'tr';

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const u = (path: string) => `${SITE_URL}/${locale}${path}`;

  const main: MetadataRoute.Sitemap = [
    { url: u(''), lastModified: now, changeFrequency: 'weekly', priority: 1.0 },
    { url: u('/services'), lastModified: now, changeFrequency: 'monthly', priority: 0.9 },
    { url: u('/contact'), lastModified: now, changeFrequency: 'monthly', priority: 0.9 },
    { url: u('/about'), lastModified: now, changeFrequency: 'monthly', priority: 0.8 },
    { url: u('/rehberlik'), lastModified: now, changeFrequency: 'monthly', priority: 0.8 },
    { url: u('/references'), lastModified: now, changeFrequency: 'monthly', priority: 0.7 },
    { url: u('/blog'), lastModified: now, changeFrequency: 'weekly', priority: 0.8 },
  ];

  const services: MetadataRoute.Sitemap = serviceSlugs.map((slug) => ({
    url: u(`/services/${slug}`),
    lastModified: now,
    changeFrequency: 'monthly',
    priority: 0.8,
  }));

  const posts: MetadataRoute.Sitemap = blogPosts.map((p) => ({
    url: u(`/blog/${p.slug}`),
    lastModified: new Date(p.updatedAt),
    changeFrequency: 'monthly',
    priority: 0.7,
  }));

  const legal: MetadataRoute.Sitemap = legalDocs.map((d) => ({
    url: u(`/${d.slug}`),
    lastModified: now,
    changeFrequency: 'yearly',
    priority: 0.3,
  }));

  return [...main, ...services, ...posts, ...legal];
}
