import Script from 'next/script';
import { site } from '../lib/site';

/** Google Tag Manager (GTM-...) or Google Analytics 4 (G-...), only in production builds with an
 *  ID set (never in `npm run dev`). With GTM, the GA4 tag itself is configured in the container. */
export function Analytics() {
  if (!site.gaId || process.env.NODE_ENV !== 'production') return null;
  const id = site.gaId;
  if (id.startsWith('GTM-')) return <>
    <Script id="gtm" strategy="afterInteractive">
      {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${id}');`}
    </Script>
    <noscript><iframe src={`https://www.googletagmanager.com/ns.html?id=${id}`} height="0" width="0" style={{ display: 'none', visibility: 'hidden' }} /></noscript>
  </>;
  return <>
    <Script src={`https://www.googletagmanager.com/gtag/js?id=${id}`} strategy="afterInteractive" />
    <Script id="ga4" strategy="afterInteractive">
      {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${id}');`}
    </Script>
  </>;
}
