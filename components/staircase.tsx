import { shortDate } from '../lib/format';
import { buildNow, mediaUrl, videoDate, type Video } from '../lib/videos';
import { ClimbedBadge } from './climbed';
import { Countdown } from './countdown';
import { SiteLink } from './site-link';

/**
 * The latest videos as a rising staircase (oldest lowest, today's at the top), ending in the
 * dashed amber outline of the step still to come. A plain list on small screens.
 */
export function Staircase({ videos, next, total }: { videos: Video[]; next: string | null; total: number }) {
  const steps = [...videos].reverse();
  const day = (iso: string | null) => (iso ? new Date(iso).toISOString().slice(0, 10) : '');
  const todayIso = new Date(buildNow()).toISOString().slice(0, 10);
  const rise = 3.25; // rem per step
  return <div className="relative">
    <svg className="pointer-events-none absolute inset-x-0 bottom-0 hidden h-full w-full lg:block" preserveAspectRatio="none" viewBox="0 0 100 100" aria-hidden="true">
      <line x1="0" y1="100" x2="100" y2="0" stroke="var(--line)" strokeWidth=".25" vectorEffect="non-scaling-stroke" strokeDasharray="6 6" />
    </svg>
    <ol className="relative flex flex-col-reverse gap-5 lg:flex-row lg:items-end lg:gap-4">
      {steps.map((v, i) => {
        const thumb = mediaUrl(v, v.thumbnail);
        const today = i === steps.length - 1 && day(videoDate(v)) === todayIso;
        return <li key={v.slug} className="group relative lg:flex-1 rise" style={{ animationDelay: `${i * 90}ms` }}>
          <div className="lg:mb-[var(--rise)]" style={{ ['--rise' as string]: `${i * rise}rem` }}>
            <div className={`panel overflow-hidden transition-all duration-300 group-hover:-translate-y-1 group-hover:border-amber/70 ${today ? 'border-amber/60 shadow-[0_0_40px_-10px_var(--amber-glow)]' : ''}`}>
              <div className="card-media rounded-none!">{thumb ? <img src={thumb} alt="" loading="lazy" /> : null}</div>
              <div className="p-3.5">
                <p className="flex items-center gap-2 text-[.7rem] font-bold uppercase tracking-wider text-faint">
                  <span className="font-mono text-amber-ink">Step {String(total - (steps.length - 1 - i)).padStart(2, '0')}</span>
                  <span>{today ? 'Today' : shortDate(videoDate(v))}</span>
                  <ClimbedBadge slug={v.slug} />
                </p>
                <h3 className="mt-1 line-clamp-3 text-[.98rem] font-bold leading-snug">
                  <SiteLink href={`/videos/${v.slug}/`} className="no-underline after:absolute after:inset-0 group-hover:text-amber-ink">{v.title}</SiteLink>
                </h3>
              </div>
            </div>
          </div>
        </li>;
      })}
      <li className="relative lg:flex-1">
        <div className="lg:mb-[var(--rise)]" style={{ ['--rise' as string]: `${steps.length * rise}rem` }}>
          <div className="relative grid aspect-[4/3] place-items-center rounded-2xl border-2 border-dashed border-amber bg-amber/5 p-5 text-center shadow-[0_0_44px_-10px_var(--amber-glow)] lg:aspect-auto lg:min-h-64">
            <div>
              <p className="eyebrow">The missing step</p>
              <p className="mt-2 font-display text-lg font-bold leading-snug">The next video</p>
              <p className="mt-2 text-sm text-muted">
                {next ? <Countdown to={next}>A new video goes live every day.</Countdown> : <>A new video goes live every day.</>}
              </p>
            </div>
          </div>
        </div>
      </li>
    </ol>
  </div>;
}
