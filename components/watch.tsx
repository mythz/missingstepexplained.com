'use client';

import { useRef, useState } from 'react';
import { timestamp } from '../lib/format';

export interface WatchChapter { t: number; title: string | null; image?: string }

/**
 * A light YouTube player: our own poster until the visitor presses play, then the
 * privacy-enhanced embed. Without JavaScript the poster links to the video on YouTube.
 * With `chapters`, a chapter rail beside the player seeks the video.
 */
export function Watch({ videoId, title, poster, chapters, momentLabel = false, priority = false }: {
  videoId: string;
  title: string;
  poster?: string;
  chapters?: (WatchChapter & { src?: string })[];
  momentLabel?: boolean;
  priority?: boolean;
}) {
  const [start, setStart] = useState<number | null>(null);
  const frame = useRef<HTMLIFrameElement>(null);
  const box = useRef<HTMLDivElement>(null);

  const play = (t = 0) => {
    const win = frame.current?.contentWindow;
    if (start !== null && win) {
      win.postMessage(JSON.stringify({ event: 'command', func: 'seekTo', args: [t, true] }), '*');
      win.postMessage(JSON.stringify({ event: 'command', func: 'playVideo', args: [] }), '*');
    } else {
      setStart(t);
    }
    if (box.current && box.current.getBoundingClientRect().top < 0) box.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(videoId)}?autoplay=1&rel=0&enablejsapi=1&start=${start ?? 0}`;
  const player = <div ref={box} className="step-outline">
    <div className="relative aspect-video overflow-hidden rounded-xl bg-black shadow-2xl shadow-black/40">
      {start !== null
        ? <iframe ref={frame} src={src} title={title} className="absolute inset-0 size-full"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin" allowFullScreen />
        : <a href={`https://www.youtube.com/watch?v=${encodeURIComponent(videoId)}`}
            onClick={e => { e.preventDefault(); play(0); }}
            className="group absolute inset-0 block" aria-label={`Play: ${title}`}>
            {poster ? <img src={poster} alt="" className="size-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
              fetchPriority={priority ? 'high' : 'auto'} loading={priority ? 'eager' : 'lazy'} /> : null}
            <span className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />
            <span className="absolute left-1/2 top-1/2 grid size-20 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-amber text-on-amber shadow-[0_0_0_10px_var(--amber-glow)] transition-transform duration-300 group-hover:scale-110 sm:size-24">
              <svg viewBox="0 0 24 24" className="ml-1 size-9 sm:size-10" aria-hidden="true"><path d="M7 4.5v15l13-7.5z" fill="currentColor" /></svg>
            </span>
          </a>}
    </div>
  </div>;

  if (!chapters?.length) return player;
  return <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_20rem]">
    {player}
    <div className="panel relative overflow-hidden">
      <p className="eyebrow-muted border-b border-line px-4 py-3">{momentLabel ? 'Jump in' : 'Chapters'}</p>
      <ol className="max-h-[22rem] overflow-y-auto p-2 lg:absolute lg:inset-x-0 lg:bottom-0 lg:top-11 lg:max-h-none">
        {chapters.map((c, i) => <li key={c.t}>
          <button type="button" onClick={() => play(c.t)}
            className="group flex w-full items-center gap-3 rounded-lg p-2 text-left transition-colors hover:bg-surface-2">
            {c.src ? <img src={c.src} alt="" loading="lazy" className="aspect-video w-24 shrink-0 rounded-md object-cover" /> : null}
            <span className="min-w-0">
              <span className="block font-mono text-xs text-amber-ink">{timestamp(c.t)}</span>
              <span className="line-clamp-2 text-sm font-semibold leading-snug group-hover:text-amber-ink">{c.title ?? `Moment ${i + 1}`}</span>
            </span>
          </button>
        </li>)}
      </ol>
    </div>
  </div>;
}
