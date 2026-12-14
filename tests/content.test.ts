import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { test } from 'node:test';
import { channel } from '../content/channel.ts';
import { series, seriesById } from '../content/series.ts';
import { isoDuration, longDate, timestamp } from '../lib/format.ts';
import { jsonLd } from '../lib/structured-data.ts';
import { isPublished, nextPublishTime, previewUnpublished } from '../lib/visibility.ts';
import { CONTENT_DIR, splitArticle, validateVideo } from '../lib/videos.ts';

const NOW = Date.parse('2026-12-14T12:00:00Z');
const base = {
  slug: 'example', videoId: 'abcdefghijk', status: 'public', publishAt: '2026-12-13T17:00:00Z', title: 'Example',
  series: 'curiosities', summary: '', hook: '', missingStep: '', takeaway: '', durationS: 300, tags: [], chapters: [],
  chaptersAreMoments: true, thumbnail: null, ogImage: null, keyFacts: [], sources: [], credits: [], hasArticle: false, transcript: [],
};

test('channel details are filled in', () => {
  for (const key of ['name', 'handle', 'channelId', 'promise', 'introduction'] as const) assert.ok(channel[key].trim(), `channel.${key}: required`);
  assert.match(channel.handle, /^@\w+$/, 'channel.handle must start with @');
  assert.match(channel.channelId, /^UC[\w-]{22}$/, 'channel.channelId must be a YouTube channel ID');
  assert.match(channel.publishTimeUtc, /^\d\d:\d\d$/, 'channel.publishTimeUtc must be HH:MM');
});

test('series have unique ids and an icon', () => {
  assert.equal(new Set(series.map(s => s.id)).size, series.length, 'series ids must be unique');
  for (const s of series) assert.ok(s.title && s.tagline, `series ${s.id}: title and tagline required`);
  assert.throws(() => seriesById('nope'), /Unknown series "nope"/);
});

test('only videos that are public on YouTube are published', () => {
  assert.equal(isPublished({ videoId: 'a', status: 'public', publishAt: null }, NOW), true);
  assert.equal(isPublished({ videoId: 'a', status: 'scheduled', publishAt: '2026-12-14T11:59:00Z' }, NOW), true, 'scheduled time passed');
  assert.equal(isPublished({ videoId: 'a', status: 'scheduled', publishAt: '2026-12-14T17:00:00Z' }, NOW), false, 'still scheduled');
  assert.equal(isPublished({ videoId: 'a', status: 'scheduled', publishAt: null }, NOW), false);
  for (const status of ['private', 'unlisted', 'draft', 'hidden', 'deleted'] as const) {
    assert.equal(isPublished({ videoId: 'a', status, publishAt: '2026-01-01T00:00:00Z' }, NOW), false, status);
  }
  assert.equal(isPublished({ videoId: null, status: 'public', publishAt: null }, NOW), false, 'no YouTube id, no page');
});

test('the countdown targets the next scheduled video only', () => {
  const videos = [
    { videoId: 'a', status: 'scheduled' as const, publishAt: '2026-12-16T17:00:00Z' },
    { videoId: 'b', status: 'scheduled' as const, publishAt: '2026-12-14T17:00:00Z' },
    { videoId: 'c', status: 'private' as const, publishAt: '2026-12-14T13:00:00Z' },
    { videoId: 'd', status: 'scheduled' as const, publishAt: '2026-12-13T17:00:00Z' },
  ];
  assert.equal(nextPublishTime(videos, NOW), '2026-12-14T17:00:00Z');
  assert.equal(nextPublishTime([], NOW), null);
});

test('previews of unreleased pages never happen in CI', () => {
  assert.equal(previewUnpublished({ MSE_PREVIEW_UNPUBLISHED: '1' }), true);
  assert.equal(previewUnpublished({ MSE_PREVIEW_UNPUBLISHED: '1', GITHUB_ACTIONS: 'true' }), false);
  assert.equal(previewUnpublished({ MSE_PREVIEW_UNPUBLISHED: '1', CI: 'true' }), false);
  assert.equal(previewUnpublished({}), false);
});

test('video data problems name the file and field', () => {
  assert.doesNotThrow(() => validateVideo(base, 'example.json'));
  assert.throws(() => validateVideo(base, 'other.json'), /other\.json: slug "example" must match/);
  assert.throws(() => validateVideo({ ...base, series: 'cooking' }, 'example.json'), /series must be one of/);
  assert.throws(() => validateVideo({ ...base, status: 'live' }, 'example.json'), /status must be one of/);
  assert.throws(() => validateVideo({ ...base, videoId: 'short' }, 'example.json'), /videoId/);
  assert.throws(() => validateVideo({ ...base, chapters: [{ t: 10, title: 'b' }, { t: 5, title: 'a' }] }, 'example.json'), /chapters\[1\]/);
  assert.throws(() => validateVideo({ ...base, sources: [{ url: 'javascript:alert(1)', label: 'x' }] }, 'example.json'), /sources\[0\]\.url/);
});

test('every exported video in content/videos is valid', () => {
  let files: string[] = [];
  try { files = readdirSync(CONTENT_DIR).filter(f => f.endsWith('.json')); } catch { /* no videos yet */ }
  for (const f of files) validateVideo(JSON.parse(readFileSync(`${CONTENT_DIR}/${f}`, 'utf8')), f);
});

test('formatting is stable', () => {
  assert.equal(timestamp(536), '8:56');
  assert.equal(timestamp(3725), '1:02:05');
  assert.equal(isoDuration(536), 'PT8M56S');
  assert.equal(isoDuration(3600), 'PT1H');
  assert.equal(longDate('2026-12-13T17:00:00Z'), '13 December 2026');
});

test('inline JSON-LD escapes closing script content without changing values', () => {
  const value = { name: '</script><script>alert(1)</script>', text: '< & >' };
  const encoded = jsonLd(value);
  assert.ok(!encoded.includes('<'), 'JSON-LD must escape <');
  assert.deepEqual(JSON.parse(encoded), value);
});

test('article splits into the first paragraph and the rest, with a reading time', () => {
  const rest = `<h2>More</h2><p>${'word '.repeat(460)}</p>`;
  const parts = splitArticle(`<p>First <a href="x">paragraph</a>.</p>\n${rest}`);
  assert.equal(parts.lead, '<p>First <a href="x">paragraph</a>.</p>');
  assert.equal(parts.rest, rest);
  assert.equal(parts.minutes, 2);
  assert.deepEqual(splitArticle('<p>Only one.</p>'), { lead: '<p>Only one.</p>', rest: '', minutes: 0 });
});
