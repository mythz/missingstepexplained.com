import { DarkModeToggle } from 'jamstacks';
import { subscribeUrl } from '../content/channel';
import { Wordmark } from './logo';
import { SiteLink } from './site-link';

const nav = 'rounded-full px-3 py-1.5 text-sm font-semibold text-muted no-underline transition-colors hover:text-ink aria-[current]:bg-surface-2 aria-[current]:text-ink';

export function SiteHeader() {
  return <header className="sticky top-0 z-50 border-b border-line bg-bg/80 backdrop-blur-md">
    <div className="wrap flex min-h-16 items-center justify-between gap-3">
      <SiteLink href="/" className="no-underline" aria-label="The Missing Step, home"><Wordmark /></SiteLink>
      <nav aria-label="Main" className="flex items-center gap-1 sm:gap-2">
        <SiteLink href="/" markCurrent="page" className={`${nav} hidden sm:inline-flex`}>Today</SiteLink>
        <SiteLink href="/videos/" markCurrent="section" className={nav}>Videos</SiteLink>
        <SiteLink href="/about/" markCurrent="page" className={nav}>About</SiteLink>
        <DarkModeToggle />
        <a href={subscribeUrl} className="button hidden min-h-9! px-4! py-1.5! text-sm md:inline-flex" rel="noopener">Subscribe</a>
      </nav>
    </div>
  </header>;
}
