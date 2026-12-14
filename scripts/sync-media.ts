// Runs before every build and dev server (npm prebuild/predev).
// Copies the media of published videos only from content/media/ into public/media/, so images
// of unreleased videos never ship. Writes public/media/manifest.json (the build's clock, shared
// with lib/videos.ts) and public/feed.xml (RSS of published videos).
import { cpSync, existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { resolveSiteConfig } from '../lib/config.mjs';
import { isPublished, previewUnpublished, type Publishable } from '../lib/visibility.ts';

type Entry = Publishable & { slug: string; title: string; summary?: string; publishedAt?: string | null };

const root = process.cwd();
const contentDir = join(root, 'content', 'videos');
const mediaSrc = join(root, 'content', 'media');
const mediaOut = join(root, 'public', 'media');
const now = Number(process.env.SITE_BUILD_NOW) || Date.now();
const preview = previewUnpublished(process.env);

const videos: Entry[] = existsSync(contentDir)
  ? readdirSync(contentDir).filter(f => f.endsWith('.json')).map(f => JSON.parse(readFileSync(join(contentDir, f), 'utf8')))
  : [];
const visible = videos.filter(v => isPublished(v, now) || (preview && v.status !== 'deleted'));

rmSync(mediaOut, { recursive: true, force: true });
mkdirSync(mediaOut, { recursive: true });
for (const v of visible) {
  const src = join(mediaSrc, v.slug);
  if (existsSync(src)) cpSync(src, join(mediaOut, v.slug), { recursive: true });
}
writeFileSync(join(mediaOut, 'manifest.json'), JSON.stringify({ now, preview, visible: visible.map(v => v.slug) }, null, 2) + '\n');

const escape = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const file = JSON.parse(readFileSync(join(root, 'site.config.json'), 'utf8'));
const site = resolveSiteConfig(file, process.env);
const feedPath = join(root, 'public', 'feed.xml');
if (site.siteUrl) {
  const date = (v: Entry) => v.publishAt ?? v.publishedAt ?? '';
  const items = [...visible].sort((a, b) => Date.parse(date(b)) - Date.parse(date(a))).slice(0, 30).map(v => {
    const link = `${site.siteUrl}/videos/${v.slug}/`;
    return `    <item>
      <title>${escape(v.title)}</title>
      <link>${link}</link>
      <guid isPermaLink="true">${link}</guid>
      ${date(v) ? `<pubDate>${new Date(date(v)).toUTCString()}</pubDate>` : ''}
      <description>${escape(v.summary ?? '')}</description>
    </item>`;
  }).join('\n');
  writeFileSync(feedPath, `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escape(site.name)}</title>
    <link>${site.siteUrl}/</link>
    <atom:link href="${site.siteUrl}/feed.xml" rel="self" type="application/rss+xml" />
    <description>${escape(site.description)}</description>
    <language>en</language>
${items}
  </channel>
</rss>
`);
} else {
  rmSync(feedPath, { force: true });
}
console.log(`sync-media: ${visible.length} of ${videos.length} videos published${preview ? ' (preview: unreleased included)' : ''}`);
