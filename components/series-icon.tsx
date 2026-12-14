import type { Series } from '../content/series';

/** Blueprint line drawings for each series, echoing the channel banner. */
export function SeriesIcon({ icon, className = 'size-10' }: { icon: Series['icon']; className?: string }) {
  const common = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.6, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const };
  return <svg viewBox="0 0 48 48" className={className} aria-hidden="true" focusable="false">
    {icon === 'fracture' && <g {...common}>
      <path d="M6 10h36M6 38h36M12 10v28M36 10v28M12 24h24M24 10v14" />
      <path d="M24 24l-3 5 4 3-2 6" stroke="var(--amber)" strokeDasharray="3 2.5" />
    </g>}
    {icon === 'terrain' && <g {...common}>
      <path d="M4 34c6-2 8-9 14-9s7 6 12 6 8-8 14-9" />
      <path d="M4 40c7-1 10-5 16-5s9 3 14 3 7-3 10-3" opacity=".6" />
      <path d="M8 26c5-3 7-12 13-12s6 7 10 7 7-6 11-8" opacity=".6" />
      <path d="M21 8v20" stroke="var(--amber)" strokeDasharray="3 2.5" />
    </g>}
    {icon === 'gears' && <g {...common}>
      <circle cx="18" cy="20" r="9" /><circle cx="18" cy="20" r="3" />
      <path d="M18 7v4M18 29v4M5 20h4M27 20h4M8.8 10.8l2.8 2.8M24.4 26.4l2.8 2.8M8.8 29.2l2.8-2.8M24.4 13.6l2.8-2.8" />
      <circle cx="34" cy="34" r="7" stroke="var(--amber)" strokeDasharray="3 2.5" /><circle cx="34" cy="34" r="2" />
    </g>}
    {icon === 'compass' && <g {...common}>
      <circle cx="24" cy="24" r="17" />
      <path d="M24 7l14.7 25.5H9.3z" />
      <circle cx="24" cy="24" r="6" stroke="var(--amber)" strokeDasharray="3 2.5" />
      <path d="M24 24l10-10" opacity=".6" />
    </g>}
  </svg>;
}
