'use client';

import { useEffect, useState } from 'react';

// "Steps climbed": the videos this browser has opened, kept only in localStorage.
const KEY = 'mse:climbed';
const EVENT = 'mse:climbed';

function read(): string[] {
  try { return JSON.parse(localStorage.getItem(KEY) || '[]'); } catch { return []; }
}

function useClimbed(): string[] | null {
  const [list, setList] = useState<string[] | null>(null);
  useEffect(() => {
    const update = () => setList(read());
    update();
    window.addEventListener(EVENT, update);
    window.addEventListener('storage', update);
    return () => { window.removeEventListener(EVENT, update); window.removeEventListener('storage', update); };
  }, []);
  return list;
}

/** Records a visit to a video page. */
export function MarkClimbed({ slug }: { slug: string }) {
  useEffect(() => {
    try {
      const list = read();
      if (!list.includes(slug)) {
        localStorage.setItem(KEY, JSON.stringify([...list, slug]));
        window.dispatchEvent(new Event(EVENT));
      }
    } catch { /* storage is optional */ }
  }, [slug]);
  return null;
}

/** A small "climbed" tick on cards of videos already opened. */
export function ClimbedBadge({ slug }: { slug: string }) {
  const list = useClimbed();
  if (!list?.includes(slug)) return null;
  return <span className="inline-flex items-center gap-1 rounded-full bg-amber/15 px-2 py-0.5 text-[.7rem] font-bold uppercase tracking-wider text-amber-ink">
    <svg viewBox="0 0 16 16" className="size-3" aria-hidden="true"><path d="M3 8.5l3 3 7-7" fill="none" stroke="currentColor" strokeWidth="2.2" /></svg>
    Climbed
  </span>;
}

/** "You've climbed 3 of 12 steps": progress over the published videos. */
export function ClimbedProgress({ slugs }: { slugs: string[] }) {
  const list = useClimbed();
  if (!list) return null;
  const done = slugs.filter(s => list.includes(s)).length;
  const pct = slugs.length ? Math.round((done / slugs.length) * 100) : 0;
  return <div className="min-w-56">
    <p className="text-sm text-muted">{done ? <>You’ve climbed <strong className="text-ink">{done}</strong> of {slugs.length} steps</> : <>Your climb starts with today’s step</>}</p>
    <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-surface-2" role="progressbar" aria-label="Videos watched" aria-valuemin={0} aria-valuemax={slugs.length} aria-valuenow={done}>
      <div className="h-full rounded-full bg-amber transition-[width] duration-700" style={{ width: `${pct}%` }} />
    </div>
  </div>;
}
