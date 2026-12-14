import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { MarkClimbed } from '../../../components/climbed';
import { JsonLd } from '../../../components/json-ld';
import { SeriesIcon } from '../../../components/series-icon';
import { SiteLink } from '../../../components/site-link';
import { SurpriseMe } from '../../../components/surprise';
import { VideoCard } from '../../../components/video-card';
import { Watch } from '../../../components/watch';
import { subscribeUrl, watchUrl } from '../../../content/channel';
import { seriesById } from '../../../content/series';
import { longDate, minutes, timestamp } from '../../../lib/format';
import { absoluteUrl } from '../../../lib/paths';
import { videoStructuredData } from '../../../lib/structured-data';
import {
  articleHtml, researchHtml, splitArticle, getVideo, isPreview, isVisible, mediaUrl, neighbours, publishedVideos, relatedVideos, videoDate,
} from '../../../lib/videos';

type Props = { params: Promise<{ slug: string }> };

/** True when two texts open with the same words (a summary that only repeats the hook). */
const sameStart = (a: string, b: string) => !!b && a.slice(0, 40).toLowerCase() === b.slice(0, 40).toLowerCase();

function SourceList({ sources }: { sources: { url: string; label: string }[] }) {
  return <ul className="mt-5 grid gap-2 text-sm sm:grid-cols-2">
    {sources.map(src => <li key={src.url}>
      <a href={src.url} className="flex items-start gap-2 rounded-lg border border-line px-3 py-2 text-muted transition-colors hover:border-amber/60 hover:text-ink" rel="noopener">
        <span aria-hidden="true" className="text-amber-ink">↗</span><span className="break-words">{src.label}</span>
      </a>
    </li>)}
  </ul>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  const slugs = publishedVideos().map(v => ({ slug: v.slug }));
  // A static export needs at least one path; this placeholder renders the 404 page.
  return slugs.length ? slugs : [{ slug: 'coming-soon' }];
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const video = getVideo((await params).slug);
  if (!video) return { title: 'Coming soon', robots: { index: false } };
  const description = video.summary || video.hook || undefined;
  const og = mediaUrl(video, video.ogImage);
  return {
    title: video.title,
    description,
    alternates: { canonical: absoluteUrl(`/videos/${video.slug}/`) },
    openGraph: { type: 'video.other', title: video.title, description, ...(og ? { images: [{ url: og, width: 1200, height: 675 }] } : {}),
      ...(video.videoId ? { videos: [{ url: `https://www.youtube.com/embed/${video.videoId}` }] } : {}) },
    twitter: { card: 'summary_large_image', title: video.title, description },
    ...(isVisible(video) && video.status !== 'public' && isPreview() ? { robots: { index: false } } : {}),
  };
}

export default async function VideoPage({ params }: Props) {
  const video = getVideo((await params).slug);
  if (!video?.videoId) notFound();
  const s = seriesById(video.series);
  const article = splitArticle(articleHtml(video));
  const research = researchHtml(video);
  const { older, newer } = neighbours(video);
  const related = relatedVideos(video, 3).filter(v => v.slug !== older?.slug && v.slug !== newer?.slug);
  const chapters = video.chapters.map(c => ({ ...c, src: mediaUrl(video, c.image) }));
  const date = videoDate(video);
  const unreleased = date && Date.parse(date) > Date.now() || video.status !== 'public' && video.status !== 'scheduled';

  return <article>
    <MarkClimbed slug={video.slug} />
    {isPreview() && unreleased ? <p className="bg-amber px-4 py-2 text-center text-sm font-bold text-on-amber">Preview: this page is hidden until the video is public ({video.status}).</p> : null}

    <header className="wrap pt-10 pb-8 lg:pt-14">
      <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-sm text-faint">
        <SiteLink href="/videos/" className="hover:text-amber-ink">Videos</SiteLink>
        <span aria-hidden="true">/</span>
        <SiteLink href={`/videos/#${s.id}`} className="inline-flex items-center gap-1.5 font-semibold text-amber-ink hover:underline">
          <SeriesIcon icon={s.icon} className="size-5" />{s.title}
        </SiteLink>
      </nav>
      <h1 className="mt-5 max-w-5xl text-[clamp(2.1rem,4.8vw,3.8rem)] font-extrabold">{video.title}</h1>
      <p className="mt-5 flex flex-wrap gap-x-4 gap-y-1 text-sm text-muted">
        {date ? <span>{longDate(date)}</span> : null}
        {video.durationS ? <span>{minutes(video.durationS)} watch</span> : null}
        {!video.chaptersAreMoments && video.chapters.length ? <span>{video.chapters.length} chapters</span> : null}
        {video.sources.length ? <span>{video.sources.length} sources</span> : null}
      </p>
    </header>

    <section className="wrap" aria-label="Watch">
      <Watch videoId={video.videoId} title={video.title} poster={mediaUrl(video, video.thumbnail)} chapters={chapters}
        momentLabel={video.chaptersAreMoments} priority />
    </section>

    <div className="wrap mt-16 grid gap-14 lg:grid-cols-[minmax(0,1fr)_17rem]">
      <div className="max-w-3xl space-y-14">
        {video.hook ? <section aria-labelledby="question">
          <p id="question" className="eyebrow">The question</p>
          <p className="mt-4 border-l-2 border-dashed border-amber pl-6 font-display text-[clamp(1.3rem,2.4vw,1.75rem)] font-semibold leading-snug">{video.hook}</p>
        </section> : null}

        {video.summary && !sameStart(video.summary, video.hook) ? <p className="text-lg leading-relaxed text-muted">{video.summary}</p> : null}

        {video.missingStep ? <section aria-label="The missing step">
          <details className="reveal step-outline panel mx-2.5 block p-6 sm:p-8">
            <summary className="flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="eyebrow">The missing step</p>
                <p className="mt-2 font-display text-lg font-bold">Watch first, or reveal it now.</p>
              </div>
              <span className="reveal-hint button shrink-0">Reveal</span>
            </summary>
            <p className="reveal-body mt-6 border-t border-dashed border-amber/50 pt-6 font-display text-xl font-semibold leading-relaxed">{video.missingStep}</p>
          </details>
        </section> : null}

        {video.takeaway ? <section className="panel p-6" aria-labelledby="takeaway">
          <p id="takeaway" className="eyebrow">The takeaway</p>
          <p className="mt-3 text-lg font-semibold">{video.takeaway}</p>
        </section> : null}

        {video.keyFacts.length ? <section aria-labelledby="facts">
          <h2 id="facts" className="text-2xl font-extrabold">Key facts</h2>
          <ol className="mt-6 grid gap-4 sm:grid-cols-2">
            {video.keyFacts.map((f, i) => <li key={i} className="panel p-5">
              <span className="font-mono text-xs font-bold text-amber-ink">{String(i + 1).padStart(2, '0')}</span>
              <p className="mt-2">{f.text}</p>
              {f.source ? <a href={f.source} className="mt-3 inline-block text-xs text-faint hover:text-amber-ink" rel="noopener">Source</a> : null}
            </li>)}
          </ol>
        </section> : null}

        {article.lead ? <section aria-labelledby="story">
          <h2 id="story" className="text-2xl font-extrabold">The full story</h2>
          <div className="prose-article mt-6" dangerouslySetInnerHTML={{ __html: article.lead }} />
          {article.rest ? <details className="story-more mt-6">
            <summary className="story-more-button">
              <span>Continue reading</span>
              <span className="text-sm font-medium text-muted">{article.minutes} min read</span>
              <svg aria-hidden="true" viewBox="0 0 20 20" className="h-4 w-4"><path d="M5 7.5l5 5 5-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </summary>
            <div className="prose-article story-more-body" dangerouslySetInnerHTML={{ __html: article.rest }} />
          </details> : null}
        </section> : null}

        {video.transcript.length ? <section aria-labelledby="transcript">
          <details className="panel group p-6">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4">
              <h2 id="transcript" className="text-xl font-extrabold">Read the transcript</h2>
              <span className="text-sm font-semibold text-amber-ink group-open:hidden">Show</span>
              <span className="hidden text-sm font-semibold text-amber-ink group-open:inline">Hide</span>
            </summary>
            <div className="mt-6 space-y-5 border-t border-line pt-6">
              {video.transcript.map(p => <p key={p.t} className="leading-relaxed text-muted">
                <a href={watchUrl(video.videoId!, p.t)} className="mr-2 font-mono text-xs font-bold text-amber-ink no-underline hover:underline" rel="noopener">{timestamp(p.t)}</a>
                {p.text}
              </p>)}
            </div>
          </details>
        </section> : null}

        {research ? <section aria-labelledby="research">
          <details className="panel group p-6">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4">
              <span>
                <h2 id="research" className="text-xl font-extrabold">The research behind this video</h2>
                <span className="mt-1 block text-sm text-muted">{/^<h2[^>]*>How we checked it/.test(research.trimStart())
                  ? 'Each fact in the video, and the source it was checked against.'
                  : 'The full research report, its citations, and how each fact was checked.'}</span>
              </span>
              <span className="shrink-0 text-sm font-semibold text-amber-ink group-open:hidden">Show</span>
              <span className="hidden shrink-0 text-sm font-semibold text-amber-ink group-open:inline">Hide</span>
            </summary>
            <div className="prose-article mt-6 border-t border-line pt-6 text-[1rem]" dangerouslySetInnerHTML={{ __html: research }} />
          </details>
        </section> : null}

        {video.sources.length ? <section aria-labelledby="sources">
          <h2 id="sources" className="text-2xl font-extrabold">Sources</h2>
          <SourceList sources={video.sources.slice(0, 8)} />
          {video.sources.length > 8 ? <details className="group mt-2">
            <summary className="cursor-pointer list-none py-2 text-sm font-semibold text-amber-ink">
              <span className="group-open:hidden">Show all {video.sources.length} sources</span>
              <span className="hidden group-open:inline">Show fewer</span>
            </summary>
            <SourceList sources={video.sources.slice(8)} />
          </details> : null}
          {video.credits.length ? <details className="mt-6 text-sm text-faint">
            <summary className="cursor-pointer font-semibold">Further references and credits</summary>
            <ul className="mt-3 space-y-1">{video.credits.map((c, i) => <li key={i}>{c}</li>)}</ul>
          </details> : null}
        </section> : null}
      </div>

      <aside className="lg:sticky lg:top-24 lg:self-start" aria-label="About this video">
        <div className="panel p-5">
          <p className="eyebrow-muted">Series</p>
          <SiteLink href={`/videos/#${s.id}`} className="mt-3 flex items-center gap-3 no-underline">
            <SeriesIcon icon={s.icon} className="size-10 shrink-0 text-ink" />
            <span className="font-display font-bold hover:text-amber-ink">{s.title}</span>
          </SiteLink>
          <p className="mt-3 text-sm text-muted">{s.tagline}</p>
          <div className="mt-5 grid gap-2.5">
            <a href={watchUrl(video.videoId)} className="button-ghost" rel="noopener">Watch on YouTube</a>
            <a href={subscribeUrl} className="button" rel="noopener">Subscribe</a>
          </div>
        </div>
      </aside>
    </div>

    <section className="wrap mt-24" aria-labelledby="keep-climbing">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="eyebrow">Keep climbing</p>
          <h2 id="keep-climbing" className="mt-3 text-[clamp(1.7rem,3.2vw,2.4rem)] font-extrabold">Your next missing step</h2>
        </div>
        <SurpriseMe slugs={publishedVideos().map(v => v.slug).filter(x => x !== video.slug)} />
      </div>
      {older || newer ? <div className="mt-8 grid gap-4 md:grid-cols-2">
        {[older && { v: older, label: 'Previous step' }, newer && { v: newer, label: 'Next step' }].filter(Boolean).map(x => {
          const { v, label } = x as { v: NonNullable<typeof older>; label: string };
          const thumb = mediaUrl(v, v.thumbnail);
          return <SiteLink key={v.slug} href={`/videos/${v.slug}/`} className="panel group flex items-center gap-4 p-3 no-underline transition-colors hover:border-amber/60">
            {thumb ? <img src={thumb} alt="" loading="lazy" className="aspect-video w-32 shrink-0 rounded-lg object-cover sm:w-40" /> : null}
            <span className="min-w-0">
              <span className="eyebrow-muted">{label}</span>
              <span className="mt-1 line-clamp-2 block font-display font-bold group-hover:text-amber-ink">{v.title}</span>
            </span>
          </SiteLink>;
        })}
      </div> : null}
      {related.length ? <div className="mt-12 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
        {related.map(v => <VideoCard key={v.slug} video={v} />)}
      </div> : null}
    </section>

    <JsonLd data={videoStructuredData(video)} />
    <JsonLd data={{
      '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Videos', item: absoluteUrl('/videos/') },
        { '@type': 'ListItem', position: 2, name: video.title, item: absoluteUrl(`/videos/${video.slug}/`) },
      ],
    }} />
  </article>;
}
