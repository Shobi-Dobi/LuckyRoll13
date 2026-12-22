(function initializeLuckyRoll13Tracking(window, document) {
  'use strict';

  var trackingHostname = String(window.location.hostname || '').toLowerCase();
  var productionTrackingHosts = {
    'luckyroll13.com': true,
    'www.luckyroll13.com': true
  };

  if (!productionTrackingHosts[trackingHostname]) {
    window.__luckyRoll13TrackingSuppressedForQa = true;
    window.__luckyRoll13TrackingSuppressedForNonProduction = true;
    return;
  }

  if (window.__luckyRoll13TrackingLoaded) {
    return;
  }

  // Do not start either third-party library when the visitor opts out. The
  // preference is local to this browser and never needed for a form or a link.
  var browser = window.navigator || {};
  var privacySignal = browser.globalPrivacyControl === true ||
    browser.doNotTrack === '1' || window.doNotTrack === '1';
  var preferenceKey = 'luckyroll13:analytics-disabled';
  var disabled = false;
  try {
    disabled = window.localStorage.getItem(preferenceKey) === '1';
  } catch (error) {
    // Storage can be unavailable in a private browsing context.
  }

  var settings = document.getElementById('analytics-settings');
  if (settings && settings.querySelector) {
    var english = document.documentElement.lang === 'en';
    var button = settings.querySelector('button');
    var status = settings.querySelector('[role="status"]');
    function updatePreferenceLabel(saved) {
      button.hidden = privacySignal;
      button.textContent = disabled
        ? (english ? 'Allow analytics' : 'הפעלת מדידה')
        : (english ? 'Turn off analytics' : 'כיבוי המדידה');
      if (privacySignal) {
        status.textContent = english ? 'Your browser has turned off analytics.' : 'המדידה כבויה לפי הגדרות הדפדפן שלך.';
      } else {
        status.textContent = disabled
          ? (english ? 'Analytics preference: off.' : 'העדפת מדידה בדפדפן זה — כבויה.')
          : (english ? 'Analytics preference: on.' : 'העדפת מדידה בדפדפן זה — פעילה.');
        if (saved) status.textContent += english ? ' Saved for the next page load.' : ' הבחירה נשמרה ותיכנס לתוקף בטעינת העמוד הבאה.';
      }
    }
    updatePreferenceLabel(false);
    settings.hidden = false;
    button.addEventListener('click', function changePreference() {
      try {
        if (disabled) window.localStorage.removeItem(preferenceKey);
        else window.localStorage.setItem(preferenceKey, '1');
        disabled = !disabled;
        updatePreferenceLabel(true);
      } catch (error) {
        status.textContent = english
          ? 'Could not save your choice. You can turn on Global Privacy Control in a supported browser.'
          : 'לא ניתן לשמור את הבחירה. אפשר להפעיל GPC בדפדפן שתומך בכך.';
      }
    });
  }

  // Both external libraries can read the browser address. Skip loading them on
  // unrecognised query strings instead of trying to redact a URL after sending.
  var privateAddress = false;
  new URLSearchParams(window.location.search).forEach(function (value, key) {
    var campaign = /^utm_(source|medium|campaign|content|term|id)$/i.test(key);
    var clickId = /^(gclid|gbraid|wbraid|fbclid|msclkid)$/i.test(key);
    if (campaign && /^[a-z0-9_. ~\u0590-\u05ff-]{1,160}$/i.test(value) && !/\d{9}/.test(value)) return;
    if (clickId && /^[a-z0-9_.~-]{1,512}$/i.test(value)) return;
    privateAddress = true;
  });
  var hash = window.location.hash;
  if (hash && (!/^#[a-z][a-z0-9_-]*$/i.test(hash) || !document.getElementById(hash.slice(1)))) privateAddress = true;
  if (privacySignal || disabled || privateAddress) {
    window.__luckyRoll13TrackingDisabled = true;
    return;
  }

  window.__luckyRoll13TrackingLoaded = true;

  var pageAddress = window.location.origin + window.location.pathname;
  var referringOrigin = '';
  try {
    if (document.referrer) referringOrigin = new URL(document.referrer).origin;
  } catch (error) {
    // A malformed referrer is not needed for measurement.
  }

  var gaMeasurementId = 'G-P90EZYYDSS';
  var pixelId = '1404519714948556';
  var pendingLeadStorageKey = 'luckyroll13:pending-form-lead';
  var trackedLeadStoragePrefix = 'luckyroll13:tracked-form-lead:';

  function getSessionStorage() {
    try {
      return window.sessionStorage;
    } catch (error) {
      return null;
    }
  }

  function readSessionItem(storage, key) {
    try {
      return storage ? storage.getItem(key) : null;
    } catch (error) {
      return null;
    }
  }

  function writeSessionItem(storage, key, value) {
    try {
      if (!storage) return false;
      storage.setItem(key, value);
      return true;
    } catch (error) {
      return false;
    }
  }

  function removeSessionItem(storage, key) {
    try {
      if (storage) storage.removeItem(key);
    } catch (error) {
      // Storage restrictions must never break navigation or form submission.
    }
  }

  function readFormValue(form, fieldName) {
    var field = form.elements && form.elements.namedItem(fieldName);
    return field && typeof field.value === 'string' ? field.value : '';
  }

  function trackedLeadFormName(form) {
    if (!form || typeof form.matches !== 'function' || !form.matches('form')) {
      return '';
    }

    var formName = (form.getAttribute('name') || '').trim();
    var method = (form.getAttribute('method') || form.method || '').toUpperCase();

    if (!/(^|-)lead$/i.test(formName) || method !== 'POST') {
      return '';
    }

    if (form.hasAttribute('data-track-lead-form')) {
      return formName;
    }

    if (form.getAttribute('data-netlify') === 'true') {
      return formName;
    }

    var netlifyFormName = form.elements && form.elements.namedItem('form-name');
    var hasProcessedNetlifyIdentity =
      netlifyFormName &&
      String(netlifyFormName.tagName || '').toLowerCase() === 'input' &&
      String(netlifyFormName.type || '').toLowerCase() === 'hidden' &&
      netlifyFormName.value === formName;

    return hasProcessedNetlifyIdentity ? formName : '';
  }

  window.dataLayer = window.dataLayer || [];

  if (!window.gtag) {
    window.gtag = function () {
      window.dataLayer.push(arguments);
    };
  }

  if (!document.getElementById('ga4-script')) {
    var gaScript = document.createElement('script');
    gaScript.id = 'ga4-script';
    gaScript.async = true;
    gaScript.src =
      'https://www.googletagmanager.com/gtag/js?id=' +
      encodeURIComponent(gaMeasurementId);
    document.head.appendChild(gaScript);
  }

  if (!window.__luckyRoll13Ga4Initialized) {
    window.gtag('js', new Date());
    window.gtag('config', gaMeasurementId, {
      page_location: pageAddress + window.location.search,
      page_referrer: referringOrigin
    });
    window.__luckyRoll13Ga4Initialized = true;
  }

  if (!window.fbq) {
    var fbq = function () {
      fbq.callMethod
        ? fbq.callMethod.apply(fbq, arguments)
        : fbq.queue.push(arguments);
    };

    window.fbq = fbq;
    window._fbq = fbq;
    fbq.push = fbq;
    fbq.loaded = true;
    fbq.version = '2.0';
    fbq.queue = [];
  }

  if (!document.getElementById('meta-pixel-script')) {
    var pixelScript = document.createElement('script');
    pixelScript.id = 'meta-pixel-script';
    pixelScript.async = true;
    pixelScript.src = 'https://connect.facebook.net/en_US/fbevents.js';
    document.head.appendChild(pixelScript);
  }

  if (!window.__luckyRoll13PixelInitialized) {
    window.fbq('init', pixelId);
    window.__luckyRoll13PixelInitialized = true;
  }

  if (!window.__luckyRoll13PageViewTracked) {
    window.fbq('track', 'PageView');
    window.__luckyRoll13PageViewTracked = true;
  }

  function trackConfirmedFormLead() {
    var normalizedPath = window.location.pathname.replace(/\/+$/, '');
    var isThankYouPage =
      normalizedPath === '/thank-you.html' ||
      normalizedPath === '/thank-you' ||
      normalizedPath === '/en/thank-you';

    if (!isThankYouPage) return;

    var storage = getSessionStorage();

    if (!storage) return;

    var pendingLead;

    try {
      pendingLead = JSON.parse(readSessionItem(storage, pendingLeadStorageKey) || 'null');
    } catch (error) {
      removeSessionItem(storage, pendingLeadStorageKey);
      return;
    }

    if (
      !pendingLead ||
      typeof pendingLead.id !== 'string' ||
      typeof pendingLead.formName !== 'string' ||
      typeof pendingLead.createdAt !== 'number' ||
      Date.now() - pendingLead.createdAt > 2 * 60 * 60 * 1000
    ) {
      removeSessionItem(storage, pendingLeadStorageKey);
      return;
    }

    var trackedLeadStorageKey = trackedLeadStoragePrefix + pendingLead.id;

    if (readSessionItem(storage, trackedLeadStorageKey)) {
      removeSessionItem(storage, pendingLeadStorageKey);
      return;
    }

    if (!writeSessionItem(storage, trackedLeadStorageKey, '1')) return;
    removeSessionItem(storage, pendingLeadStorageKey);

    // Ignore arbitrary values left by an earlier page or an old cached script.
    var sourcePath = String(pendingLead.sourcePage || '').split(/[?#]/)[0];
    if (!/^\/(en\/)?(kids|women-boxing)\/?$/.test(sourcePath)) sourcePath = '';
    var ga4LeadParameters = {
      send_to: gaMeasurementId,
      form_name: pendingLead.formName,
      form_language: pendingLead.language || '',
      interest: pendingLead.interest || '',
      preferred_location: pendingLead.preferredLocation || '',
      lead_source: 'website_form',
      source_page: sourcePath,
      page_location: pageAddress,
      transport_type: 'beacon'
    };

    window.gtag('event', 'generate_lead', ga4LeadParameters);
    window.gtag('event', 'trial_form_success', ga4LeadParameters);

    var metaLeadParameters = {
      content_name: pendingLead.formName,
      content_category: 'website_form',
      form_language: pendingLead.language || '',
      interest: pendingLead.interest || '',
      preferred_location: pendingLead.preferredLocation || '',
      page_url: sourcePath || pageAddress
    };

    window.fbq('track', 'Lead', metaLeadParameters, {
      eventID: pendingLead.id
    });
    window.fbq('track', 'Contact', {
      contact_method: 'website_form',
      form_name: pendingLead.formName,
      page_url: sourcePath || pageAddress
    }, {
      eventID: pendingLead.id + '-contact'
    });
  }

  trackConfirmedFormLead();

  if (window.__luckyRoll13ContactTrackingBound) {
    return;
  }

  window.__luckyRoll13ContactTrackingBound = true;

  document.addEventListener('click', function trackContactClick(event) {
    var target = event.target;

    if (!target || typeof target.closest !== 'function') {
      return;
    }

    var link = target.closest('a[href]');

    if (!link) {
      return;
    }

    var url;

    try {
      url = new URL(link.href, window.location.href);
    } catch (error) {
      return;
    }

    var hostname = url.hostname.toLowerCase();
    var contactMethod = null;
    var clickEventName = null;
    var isTrialCta = link.hasAttribute('data-trial-cta');

    if (
      hostname === 'wa.me' ||
      hostname === 'whatsapp.com' ||
      hostname.endsWith('.whatsapp.com')
    ) {
      contactMethod = 'whatsapp';
      clickEventName = 'whatsapp_click';
    } else if (url.protocol === 'tel:') {
      contactMethod = 'phone';
      clickEventName = 'phone_click';
    } else if (
      hostname === 'maps.app.goo.gl' ||
      hostname === 'maps.google.com' ||
      (hostname.endsWith('google.com') && url.pathname.indexOf('/maps') !== -1)
    ) {
      clickEventName = 'maps_click';
    } else if (hostname === 'waze.com' || hostname.endsWith('.waze.com')) {
      clickEventName = 'waze_click';
    }

    if (!clickEventName && !isTrialCta) {
      return;
    }

    // Count destinations without recording numbers, WhatsApp text or map queries.
    var destination = url.protocol === 'tel:' ? 'tel:' : url.origin;
    if (url.origin === window.location.origin) destination += url.pathname;
    if (clickEventName) {
      window.gtag('event', clickEventName, {
        send_to: gaMeasurementId,
        link_url: destination,
        page_location: pageAddress,
        transport_type: 'beacon'
      });
    }

    if (isTrialCta) {
      window.gtag('event', 'trial_booking_click', {
        send_to: gaMeasurementId,
        link_url: destination,
        page_location: pageAddress,
        transport_type: 'beacon'
      });
    }

    if (contactMethod === 'whatsapp') {
      var shouldWaitForGa4 =
        !event.defaultPrevented &&
        (typeof event.button !== 'number' || event.button === 0) &&
        !event.metaKey &&
        !event.ctrlKey &&
        !event.shiftKey &&
        !event.altKey &&
        (!link.target || link.target.toLowerCase() === '_self');
      var continueNavigation = null;

      if (shouldWaitForGa4) {
        event.preventDefault();

        var navigationCompleted = false;

        continueNavigation = function () {
          if (navigationCompleted) {
            return;
          }

          navigationCompleted = true;
          window.location.assign(link.href);
        };
      }

      var ga4EventParameters = {
        send_to: gaMeasurementId,
        link_url: destination,
        page_location: pageAddress,
        transport_type: 'beacon'
      };

      if (continueNavigation) {
        ga4EventParameters.event_callback = continueNavigation;
        ga4EventParameters.event_timeout = 300;
      }

      window.gtag('event', 'whatsapp_lead', ga4EventParameters);

      if (continueNavigation) {
        window.setTimeout(continueNavigation, 350);
      }
    }

    if (contactMethod) {
      var contactEventId =
        'contact-' +
        Date.now() +
        '-' +
        Math.random().toString(36).slice(2, 10);

      window.fbq('track', 'Contact', {
        contact_method: contactMethod,
        page_url: pageAddress
      }, {
        eventID: contactEventId
      });
    }
  });

  document.addEventListener('submit', function trackTrialFormSubmit(event) {
    var form = event.target;
    var formName = trackedLeadFormName(form);

    if (!formName) return;

    var language = readFormValue(form, 'language') || document.documentElement.lang || '';
    var interest = readFormValue(form, 'interest');
    var preferredLocation = readFormValue(form, 'preferred-location');
    var storage = getSessionStorage();
    var leadEventId =
      formName + '-' + Date.now() + '-' + Math.random().toString(36).slice(2, 10);
    var eventIdField = form.elements && form.elements.namedItem('event_id');

    if (!eventIdField && typeof form.appendChild === 'function') {
      eventIdField = document.createElement('input');
      eventIdField.type = 'hidden';
      eventIdField.name = 'event_id';
      form.appendChild(eventIdField);
    }

    if (eventIdField) {
      eventIdField.value = leadEventId;
    }

    if (storage) {
      writeSessionItem(
        storage,
        pendingLeadStorageKey,
        JSON.stringify({
          id: leadEventId,
          formName: formName,
          language: language,
          interest: interest,
          preferredLocation: preferredLocation,
          sourcePage: window.location.pathname,
          createdAt: Date.now()
        })
      );
    }

    window.gtag('event', 'trial_form_submit', {
      send_to: gaMeasurementId,
      form_name: formName,
      form_language: language,
      interest: interest,
      preferred_location: preferredLocation,
      page_location: pageAddress,
      transport_type: 'beacon'
    });
  });
})(window, document);
