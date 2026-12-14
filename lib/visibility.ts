// Which videos the site may show. Shared by the build (lib/videos.ts) and scripts/sync-media.ts.
// A page goes live only once its YouTube video is public, so the embedded player always works.

export type VideoStatus = 'public' | 'scheduled' | 'private' | 'unlisted' | 'draft' | 'hidden' | 'deleted';
export const VIDEO_STATUSES: VideoStatus[] = ['public', 'scheduled', 'private', 'unlisted', 'draft', 'hidden', 'deleted'];

export interface Publishable {
  videoId: string | null;
  status: VideoStatus;
  /** When YouTube makes (or made) the video public, ISO 8601. */
  publishAt: string | null;
}

/**
 * Public on YouTube at `now`: already public, or scheduled with a publish time that has passed
 * (YouTube publishes scheduled videos itself; the site rebuilds hourly to follow).
 */
export function isPublished(video: Publishable, now: number): boolean {
  if (!video.videoId) return false;
  if (video.status === 'public') return true;
  if (video.status === 'scheduled') return !!video.publishAt && Date.parse(video.publishAt) <= now;
  return false;
}

/**
 * Local preview of unreleased pages (MSE_PREVIEW_UNPUBLISHED=1 npm run dev).
 * Never honoured in CI, so a deployed build can't expose them.
 */
export function previewUnpublished(env: Record<string, string | undefined>): boolean {
  return env.MSE_PREVIEW_UNPUBLISHED === '1' && !env.GITHUB_ACTIONS && !env.CI;
}

/** The earliest future publish time among scheduled videos: the next "missing step". */
export function nextPublishTime(videos: Publishable[], now: number): string | null {
  const times = videos
    .filter(v => v.videoId && v.status === 'scheduled' && v.publishAt && Date.parse(v.publishAt) > now)
    .map(v => v.publishAt as string)
    .sort((a, b) => Date.parse(a) - Date.parse(b));
  return times[0] ?? null;
}
