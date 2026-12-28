import { MetadataRoute } from 'next';
import { LOCAL_CITIES_SEO, SERVICES_SEO, SITE_CONFIG } from '@/lib/seo-config';
import { WEDDING_CITIES_SEO } from '@/lib/wedding-cities-seo';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = SITE_CONFIG.url;
  const currentDate = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: baseUrl,
      lastModified: currentDate,
      changeFrequency: 'weekly',
      priority: 1.0,
    },
    {
      url: `${baseUrl}/best-wedding-invite-website-designers`,
      lastModified: currentDate,
      changeFrequency: 'weekly',
      priority: 1.0,
    },
    {
      url: `${baseUrl}/wedding-invitations`,
      lastModified: currentDate,
      changeFrequency: 'weekly',
      priority: 1.0,
    },
    {
      url: `${baseUrl}/services`,
      lastModified: currentDate,
      changeFrequency: 'weekly',
      priority: 0.95,
    },
  ];

  const serviceRoutes: MetadataRoute.Sitemap = SERVICES_SEO.map((service) => ({
    url: `${baseUrl}/services/${service.slug}`,
    lastModified: currentDate,
    changeFrequency: 'weekly',
    priority: service.slug === 'web-development' || service.slug === 'wedding-e-invites' ? 0.95 : 0.9,
  }));

  const locationRoutes: MetadataRoute.Sitemap = LOCAL_CITIES_SEO.map((loc) => ({
    url: `${baseUrl}/locations/${loc.slug}`,
    lastModified: currentDate,
    changeFrequency: 'monthly',
    priority: 0.85,
  }));

  const weddingCityRoutes: MetadataRoute.Sitemap = WEDDING_CITIES_SEO.map((loc) => ({
    url: `${baseUrl}/wedding-invite-designers/${loc.slug}`,
    lastModified: currentDate,
    changeFrequency: 'weekly',
    priority: 0.9,
  }));

  return [...staticRoutes, ...weddingCityRoutes, ...serviceRoutes, ...locationRoutes];
}
