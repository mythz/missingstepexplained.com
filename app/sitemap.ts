import type { MetadataRoute } from 'next';
import { absoluteUrl } from '../lib/paths';
import { publishedVideos, videoDate } from '../lib/videos';

export const dynamic = 'force-static';

/** Static routes plus every published video page; unreleased videos are never listed. */
export default function sitemap(): MetadataRoute.Sitemap {
  const videos = publishedVideos();
  const latest = videos[0] ? videoDate(videos[0]) ?? undefined : undefined;
  const pages: { path: string; lastModified?: string }[] = [
    { path: '/', lastModified: latest }, { path: '/videos/', lastModified: latest }, { path: '/about/' },
    ...videos.map(v => ({ path: `/videos/${v.slug}/`, lastModified: videoDate(v) ?? undefined })),
  ];
  return pages.flatMap(({ path, lastModified }) => {
    const url = absoluteUrl(path);
    return url ? [{ url, ...(lastModified ? { lastModified } : {}) }] : [];
  });
}
