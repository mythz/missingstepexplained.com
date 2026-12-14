import type { Metadata } from 'next';
import { LogoMark } from '../../components/logo';
import { SeriesIcon } from '../../components/series-icon';
import { SiteLink } from '../../components/site-link';
import { channel, subscribeUrl, youtubeChannelUrl } from '../../content/channel';
import { series } from '../../content/series';
import { absoluteUrl } from '../../lib/paths';

export const metadata: Metadata = {
  title: 'About',
  description: channel.introduction,
  alternates: { canonical: absoluteUrl('/about/') },
};

export default function AboutPage() {
  return <>
    <header className="wrap grid items-center gap-12 pt-14 pb-16 lg:grid-cols-[1.4fr_1fr]">
      <div>
        <p className="eyebrow">About the channel</p>
        <h1 className="mt-4 text-[clamp(2.4rem,5.5vw,4.2rem)] font-extrabold">{channel.promise}</h1>
        <p className="mt-6 max-w-2xl text-lg text-muted">
          The Missing Step makes explainer videos about mysterious things and interesting ideas. Each one takes something
          people already wonder about, or think they understand, and builds to the one step that explains it: the hidden
          mechanism, the overlooked change, the idea that turns “how is that possible?” into “of course.”
        </p>
      </div>
      <LogoMark className="mx-auto size-48 text-ink lg:size-64" animated />
    </header>

    <section className="wrap" aria-labelledby="how-title">
      <h2 id="how-title" className="text-[clamp(1.7rem,3.2vw,2.4rem)] font-extrabold">How every video works</h2>
      <ol className="mt-10 grid gap-5 md:grid-cols-3">
        <li className="panel p-6">
          <span className="font-mono text-sm font-bold text-amber-ink">01</span>
          <h3 className="mt-3 text-xl font-bold">The question</h3>
          <p className="mt-2 text-muted">We open on the most striking question or moment: a river that crosses a desert, a bridge that tore itself apart.</p>
        </li>
        <li className="panel p-6">
          <span className="font-mono text-sm font-bold text-amber-ink">02</span>
          <h3 className="mt-3 text-xl font-bold">The reveals</h3>
          <p className="mt-2 text-muted">A new piece of the puzzle every minute or so: the people, the numbers and the mechanism.</p>
        </li>
        <li className="step-outline panel mx-2.5 p-6 md:mx-0">
          <span className="font-mono text-sm font-bold text-amber-ink">03</span>
          <h3 className="mt-3 text-xl font-bold">The missing step</h3>
          <p className="mt-2 text-muted">The one step most explanations skip, and the one that makes everything else click.</p>
        </li>
      </ol>
    </section>

    <section className="wrap mt-24" aria-labelledby="series-title">
      <h2 id="series-title" className="text-[clamp(1.7rem,3.2vw,2.4rem)] font-extrabold">The series</h2>
      <div className="mt-10 grid gap-5 sm:grid-cols-2">
        {series.map(s => <SiteLink key={s.id} href={`/videos/#${s.id}`} className="panel group flex gap-5 p-6 no-underline transition-colors hover:border-amber/60">
          <SeriesIcon icon={s.icon} className="size-12 shrink-0 text-ink" />
          <span>
            <span className="block font-display text-xl font-bold group-hover:text-amber-ink">{s.title}</span>
            <span className="mt-1 block text-muted">{s.tagline}</span>
          </span>
        </SiteLink>)}
      </div>
    </section>

    <section className="wrap mt-24" aria-labelledby="sources-title">
      <div className="panel grid gap-8 p-8 md:grid-cols-[1fr_auto] md:items-center">
        <div>
          <h2 id="sources-title" className="text-2xl font-extrabold">Checked, sourced, and new every day</h2>
          <p className="mt-3 max-w-2xl text-muted">
            Every video is researched from primary and authoritative sources, listed on its page here. A new video goes
            live on the channel every day at {channel.publishTimeUtc} UTC, and this site’s home page always leads with the latest one.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <a href={subscribeUrl} className="button" rel="noopener">Subscribe</a>
          <a href={youtubeChannelUrl} className="button-ghost" rel="noopener">{channel.handle}</a>
        </div>
      </div>
    </section>
  </>;
}
