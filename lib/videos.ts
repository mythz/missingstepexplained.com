// Build-time access to the videos in content/videos/<slug>.json (written by the production
// repo's build-website.sh). Server components only: it reads the file system during the build.
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { marked } from 'marked';
import { seriesIds, type SeriesId } from '../content/series.ts';
import { asset } from './paths.ts';
import { isPublished, nextPublishTime, previewUnpublished, VIDEO_STATUSES, type VideoStatus } from './visibility.ts';

export interface Chapter {
  /** Start, in seconds. */
  t: number;
  /** Null for evenly spaced "moments" when the video has no chapters. */
  title: string | null;
  /** Frame file in the video's media folder. */
  image?: string;
}

export interface Video {
  slug: string;
  videoId: string | null;
  status: VideoStatus;
  publishAt: string | null;
  publishedAt?: string | null;
  title: string;
  series: SeriesId;
  /** One or two sentences: what the video answers. */
  summary: string;
  /** The question the video opens on. */
  hook: string;
  /** The one step that makes it click (shown behind a reveal). */
  missingStep: string;
  takeaway: string;
  durationS: number | null;
  tags: string[];
  chapters: Chapter[];
  chaptersAreMoments: boolean;
  thumbnail: string | null;
  ogImage: string | null;
  keyFacts: { text: string; source?: string }[];
  sources: { url: string; label: string }[];
  credits: string[];
  hasArticle: boolean;
  /** content/videos/<slug>.research.md exists: the research reports behind the video. */
  hasResearch?: boolean;
  transcript: { t: number; text: string }[];
}

export const CONTENT_DIR = join(process.cwd(), 'content', 'videos');
const MANIFEST = join(process.cwd(), 'public', 'media', 'manifest.json');

/** Check one video's data; every problem names the file and field. */
export function validateVideo(data: unknown, file: string): Video {
  const v = data as Video;
  const fail = (msg: string) => { throw new Error(`content/videos/${file}: ${msg}`); };
  if (!v || typeof v !== 'object') fail('not a JSON object');
  if (`${v.slug}.json` !== file) fail(`slug "${v.slug}" must match the file name`);
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(v.slug)) fail('slug must be lower-case words joined by hyphens');
  if (!v.title?.trim()) fail('title is required');
  if (!seriesIds.includes(v.series)) fail(`series must be one of ${seriesIds.join(', ')}`);
  if (!VIDEO_STATUSES.includes(v.status)) fail(`status must be one of ${VIDEO_STATUSES.join(', ')}`);
  if (v.videoId !== null && !/^[A-Za-z0-9_-]{11}$/.test(v.videoId ?? '')) fail('videoId must be an 11-character YouTube id or null');
  if (v.publishAt !== null && Number.isNaN(Date.parse(v.publishAt ?? ''))) fail('publishAt must be an ISO date or null');
  if (!Array.isArray(v.chapters)) fail('chapters must be a list');
  v.chapters.forEach((c, i) => {
    if (!Number.isFinite(c.t) || c.t < 0) fail(`chapters[${i}].t must be seconds`);
    if (i && c.t <= v.chapters[i - 1].t) fail(`chapters[${i}] starts before the chapter above it`);
  });
  for (const key of ['tags', 'keyFacts', 'sources', 'credits', 'transcript'] as const) {
    if (!Array.isArray(v[key])) fail(`${key} must be a list`);
  }
  v.sources.forEach((s, i) => { if (!/^https?:\/\//.test(s.url)) fail(`sources[${i}].url must be an http(s) URL`); });
  return { ...v, summary: v.summary ?? '', hook: v.hook ?? '', missingStep: v.missingStep ?? '', takeaway: v.takeaway ?? '' };
}

let cache: Video[] | undefined;

/** Every exported video, published or not. */
export function allVideos(): Video[] {
  if (cache) return cache;
  if (!existsSync(CONTENT_DIR)) return (cache = []);
  cache = readdirSync(CONTENT_DIR).filter(f => f.endsWith('.json')).sort()
    .map(f => validateVideo(JSON.parse(readFileSync(join(CONTENT_DIR, f), 'utf8')), f));
  return cache;
}

/** The build's clock: the one sync-media used, so pages and copied media always agree. */
export function buildNow(): number {
  if (existsSync(MANIFEST)) {
    const now = JSON.parse(readFileSync(MANIFEST, 'utf8')).now;
    if (typeof now === 'number') return now;
  }
  return Date.now();
}

export const isPreview = () => previewUnpublished(process.env);

export function isVisible(v: Video, now = buildNow()): boolean {
  return isPublished(v, now) || (isPreview() && v.status !== 'deleted');
}

/** When the video went (or goes) public. */
export const videoDate = (v: Video) => v.publishAt ?? v.publishedAt ?? null;
const time = (v: Video) => Date.parse(videoDate(v) ?? '') || 0;

/** Videos the site shows, newest first. */
export function publishedVideos(): Video[] {
  const now = buildNow();
  return allVideos().filter(v => isVisible(v, now)).sort((a, b) => time(b) - time(a) || a.slug.localeCompare(b.slug));
}

export function getVideo(slug: string): Video | undefined {
  return publishedVideos().find(v => v.slug === slug);
}

/** The latest published video: the home page's "video of the day". */
export const videoOfTheDay = (): Video | undefined => publishedVideos()[0];

/** Only the time of the next scheduled video, never its title or topic. */
export const nextVideoTime = () => nextPublishTime(allVideos(), buildNow());

/** Older and newer neighbours in publishing order. */
export function neighbours(video: Video): { older?: Video; newer?: Video } {
  const list = publishedVideos();
  const i = list.findIndex(v => v.slug === video.slug);
  return { newer: i > 0 ? list[i - 1] : undefined, older: i >= 0 ? list[i + 1] : undefined };
}

/** Same series first, then the most recent others. */
export function relatedVideos(video: Video, count = 3): Video[] {
  const others = publishedVideos().filter(v => v.slug !== video.slug);
  return [...others.filter(v => v.series === video.series), ...others.filter(v => v.series !== video.series)].slice(0, count);
}

export const mediaUrl = (v: Video, file: string | null | undefined) => (file ? asset(`/media/${v.slug}/${file}`) : undefined);

const renderer = new marked.Renderer();
// Articles are plain Markdown: any raw HTML in them is shown as text, never injected.
renderer.html = ({ text }) => text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/** The article (content/videos/<slug>.md) as HTML, or '' when none is written yet. */
export function articleHtml(v: Video): string {
  const file = join(CONTENT_DIR, `${v.slug}.md`);
  if (!v.hasArticle || !existsSync(file)) return '';
  return marked.parse(readFileSync(file, 'utf8'), { async: false, gfm: true, renderer }) as string;
}

/** Splits article HTML into its first paragraph (always shown) and the rest (behind
 *  "Continue reading"), with the rest's reading time in minutes. */
export function splitArticle(html: string): { lead: string; rest: string; minutes: number } {
  const end = html.indexOf('</p>');
  if (end < 0) return { lead: html, rest: '', minutes: 0 };
  const lead = html.slice(0, end + 4);
  const rest = html.slice(end + 4).trim();
  const words = rest.replace(/<[^>]+>/g, ' ').split(/\s+/).filter(Boolean).length;
  return { lead, rest, minutes: rest ? Math.max(1, Math.round(words / 230)) : 0 };
}

/** The research behind the video (content/videos/<slug>.research.md) as HTML, or ''. */
export function researchHtml(v: Video): string {
  const file = join(CONTENT_DIR, `${v.slug}.research.md`);
  if (!v.hasResearch || !existsSync(file)) return '';
  return marked.parse(readFileSync(file, 'utf8'), { async: false, gfm: true, renderer }) as string;
}
