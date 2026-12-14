import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import { ThemeProvider } from 'jamstacks';
import { ThemeScript } from 'jamstacks/server';
import '@fontsource-variable/inter';
import '@fontsource-variable/montserrat';
import { SiteHeader } from '../components/site-header';
import { SiteFooter } from '../components/site-footer';
import { Analytics } from '../components/analytics';
import { channel } from '../content/channel';
import { asset } from '../lib/paths';
import { site } from '../lib/site';
import './tailwind.input.css';

const description = site.description || channel.introduction;

export const metadata: Metadata = {
  title: { default: `${channel.name}: a new missing step every day`, template: `%s · ${channel.name}` },
  description,
  ...(site.url ? { metadataBase: new URL(`${site.url}/`) } : {}),
  openGraph: { type: 'website', siteName: channel.name, title: channel.name, description, images: [asset('/og.jpg')] },
  twitter: { card: 'summary_large_image' },
  alternates: { types: { 'application/rss+xml': asset('/feed.xml') } },
};

export const viewport: Viewport = {
  themeColor: [{ media: '(prefers-color-scheme: dark)', color: '#0a1422' }, { media: '(prefers-color-scheme: light)', color: '#f4f1ea' }],
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return <html lang="en" suppressHydrationWarning>
    <head><ThemeScript defaultTheme="dark" /></head>
    <body><ThemeProvider defaultTheme="dark">
      <a className="skip-link" href="#main">Skip to content</a>
      <SiteHeader /><main id="main" tabIndex={-1}>{children}</main><SiteFooter />
    </ThemeProvider><Analytics /></body>
  </html>;
}
