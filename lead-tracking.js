// Sequence Engineering — GA4 lead tracking.
// Fires generate_lead on contact form submit (valid fields only)
// and on mailto: link clicks. Mark generate_lead as a key event in GA4.
(function () {
  function sendLead(method) {
    if (typeof gtag === 'function') {
      gtag('event', 'generate_lead', { method: method });
    }
  }

  var form = document.getElementById('contactForm');
  if (form) {
    form.addEventListener('submit', function () {
      var value = function (id) {
        var el = document.getElementById(id);
        return el ? el.value.trim() : '';
      };
      // Mirror the form's own validation so incomplete submits are not counted.
      if (value('cf-name') && value('cf-email') && value('cf-message')) {
        sendLead('contact_form');
      }
    });
  }

  document.querySelectorAll('a[href^="mailto:"]').forEach(function (link) {
    link.addEventListener('click', function () {
      sendLead('email_click');
    });
  });
})();
