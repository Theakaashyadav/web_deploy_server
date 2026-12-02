import type { MetadataRoute } from 'next';
import { siteUrl, indexingAllowed } from '../lib/seo';
import { indexablePaths } from '../lib/service-routes';
export default function sitemap(): MetadataRoute.Sitemap {
  if(!indexingAllowed())return [];
  return indexablePaths.map(path => ({url:siteUrl+path}));
}
