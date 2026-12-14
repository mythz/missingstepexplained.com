import { seriesById } from '../content/series';
import { minutes, shortDate } from '../lib/format';
import { mediaUrl, videoDate, type Video } from '../lib/videos';
import { ClimbedBadge } from './climbed';
import { SiteLink } from './site-link';

/** A video in a grid or shelf: thumbnail, series, title and date. */
export function VideoCard({ video, size = 'md', headingLevel = 3 }: { video: Video; size?: 'md' | 'lg'; headingLevel?: 2 | 3 }) {
  const Heading = headingLevel === 2 ? 'h2' : 'h3';
  const thumb = mediaUrl(video, video.thumbnail);
  return <article className="group relative">
    <div className="card-media ring-1 ring-line transition-shadow duration-300 group-hover:ring-amber/70 group-hover:shadow-[0_0_30px_-8px_var(--amber-glow)]">
      {thumb ? <img src={thumb} alt="" loading="lazy" /> : <div className="grid size-full place-items-center text-faint">No preview</div>}
    </div>
    <div className="mt-3 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-semibold uppercase tracking-wider text-faint">
      <span className="text-amber-ink">{seriesById(video.series).title}</span>
      <span aria-hidden="true">·</span><span>{shortDate(videoDate(video))}</span>
      {video.durationS ? <><span aria-hidden="true">·</span><span>{minutes(video.durationS)}</span></> : null}
      <ClimbedBadge slug={video.slug} />
    </div>
    <Heading className={`mt-1.5 font-bold ${size === 'lg' ? 'text-2xl' : 'text-lg'} leading-snug`}>
      <SiteLink href={`/videos/${video.slug}/`} className="no-underline after:absolute after:inset-0 group-hover:text-amber-ink">{video.title}</SiteLink>
    </Heading>
    {size === 'lg' && video.summary ? <p className="mt-2 line-clamp-3 text-muted">{video.summary}</p> : null}
  </article>;
}
