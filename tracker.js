/* Anonymous visit tracking -> Cloudflare Worker -> Telegram.
   Set ENDPOINT after deploying the worker. Add ?me=1 once to ignore your own visits. */
(() => {
  const ENDPOINT = 'https://gc-site-tracker.giulio-gc.workers.dev';
  try {
    if (location.search.includes('me=1')) localStorage.setItem('gc_me', '1');
    if (!ENDPOINT || localStorage.getItem('gc_me') || navigator.doNotTrack === '1') return;
    const returning = !!localStorage.getItem('gc_vid');
    const vid = localStorage.getItem('gc_vid') || Math.random().toString(36).slice(2, 10);
    localStorage.setItem('gc_vid', vid);
    const send = (o) => { const b = JSON.stringify({ vid, returning, ...o }); navigator.sendBeacon ? navigator.sendBeacon(ENDPOINT, new Blob([b], { type: 'text/plain' })) : fetch(ENDPOINT, { method: 'POST', body: b, keepalive: true }); };
    const t0 = Date.now(), apps = new Set();
    window.gcTrack = (a) => apps.add(a);
    let ref = ''; try { ref = document.referrer ? new URL(document.referrer).hostname : ''; } catch {}
    send({ type: 'visit', ref, lang: navigator.language, tz: Intl.DateTimeFormat().resolvedOptions().timeZone, device: matchMedia('(pointer:coarse)').matches ? 'mobile' : 'desktop' });
    let sent = false;
    addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden' && !sent) { sent = true; send({ type: 'summary', secs: (Date.now() - t0) / 1000, apps: [...apps] }); } });
  } catch {}
})();
