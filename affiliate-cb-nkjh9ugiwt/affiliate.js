// ClickBank affiliate version only. Reads the affiliate ID from links like /affiliate-cb-nkjh9ugiwt/?ref=jane123
// and keeps it for the visit. Loads before Google Tag Manager on every affiliate page.
(function () {
  var BASE = '/affiliate-cb-nkjh9ugiwt/';
  var KEY = 'affcb_ref';
  // Letters, numbers, dashes and underscores only, so emails can't be used as IDs.
  function clean(value) {
    return /^[A-Za-z0-9_-]{1,64}$/.test(value || '') ? value : '';
  }

  var id = clean(new URLSearchParams(window.location.search).get('ref'));
  try {
    if (id) sessionStorage.setItem(KEY, id);
    else id = clean(sessionStorage.getItem(KEY));
  } catch (error) {}

  window.AFFILIATE_ID = id;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ site_version: 'affiliate-clickbank', affiliate_id: id || 'none' });

  // Keep the ID on links inside this version, so it survives opening a new tab.
  document.addEventListener('DOMContentLoaded', function () {
    if (!id) return;
    document.querySelectorAll('a[href^="' + BASE + '"]').forEach(function (link) {
      var url = new URL(link.href);
      url.searchParams.set('ref', id);
      link.href = url.pathname + url.search + url.hash;
    });
  });
})();
