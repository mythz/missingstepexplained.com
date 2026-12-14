import { channel, youtubeChannelUrl } from '../content/channel';
import { asset } from '../lib/paths';
import { LogoMark } from './logo';
import { SiteLink } from './site-link';

export function SiteFooter() {
  return <footer className="mt-24 border-t border-line bg-surface/70">
    <div className="wrap grid gap-10 py-12 md:grid-cols-[1.4fr_1fr_1fr]">
      <div>
        <LogoMark className="size-12 text-ink" />
        <p className="mt-4 max-w-sm font-display text-lg font-bold leading-snug">{channel.promise}</p>
        <p className="mt-3 max-w-sm text-sm text-muted">Every video page lists the sources behind it.</p>
      </div>
      <div>
        <p className="eyebrow-muted">Explore</p>
        <ul className="mt-3 space-y-2 text-sm">
          <li><SiteLink href="/" className="hover:text-amber-ink">Video of the day</SiteLink></li>
          <li><SiteLink href="/videos/" className="hover:text-amber-ink">All videos</SiteLink></li>
          <li><SiteLink href="/about/" className="hover:text-amber-ink">About the channel</SiteLink></li>
        </ul>
      </div>
      <div>
        <p className="eyebrow-muted">Follow</p>
        <ul className="mt-3 space-y-2 text-sm">
          <li><a href={youtubeChannelUrl} className="hover:text-amber-ink" rel="noopener">YouTube {channel.handle}</a></li>
          <li><a href={asset('/feed.xml')} className="hover:text-amber-ink">RSS feed</a></li>
        </ul>
      </div>
    </div>
    <div className="wrap border-t border-line py-5 text-xs text-faint">© {channel.name} · missingstepexplained.com</div>
  </footer>;
}
