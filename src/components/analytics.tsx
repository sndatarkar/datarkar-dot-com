import Script from "next/script";

// Same accounts as the old shubhamdatarkar.com. All three IDs are public.
const GTM_ID = "GTM-MK7RTJR";
const PIXEL_ID = "4568625823364495";
// The GTM container only sends GA4 on the old /about-me.html, so GA4 is configured here. GTM then fetches gtag.js itself.
const GA_ID = "G-S7YQPEJWD2";

// Runs on the live domains only, so localhost, previews and the GitHub Pages copy never count as visits.
const LIVE_HOSTS = ["datarkar.com", "shubhamdatarkar.com"];

const snippet = `(function(w,d){
if(${JSON.stringify(LIVE_HOSTS)}.indexOf(location.hostname.replace(/^www\\./,''))<0)return;
function load(src){var s=d.createElement('script');s.async=true;s.src=src;d.head.appendChild(s);}
var l=w.dataLayer=w.dataLayer||[];
w.gtag=function(){l.push(arguments);};
l.push({'gtm.start':Date.now(),event:'gtm.js'});
load('https://www.googletagmanager.com/gtm.js?id=${GTM_ID}');
w.gtag('js',new Date());
w.gtag('config','${GA_ID}');
if(!w.fbq){
var n=w.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments);};
w._fbq=w._fbq||n;n.push=n;n.loaded=true;n.version='2.0';n.queue=[];
load('https://connect.facebook.net/en_US/fbevents.js');
}
w.fbq('init','${PIXEL_ID}');
w.fbq('track','PageView');
})(window,document);`;

/**
 * Google Tag Manager, GA4 and the Meta Pixel. GA4 and the Pixel count in-site page changes themselves:
 * a manual page_view on navigation would count twice. Waits for the page to finish loading so it never slows it down.
 */
export function Analytics() {
  return (
    <Script id="analytics" strategy="lazyOnload">
      {snippet}
    </Script>
  );
}
