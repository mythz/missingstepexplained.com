/** The channel mark: two white steps and the missing one between them, dashed in amber. */
export function LogoMark({ className = 'size-9', animated = false }: { className?: string; animated?: boolean }) {
  return <svg viewBox="440 440 1052 1052" className={className} aria-hidden="true" focusable="false">
    <path d="M483 1127H915V1255H611V1449H483Z M1073 483H1449V611H1201V805H1073Z" fill="currentColor" />
    <path d="M785 805H1201V933H907V1127H785Z" fill="var(--amber)" fillOpacity=".12" stroke="var(--amber)"
      strokeWidth="26" strokeDasharray="34 30" strokeLinejoin="round" className={animated ? 'march' : undefined}
      style={{ filter: 'drop-shadow(0 0 28px var(--amber-glow))' }} />
  </svg>;
}

export function Wordmark() {
  return <span className="flex items-center gap-2.5">
    <LogoMark className="size-8 text-ink" />
    <span className="font-display text-[1.02rem] font-extrabold leading-none tracking-tight">
      The Missing <span className="text-amber-ink">Step</span>
    </span>
  </span>;
}
