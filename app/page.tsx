import type { Metadata } from 'next';
import { ClimbedProgress } from '../components/climbed';
import { Countdown } from '../components/countdown';
import { JsonLd } from '../components/json-ld';
import { LogoMark } from '../components/logo';
import { SeriesIcon } from '../components/series-icon';
import { SiteLink } from '../components/site-link';
import { Staircase } from '../components/staircase';
import { SurpriseMe } from '../components/surprise';
import { VideoCard } from '../components/video-card';
import { Watch } from '../components/watch';
import { channel, subscribeUrl } from '../content/channel';
import { series, seriesById } from '../content/series';
import { longDate, minutes } from '../lib/format';
import { absoluteUrl } from '../lib/paths';
import { channelStructuredData, videoStructuredData } from '../lib/structured-data';
import { mediaUrl, nextVideoTime, publishedVideos, videoDate, videoOfTheDay } from '../lib/videos';

export const metadata: Metadata = { alternates: { canonical: absoluteUrl('/') } };

export default function HomePage() {
  const today = videoOfTheDay();
  const videos = publishedVideos();
  const next = nextVideoTime();
  const slugs = videos.map(v => v.slug);

  return <>
    {/* Video of the day */}
    <section className="relative overflow-hidden" aria-labelledby="today-title">
      <div className="pointer-events-none absolute -right-40 -top-40 size-[44rem] rounded-full bg-[radial-gradient(circle,var(--amber-glow),transparent_62%)] opacity-40" aria-hidden="true" />
      {today ? <div className="wrap relative grid items-center gap-12 py-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] lg:py-20">
        <div className="rise order-2 lg:order-1">
          <p className="flex flex-wrap items-center gap-2.5">
            <span className="live-dot" aria-hidden="true" />
            <span className="eyebrow">Video of the day</span>
            <span className="eyebrow-muted">{longDate(videoDate(today))}</span>
          </p>
          <h1 id="today-title" className="mt-5 text-[clamp(2.3rem,5.2vw,4.2rem)] font-extrabold">{today.title}</h1>
          {today.hook || today.summary
            ? <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted sm:text-xl">{today.hook || today.summary}</p>
            : null}
          <p className="mt-6 flex flex-wrap gap-2 text-xs font-semibold uppercase tracking-wider text-faint">
            <span className="rounded-full border border-line px-3 py-1 text-amber-ink">{seriesById(today.series).title}</span>
            {today.durationS ? <span className="rounded-full border border-line px-3 py-1">{minutes(today.durationS)}</span> : null}
            {!today.chaptersAreMoments && today.chapters.length ? <span className="rounded-full border border-line px-3 py-1">{today.chapters.length} chapters</span> : null}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <SiteLink href={`/videos/${today.slug}/`} className="button">
              Explore this step
              <svg viewBox="0 0 20 20" className="size-4" aria-hidden="true"><path d="M4 10h11m-4-4 4 4-4 4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </SiteLink>
            <SurpriseMe slugs={slugs} />
          </div>
        </div>
        <div className="rise order-1 [animation-delay:120ms] lg:order-2">
          <Watch videoId={today.videoId!} title={today.title} poster={mediaUrl(today, today.thumbnail)} priority />
        </div>
      </div>
      : <div className="wrap relative py-24 text-center">
        <LogoMark className="mx-auto size-24 text-ink" animated />
        <h1 id="today-title" className="mx-auto mt-8 max-w-3xl text-[clamp(2.3rem,5.2vw,4.2rem)] font-extrabold">The first missing step is on its way.</h1>
        <p className="mx-auto mt-5 max-w-xl text-lg text-muted">{channel.promise}</p>
        {next ? <p className="mt-6 text-lg"><Countdown to={next}>A new video every day.</Countdown></p> : null}
      </div>}
    </section>

    {/* The reveal */}
    {today?.missingStep ? <section className="wrap" aria-label="Today’s missing step">
      <details className="reveal step-outline panel mx-2.5 block p-6 sm:p-9">
        <summary className="flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="eyebrow">Today’s missing step</p>
            <p className="mt-2 font-display text-xl font-bold sm:text-2xl">Think you know why? Make your guess, then check it.</p>
          </div>
          <span className="reveal-hint button shrink-0">Reveal the missing step</span>
        </summary>
        <div className="reveal-body mt-6 border-t border-dashed border-amber/50 pt-6">
          <p className="max-w-4xl font-display text-xl font-semibold leading-relaxed sm:text-2xl">{today.missingStep}</p>
          <SiteLink href={`/videos/${today.slug}/`} className="text-link mt-5 inline-block font-semibold">See how it all fits together</SiteLink>
        </div>
      </details>
    </section> : null}

    {/* Daily habit strip */}
    <section className="wrap mt-12" aria-label="Come back tomorrow">
      <div className="panel flex flex-col gap-6 p-6 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="font-display text-lg font-bold">A new missing step every day.</p>
          <p className="mt-1 text-muted">
            {next ? <Countdown to={next}>New videos go live daily at {channel.publishTimeUtc} UTC.</Countdown> : <>New videos go live daily at {channel.publishTimeUtc} UTC.</>}
          </p>
        </div>
        <ClimbedProgress slugs={slugs} />
        <a href={subscribeUrl} className="button shrink-0" rel="noopener">Subscribe on YouTube</a>
      </div>
    </section>

    {/* The staircase so far */}
    {videos.length > 1 ? <section className="wrap mt-24" aria-labelledby="stairs-title">
      <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="eyebrow">The staircase so far</p>
          <h2 id="stairs-title" className="mt-3 text-[clamp(1.9rem,3.6vw,2.8rem)] font-extrabold">One step a day. Catch up on the latest.</h2>
        </div>
        <SiteLink href="/videos/" className="button-ghost">All {videos.length} videos</SiteLink>
      </div>
      <Staircase videos={videos.slice(0, 5)} next={next} total={videos.length} />
    </section> : null}

    {/* Series */}
    {videos.length ? <section className="wrap mt-28" aria-labelledby="series-title">
      <p className="eyebrow">Four ways in</p>
      <h2 id="series-title" className="mt-3 max-w-2xl text-[clamp(1.9rem,3.6vw,2.8rem)] font-extrabold">Pick a staircase that makes you curious.</h2>
      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {series.map(s => {
          const list = videos.filter(v => v.series === s.id);
          return <article key={s.id} className="panel group flex flex-col p-6 transition-colors hover:border-amber/60">
            <SeriesIcon icon={s.icon} className="size-12 text-ink" />
            <h3 className="mt-5 text-xl font-bold">{s.title}</h3>
            <p className="mt-2 text-sm text-muted">{s.tagline}</p>
            <ul className="mt-5 space-y-2 border-t border-line pt-4 text-sm">
              {list.slice(0, 3).map(v => <li key={v.slug}>
                <SiteLink href={`/videos/${v.slug}/`} className="line-clamp-2 font-semibold hover:text-amber-ink">{v.title}</SiteLink>
              </li>)}
              {!list.length ? <li className="text-faint">First video coming soon</li> : null}
            </ul>
            {list.length ? <SiteLink href={`/videos/#${s.id}`} className="mt-auto pt-5 text-sm font-bold text-amber-ink">
              {list.length === 1 ? '1 video' : `${list.length} videos`}
            </SiteLink> : null}
          </article>;
        })}
      </div>
    </section> : null}

    {/* More */}
    {videos.length > 6 ? <section className="wrap mt-28" aria-labelledby="more-title">
      <h2 id="more-title" className="text-[clamp(1.6rem,3vw,2.2rem)] font-extrabold">Earlier missing steps</h2>
      <div className="mt-8 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
        {videos.slice(5, 11).map(v => <VideoCard key={v.slug} video={v} />)}
      </div>
    </section> : null}

    {/* Promise */}
    <section className="wrap mt-28" aria-labelledby="promise-title">
      <div className="panel relative overflow-hidden px-6 py-16 text-center sm:px-12">
        <LogoMark className="mx-auto size-20 text-ink" animated />
        <h2 id="promise-title" className="mx-auto mt-8 max-w-3xl text-[clamp(1.8rem,3.6vw,2.8rem)] font-extrabold">{channel.promise}</h2>
        <p className="mx-auto mt-5 max-w-xl text-muted">Each video takes something people wonder about, or think they understand, and builds to the one step that explains it.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <a href={subscribeUrl} className="button" rel="noopener">Subscribe for the step everyone skips</a>
          <SurpriseMe slugs={slugs} />
        </div>
      </div>
    </section>

    <JsonLd data={channelStructuredData()} />
    {today ? <JsonLd data={videoStructuredData(today)} /> : null}
  </>;
}
