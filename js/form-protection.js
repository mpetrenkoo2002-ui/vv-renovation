(function () {
  'use strict';

  window.vvQuoteCaptchaLoaded = function () {
    document.querySelectorAll('.quote-captcha-widget').forEach(function (container) {
      if (container.hasAttribute('data-widget-id')) return;
      try {
        var widgetId = window.grecaptcha.render(container, {
          sitekey: container.getAttribute('data-sitekey'),
          size: container.clientWidth < 304 ? 'compact' : 'normal',
          callback: function () {
            var form = container.closest('form');
            var status = form && form.querySelector('.quote-request-status');
            if (status && !form.hasAttribute('aria-busy')) status.hidden = true;
          }
        });
        container.setAttribute('data-widget-id', String(widgetId));
      } catch (_) {
        // The form keeps its inputs and offers the phone alternative if CAPTCHA cannot load.
      }
    });
  };

  document.addEventListener('DOMContentLoaded', function () {
    if (!document.querySelector('.quote-captcha-widget')) return;
    var script = document.createElement('script');
    script.src = 'https://www.google.com/recaptcha/api.js?onload=vvQuoteCaptchaLoaded&render=explicit';
    script.async = true;
    script.defer = true;
    document.head.appendChild(script);
  });
})();
