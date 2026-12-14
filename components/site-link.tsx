'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import type { AnchorHTMLAttributes, ReactNode } from 'react';
import { route } from '../lib/paths';

type SiteLinkProps = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href'> & {
  /** Site route such as /videos/ or /videos/nile/ (without the base path). */
  href: string;
  children: ReactNode;
  /** Mark as the current page when the route matches (navigation links). */
  markCurrent?: 'page' | 'section';
};

/** Internal link with client-side navigation and optional aria-current. */
export function SiteLink({ href, children, markCurrent, ...rest }: SiteLinkProps) {
  const pathname = usePathname();
  const target = route(href);
  const current = route(pathname || '/');
  const isCurrent = markCurrent === 'page' ? current === target
    : markCurrent === 'section' ? current === target || current.startsWith(target)
    : false;
  const ariaCurrent = isCurrent ? (current === target ? 'page' : 'true') : undefined;
  return <Link href={target} aria-current={ariaCurrent} {...rest}>{children}</Link>;
}
