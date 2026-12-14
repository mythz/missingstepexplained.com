import type { Metadata } from 'next';
import { SeriesIcon } from '../../components/series-icon';
import { SurpriseMe } from '../../components/surprise';
import { VideoCard } from '../../components/video-card';
import { series } from '../../content/series';
import { absoluteUrl } from '../../lib/paths';
import { publishedVideos } from '../../lib/videos';

export const metadata: Metadata = {
  title: 'All videos',
  description: 'Every missing step so far, by series: engineering failures, impossible places, how things actually work, and curiosities from science and maths.',
  alternates: { canonical: absoluteUrl('/videos/') },
};

export default function VideosPage() {
  const videos = publishedVideos();
  const groups = series.map(s => ({ ...s, videos: videos.filter(v => v.series === s.id) })).filter(g => g.videos.length);

  return <>
    <header className="wrap pt-14 pb-10">
      <p className="eyebrow">The archive</p>
      <h1 className="mt-4 max-w-3xl text-[clamp(2.4rem,5.5vw,4.2rem)] font-extrabold">Every missing step so far.</h1>
      <p className="mt-5 max-w-2xl text-lg text-muted">
        {videos.length === 1 ? 'One video' : `${videos.length} videos`}, each building to the one step that makes it click. Start anywhere.
      </p>
      <div className="mt-8 flex flex-wrap gap-2">
        {groups.map(g => <a key={g.id} href={`#${g.id}`} className="button-ghost min-h-10! py-1.5! text-sm">
          <SeriesIcon icon={g.icon} className="size-5" />{g.title}<span className="text-faint">{g.videos.length}</span>
        </a>)}
        <SurpriseMe slugs={videos.map(v => v.slug)} className="button min-h-10! py-1.5! text-sm" />
      </div>
    </header>

    {groups.map(g => <section key={g.id} id={g.id} className="wrap scroll-mt-24 border-t border-line pt-12 pb-16" aria-labelledby={`${g.id}-title`}>
      <div className="flex items-start gap-4">
        <SeriesIcon icon={g.icon} className="size-12 shrink-0 text-ink" />
        <div>
          <h2 id={`${g.id}-title`} className="text-[clamp(1.6rem,3vw,2.2rem)] font-extrabold">{g.title}</h2>
          <p className="mt-1 text-muted">{g.tagline}</p>
        </div>
      </div>
      <div className="mt-10 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
        {g.videos.map(v => <VideoCard key={v.slug} video={v} />)}
      </div>
    </section>)}

    {!videos.length ? <p className="wrap pb-20 text-lg text-muted">The first video is on its way.</p> : null}
  </>;
}
