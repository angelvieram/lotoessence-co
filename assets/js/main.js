// LotoEssence — Landing Page JS

(function () {
  'use strict';

  // WhatsApp floating button — show after scrolling past hero
  var waFloat = document.getElementById('wa-float');
  if (waFloat) {
    var shown = false;
    window.addEventListener('scroll', function () {
      var scrolled = window.scrollY > window.innerHeight * 0.5;
      if (scrolled && !shown) {
        waFloat.classList.add('visible');
        shown = true;
      }
    }, { passive: true });
  }

  // Track WhatsApp clicks via dataLayer (for GTM)
  document.addEventListener('click', function (e) {
    var link = e.target.closest('a[href*="wa.me"]');
    if (!link) return;

    var id = link.id || 'unknown';
    var section = link.closest('section');
    var sectionId = section ? section.id : 'floating';

    if (typeof window.dataLayer !== 'undefined') {
      window.dataLayer.push({
        event: 'clic_whatsapp',
        wa_section: sectionId,
        wa_button_id: id
      });
    }
  });
})();
