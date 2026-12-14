'use client';

import { useEffect, useState } from 'react';

const pad = (n: number) => String(n).padStart(2, '0');

/** Live countdown to the next video. Static output shows `children` (neutral copy) until mounted. */
export function Countdown({ to, children }: { to: string; children: React.ReactNode }) {
  const [left, setLeft] = useState<number | null>(null);
  useEffect(() => {
    const target = Date.parse(to);
    const tick = () => setLeft(target - Date.now());
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [to]);
  if (left === null) return <>{children}</>;
  if (left <= 0) return <span>The next missing step is out now. <a href="" className="text-link">Refresh</a> to see it.</span>;
  const s = Math.floor(left / 1000);
  const d = Math.floor(s / 86400), h = Math.floor((s % 86400) / 3600), m = Math.floor((s % 3600) / 60);
  return <span>Next missing step in{' '}
    <span className="font-mono font-bold tabular-nums text-amber-ink" aria-live="off">
      {d ? `${d}d ` : ''}{pad(h)}:{pad(m)}:{pad(s % 60)}
    </span>
  </span>;
}
