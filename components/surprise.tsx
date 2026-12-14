'use client';

import { useRouter } from 'next/navigation';
import { route } from '../lib/paths';

/** Opens a random published video. Hidden without JavaScript (it needs it). */
export function SurpriseMe({ slugs, className = 'button-ghost' }: { slugs: string[]; className?: string }) {
  const router = useRouter();
  if (!slugs.length) return null;
  return <button type="button" className={`${className} no-print`} onClick={() => {
    router.push(route(`/videos/${slugs[Math.floor(Math.random() * slugs.length)]}/`));
  }}>
    <svg viewBox="0 0 24 24" className="size-4" aria-hidden="true"><path d="M3 7h3l9 10h6M3 17h3l3-3.5M15 7h6M18 4l3 3-3 3M18 14l3 3-3 3" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
    Surprise me
  </button>;
}
