(function initializeSiteNavigation(window, document) {
  'use strict';

  var isEnglish = document.documentElement.lang.toLowerCase().indexOf('en') === 0;
  var accessibilityPath = isEnglish ? '/en/accessibility/' : '/accessibility/';
  var footerColumn = document.querySelector('.footer .footer-row > div:first-child');
  var accessibilityLink = document.querySelector('a[href="' + accessibilityPath + '"]');

  if (footerColumn && !accessibilityLink) {
    accessibilityLink = document.createElement('a');
    accessibilityLink.href = accessibilityPath;
    accessibilityLink.textContent = isEnglish ? 'Accessibility statement' : 'הצהרת נגישות';
    footerColumn.appendChild(document.createElement('br'));
    footerColumn.appendChild(accessibilityLink);
  }

  var skipLink = document.querySelector('.skip[href="#main"]');
  var main = document.getElementById('main');

  if (skipLink && main) {
    main.setAttribute('tabindex', '-1');
    skipLink.addEventListener('click', function focusMainContent() {
      window.setTimeout(function () {
        main.focus({ preventScroll: true });
      }, 0);
    });
  }

  var attributionKeys = /^(utm_(source|medium|campaign|content|term|id)|gclid|gbraid|wbraid|fbclid|msclkid)$/i;
  var currentParameters = new URLSearchParams(window.location.search);
  var currentHash = '';

  if (window.location.hash) {
    try {
      if (document.getElementById(decodeURIComponent(window.location.hash.slice(1)))) {
        currentHash = window.location.hash;
      }
    } catch (error) {
      currentHash = '';
    }
  }

  document.querySelectorAll('.language-switcher a[href]').forEach(function preserveAttribution(link) {
    var target;

    try {
      target = new URL(link.getAttribute('href'), window.location.origin);
    } catch (error) {
      return;
    }

    currentParameters.forEach(function copyAttribution(value, key) {
      if (window.__luckyRoll13TrackingDisabled || !attributionKeys.test(key)) return;
      if (!/^[a-z0-9_. ~\u0590-\u05ff-]{1,512}$/i.test(value)) return;
      if (/^utm_/i.test(key) && (/\d{9}/.test(value) || value.length > 160)) return;
      target.searchParams.set(key, value);
    });

    if (currentHash) target.hash = currentHash;
    link.href = target.pathname + target.search + target.hash;
  });

  var kidsLeadForm = document.querySelector('form[data-kids-lead-form]');

  if (kidsLeadForm) {
    var kidsLocation = kidsLeadForm.querySelector('[data-kids-location]');
    var kidsInterest = kidsLeadForm.querySelector('[data-kids-interest]');

    function availableLocations(option) {
      return (option.getAttribute('data-available-locations') || '')
        .split(/\s+/)
        .filter(Boolean);
    }

    function syncKidsInterests() {
      if (!kidsLocation || !kidsInterest) return;

      var selectedLocation = kidsLocation.value;

      Array.prototype.forEach.call(kidsInterest.options, function updateInterest(option) {
        var locations = availableLocations(option);
        option.disabled = Boolean(
          selectedLocation &&
          selectedLocation !== 'not-sure' &&
          locations.length &&
          locations.indexOf(selectedLocation) === -1
        );
      });

      if (kidsInterest.selectedOptions[0] && kidsInterest.selectedOptions[0].disabled) {
        kidsInterest.value = '';
      }
    }

    function syncKidsLocations() {
      if (!kidsLocation || !kidsInterest) return;

      var selectedInterest = kidsInterest.selectedOptions[0];
      var locations = selectedInterest ? availableLocations(selectedInterest) : [];

      Array.prototype.forEach.call(kidsLocation.options, function updateLocation(option) {
        option.disabled = Boolean(
          option.value &&
          option.value !== 'not-sure' &&
          locations.length &&
          locations.indexOf(option.value) === -1
        );
      });

      if (kidsLocation.selectedOptions[0] && kidsLocation.selectedOptions[0].disabled) {
        kidsLocation.value = '';
      }
    }

    if (kidsLocation && kidsInterest) {
      kidsLocation.addEventListener('change', syncKidsInterests);
      kidsInterest.addEventListener('change', syncKidsLocations);
      syncKidsInterests();
      syncKidsLocations();
    }
  }

  var menuButton = document.querySelector('.menu-toggle');
  var navigation = document.getElementById('primary-navigation');
  var closeButton = navigation && navigation.querySelector('.menu-close');

  if (!menuButton || !navigation) return;

  var openLabel = menuButton.getAttribute('data-open-label') || menuButton.getAttribute('aria-label');
  var closeLabel = menuButton.getAttribute('data-close-label') || openLabel;

  function closeGroups() {
    navigation.querySelectorAll('.nav-group[open]').forEach(function closeGroup(group) {
      group.open = false;
    });
  }

  function setMenuState(isOpen, returnFocus) {
    navigation.classList.toggle('is-open', isOpen);
    document.body.classList.toggle('navigation-open', isOpen);
    menuButton.setAttribute('aria-expanded', String(isOpen));
    menuButton.setAttribute('aria-label', isOpen ? closeLabel : openLabel);

    if (!isOpen) closeGroups();
    if (returnFocus) menuButton.focus();
  }

  menuButton.addEventListener('click', function toggleMenu() {
    setMenuState(!navigation.classList.contains('is-open'), false);
  });

  if (closeButton) {
    closeButton.addEventListener('click', function closeFromPanel() {
      setMenuState(false, true);
    });
  }

  navigation.addEventListener('click', function closeAfterNavigation(event) {
    if (event.target && typeof event.target.closest === 'function' && event.target.closest('a[href]')) {
      setMenuState(false, false);
    }
  });

  document.addEventListener('keydown', function closeWithEscape(event) {
    if (event.key !== 'Escape') return;
    var openGroup = navigation.querySelector('.nav-group[open]');
    if (openGroup) {
      openGroup.open = false;
      openGroup.querySelector('summary').focus();
    } else if (navigation.classList.contains('is-open')) {
      setMenuState(false, true);
    }
  });

  document.addEventListener('click', function closeOutsideNavigation(event) {
    if (!navigation.contains(event.target) && !menuButton.contains(event.target)) {
      setMenuState(false, false);
    }
  });

  var wideNavigation = window.matchMedia('(min-width: 1200px)');

  function closeOnFocusExit(event) {
    var nextFocus = event.relatedTarget;
    // Safari can blur the summary before dispatching a click on a submenu link.
    if (!nextFocus) return;

    var group = event.target.closest('.nav-group[open]');
    // Keep touch targets in place between pointer-down and click in the compact menu.
    if (wideNavigation.matches && group && !group.contains(nextFocus)) group.open = false;
    if (!navigation.contains(nextFocus) && !menuButton.contains(nextFocus)) {
      setMenuState(false, false);
    }
  }

  navigation.addEventListener('focusout', closeOnFocusExit);
  menuButton.addEventListener('focusout', closeOnFocusExit);
  wideNavigation.addEventListener('change', function resetNavigation() {
    var focused = document.activeElement;
    var group = focused && focused.closest('.nav-group[open]');
    setMenuState(false, false);
    if (!wideNavigation.matches && navigation.contains(focused)) {
      menuButton.focus();
    } else if (wideNavigation.matches && (focused === menuButton || focused === closeButton)) {
      var firstItem = navigation.querySelector('a[href], summary');
      if (firstItem) firstItem.focus();
    } else if (group) {
      group.querySelector('summary').focus();
    }
  });

  var currentPath = window.location.pathname.replace(/index\.html$/, '');

  navigation.querySelectorAll('a[href^="/"]').forEach(function markCurrentPage(link) {
    var linkPath = new URL(link.href, window.location.origin).pathname.replace(/index\.html$/, '');

    if (linkPath === currentPath) link.setAttribute('aria-current', 'page');
  });

  // Leave native navigation visible until the compact menu is usable.
  document.documentElement.classList.add('js-enabled');
})(window, document);
