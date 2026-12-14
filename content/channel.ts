// The channel's public details. Page copy lives in the route files; this holds the values
// the site reads programmatically (links, schema, the daily publish time).
export interface Channel {
  /** Public name; also update site.config.json's name when renaming. */
  name: string;
  /** YouTube handle, with the @. */
  handle: string;
  /** YouTube channel ID (UC...). */
  channelId: string;
  /** The channel's promise, shown on the home and About pages. */
  promise: string;
  /** One-line description for metadata and schema. */
  introduction: string;
  /** Time of day (UTC, HH:MM) new videos usually go public. */
  publishTimeUtc: string;
}

export const channel: Channel = {
  name: 'The Missing Step',
  handle: '@MissingStepExplained',
  channelId: 'UCO5NWUJioFgvgUVL0qyc_eQ',
  promise: 'Everything you think you understand has a missing step. We find it.',
  introduction: 'Explainer videos about mysterious things and interesting ideas, each building to the one step that makes it click.',
  publishTimeUtc: '17:00',
};

export const youtubeChannelUrl = `https://www.youtube.com/${channel.handle}`;
export const subscribeUrl = `${youtubeChannelUrl}?sub_confirmation=1`;
export const watchUrl = (id: string, t = 0) => `https://www.youtube.com/watch?v=${encodeURIComponent(id)}${t ? `&t=${t}s` : ''}`;
