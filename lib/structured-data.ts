import { channel, youtubeChannelUrl } from '../content/channel.ts';
import { isoDuration } from './format.ts';
import { absoluteUrl } from './paths.ts';
import { site } from './site.ts';
import { videoDate, type Video } from './videos.ts';

const abs = (path: string) => (site.url ? `${site.url}${path}` : undefined);

/** The channel as an Organization, plus the WebSite. */
export function channelStructuredData() {
  const url = absoluteUrl('/');
  return [
    { '@context': 'https://schema.org', '@type': 'Organization', name: channel.name, description: channel.introduction,
      sameAs: [youtubeChannelUrl], ...(url ? { url, logo: abs('/icon.svg') } : {}) },
    { '@context': 'https://schema.org', '@type': 'WebSite', name: channel.name, ...(url ? { url } : {}) },
  ];
}

/** VideoObject with chapters as Clips, for Google's video results. */
export function videoStructuredData(video: Video) {
  if (!video.videoId) return undefined;
  const page = absoluteUrl(`/videos/${video.slug}/`);
  const watch = `https://www.youtube.com/watch?v=${video.videoId}`;
  const clips = video.chaptersAreMoments ? [] : video.chapters.map((c, i) => ({
    '@type': 'Clip', name: c.title, startOffset: c.t,
    ...(video.chapters[i + 1] ? { endOffset: video.chapters[i + 1].t } : video.durationS ? { endOffset: video.durationS } : {}),
    url: `${watch}&t=${c.t}s`,
  }));
  return {
    '@context': 'https://schema.org', '@type': 'VideoObject',
    name: video.title, description: video.summary || video.hook || video.title,
    thumbnailUrl: [video.ogImage ? abs(`/media/${video.slug}/${video.ogImage}`) : undefined, `https://i.ytimg.com/vi/${video.videoId}/maxresdefault.jpg`].filter(Boolean),
    uploadDate: videoDate(video) ?? undefined,
    ...(video.durationS ? { duration: isoDuration(video.durationS) } : {}),
    embedUrl: `https://www.youtube.com/embed/${video.videoId}`,
    contentUrl: watch,
    ...(page ? { url: page, mainEntityOfPage: page } : {}),
    publisher: { '@type': 'Organization', name: channel.name, sameAs: [youtubeChannelUrl] },
    ...(clips.length ? { hasPart: clips } : {}),
  };
}

/** Prevent content containing a closing script tag from escaping JSON-LD. */
export function jsonLd(value: unknown): string {
  return JSON.stringify(value).replace(/</g, '\\u003c');
}
