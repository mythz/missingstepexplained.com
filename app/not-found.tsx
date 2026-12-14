import { LogoMark } from '../components/logo';
import { SiteLink } from '../components/site-link';

export default function NotFound() {
  return <section className="wrap py-24 text-center">
    <LogoMark className="mx-auto size-24 text-ink" animated />
    <p className="eyebrow mt-8">404</p>
    <h1 className="mt-3 text-[clamp(2.2rem,5vw,3.6rem)] font-extrabold">This step is missing.</h1>
    <p className="mx-auto mt-4 max-w-md text-muted">The page isn’t here, or its video isn’t out yet. Today’s missing step is.</p>
    <div className="mt-8 flex flex-wrap justify-center gap-3">
      <SiteLink href="/" className="button">Video of the day</SiteLink>
      <SiteLink href="/videos/" className="button-ghost">All videos</SiteLink>
    </div>
  </section>;
}
