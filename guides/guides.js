// Smart Credit Method — Guides
// Sends guide engagement to Google Tag Manager so you can see which guides
// lead to sales-page visits. In GTM, create a Custom Event trigger for
// "guide_cta_click" (and optionally "guide_faq_open").
(function () {
  window.dataLayer = window.dataLayer || [];
  var guide = document.body.getAttribute('data-guide') || 'guides-index';

  document.addEventListener('click', function (e) {
    var link = e.target.closest && e.target.closest('a[data-cta]');
    if (!link) return;
    window.dataLayer.push({
      event: 'guide_cta_click',
      guide_slug: guide,
      cta_location: link.getAttribute('data-cta'),
      link_url: link.href
    });
  });

  document.addEventListener('toggle', function (e) {
    var el = e.target;
    if (!el || el.tagName !== 'DETAILS' || !el.open || !el.closest('.g-faq')) return;
    var q = el.querySelector('summary');
    window.dataLayer.push({
      event: 'guide_faq_open',
      guide_slug: guide,
      faq_question: q ? q.textContent.trim() : ''
    });
  }, true);

  // Letter Shortcut page: copy and print buttons.
  document.addEventListener('click', function (e) {
    var btn = e.target.closest && e.target.closest('button[data-shortcut]');
    if (!btn) return;
    var action = btn.getAttribute('data-shortcut');
    window.dataLayer.push({ event: 'shortcut_' + action, guide_slug: guide });
    if (action === 'print') {
      window.print();
      return;
    }

    var letter = document.getElementById('shortcut-letter');
    var status = document.querySelector('.s-status');
    function selectInstead() {
      window.getSelection().selectAllChildren(letter);
      status.textContent = 'The letter is selected. Use your device\'s Copy option to copy it.';
    }
    if (!navigator.clipboard) {
      selectInstead();
      return;
    }
    navigator.clipboard.writeText(letter.textContent).then(function () {
      status.textContent = 'Letter copied. Paste it into a document and fill in the [brackets].';
    }, selectInstead);
  });
})();
