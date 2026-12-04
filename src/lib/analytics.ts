import type { SiteConfig } from './site';

// Public GA4 web-stream identifier, not a Measurement Protocol API secret.
export const ga4MeasurementId = 'G-9C278VQDXP';
export const ga4Origin = 'https://www.calculatorfree.io';

export function ga4Bootstrap(config: SiteConfig): string | undefined {
  if (!config.indexable || config.origin !== ga4Origin) return undefined;
  return `(() => {
    function start() {
      var id = ${JSON.stringify(ga4MeasurementId)};
      var origin = ${JSON.stringify(ga4Origin)};
      if (window.location.origin !== origin || window.__calculatorFreeGA4 || window['ga-disable-' + id]) return;
      if (navigator.globalPrivacyControl === true || navigator.doNotTrack === '1' || window.doNotTrack === '1') return;
      if (/^\\/(?:embed|data)(?:\\/|$)/.test(window.location.pathname)) return;
      var robots = document.querySelectorAll('meta[name="robots"], meta[name="googlebot"]');
      for (var i = 0; i < robots.length; i++) {
        if (/(?:^|[\\s,])(?:noindex|none)(?:$|[\\s,])/i.test(robots[i].content)) return;
      }
      var canonical = document.querySelector('link[rel="canonical"]');
      if (!canonical) return;
      var page;
      try { page = new URL(canonical.href); } catch (_) { return; }
      if (page.origin !== origin || page.search || page.hash) return;
      // Do not send legacy query inputs, #calc share state or referrer parameters.
      var referrer = '';
      try { referrer = document.referrer ? new URL(document.referrer).origin + '/' : ''; } catch (_) {}
      window.__calculatorFreeGA4 = true;
      window.dataLayer = window.dataLayer || [];
      window.gtag = window.gtag || function() { window.dataLayer.push(arguments); };
      window.gtag('js', new Date());
      window.gtag('set', { page_location: page.href, page_referrer: referrer });
      window.gtag('config', id, {
        send_page_view: false,
        allow_google_signals: false,
        allow_ad_personalization_signals: false
      });
      window.gtag('event', 'page_view', {
        send_to: id, page_location: page.href, page_referrer: referrer, page_title: document.title
      });
      var script = document.createElement('script');
      script.async = true;
      script.referrerPolicy = 'origin';
      script.src = 'https://www.googletagmanager.com/gtag/js?id=' + id;
      document.head.appendChild(script);
    }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start, { once: true });
    else start();
  })();`;
}
