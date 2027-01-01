/* GA4 begin_checkout for every checkout link on the site (Zylvie and Stripe),
   including the quiz result links that quiz.js builds after the page loads.
   Listens in the capture phase, so it runs before the page's own click handlers
   and never needs to know about individual buttons.
   gut-emotion-map.html sends its own begin_checkout on [data-checkout], so those are skipped.
   Tracking can never stop the click from going through. */
(function () {
  document.addEventListener('click', function (e) {
    try {
      var link = e.target.closest && e.target.closest('a[href]');
      if (!link) return;
      if (link.matches('[data-checkout]')) return; /* gut-emotion-map.html already tracks these */
      var href = link.href || '';
      if (!/zylvie\.com|buy\.stripe\.com|checkout\.stripe\.com/i.test(href)) return;
      if (typeof window.gtag !== 'function') return;
      window.gtag('event', 'begin_checkout', {
        link_url: href,
        link_text: (link.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 100),
        page_path: location.pathname,
        transport_type: 'beacon'
      });
    } catch (err) { /* never block the click */ }
  }, true);
})();
