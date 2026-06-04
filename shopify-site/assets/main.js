/**
 * ToolCrib Pro — Shopify Marketing Site JavaScript
 * Mobile menu, sticky header, pricing toggle, FAQ accordion,
 * tabs, smooth scroll, fade-in-on-scroll, newsletter, download gate
 */

(function () {
  'use strict';

  /* ============================================================
     1. Mobile Menu Toggle
     ============================================================ */
  function initMobileMenu() {
    var toggle = document.querySelector('[data-menu-toggle]');
    var menu = document.getElementById('mobile-menu');

    if (!toggle || !menu) return;

    toggle.addEventListener('click', function () {
      var isOpen = toggle.getAttribute('aria-expanded') === 'true';
      toggle.setAttribute('aria-expanded', String(!isOpen));
      menu.setAttribute('aria-hidden', String(isOpen));
      document.body.classList.toggle('mobile-menu-open', !isOpen);
    });

    // Close menu on escape key
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
        toggle.setAttribute('aria-expanded', 'false');
        menu.setAttribute('aria-hidden', 'true');
        document.body.classList.remove('mobile-menu-open');
        toggle.focus();
      }
    });

    // Close menu when clicking a nav link
    var links = menu.querySelectorAll('a');
    links.forEach(function (link) {
      link.addEventListener('click', function () {
        toggle.setAttribute('aria-expanded', 'false');
        menu.setAttribute('aria-hidden', 'true');
        document.body.classList.remove('mobile-menu-open');
      });
    });
  }

  /* ============================================================
     2. Sticky Header Scroll Effect
     ============================================================ */
  function initStickyHeader() {
    var header = document.getElementById('site-header');
    if (!header) return;

    var scrollThreshold = 50;
    var ticking = false;

    function onScroll() {
      if (!ticking) {
        window.requestAnimationFrame(function () {
          if (window.pageYOffset > scrollThreshold) {
            header.classList.add('header--scrolled');
            header.classList.add('is-scrolled');
          } else {
            header.classList.remove('header--scrolled');
            header.classList.remove('is-scrolled');
          }
          ticking = false;
        });
        ticking = true;
      }
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    // Run on load in case page is already scrolled
    onScroll();
  }

  /* ============================================================
     3. Pricing Monthly/Yearly Toggle
     ============================================================ */
  function initPricingToggle() {
    var toggleBtn = document.querySelector('[data-pricing-toggle]');
    if (!toggleBtn) return;

    var isYearly = false;
    var monthlyLabel = document.querySelector('[data-pricing-label="monthly"]');
    var yearlyLabel = document.querySelector('[data-pricing-label="yearly"]');
    var priceEls = document.querySelectorAll('[data-price-monthly]');
    var periodEls = document.querySelectorAll('[data-period]');
    var monthlyNotes = document.querySelectorAll('[data-note-monthly]');
    var yearlyNotes = document.querySelectorAll('[data-note-yearly]');

    function updatePricing() {
      // Toggle switch state
      toggleBtn.classList.toggle('is-yearly', isYearly);

      // Labels
      if (monthlyLabel) {
        monthlyLabel.classList.toggle('is-active', !isYearly);
      }
      if (yearlyLabel) {
        yearlyLabel.classList.toggle('is-active', isYearly);
      }

      // Price amounts
      priceEls.forEach(function (el) {
        var monthly = el.getAttribute('data-price-monthly');
        var yearly = el.getAttribute('data-price-yearly');
        el.textContent = isYearly ? '$' + yearly : '$' + monthly;
      });

      // Period labels
      periodEls.forEach(function (el) {
        el.textContent = isYearly ? '/mo' : '/mo';
      });

      // Annual notes
      monthlyNotes.forEach(function (el) {
        el.style.display = isYearly ? 'none' : '';
      });
      yearlyNotes.forEach(function (el) {
        el.style.display = isYearly ? '' : 'none';
      });
    }

    toggleBtn.addEventListener('click', function () {
      isYearly = !isYearly;
      updatePricing();
    });

    // Allow clicking the labels to toggle
    if (monthlyLabel) {
      monthlyLabel.addEventListener('click', function () {
        if (isYearly) {
          isYearly = false;
          updatePricing();
        }
      });
    }
    if (yearlyLabel) {
      yearlyLabel.addEventListener('click', function () {
        if (!isYearly) {
          isYearly = true;
          updatePricing();
        }
      });
    }
  }

  /* ============================================================
     4. FAQ Accordion
     ============================================================ */
  function initFaqAccordion() {
    var faqItems = document.querySelectorAll('[data-faq-item]');
    if (!faqItems.length) return;

    faqItems.forEach(function (item) {
      var trigger = item.querySelector('[data-faq-trigger]');
      var answer = item.querySelector('.pricing-faq__answer');

      if (!trigger || !answer) return;

      trigger.addEventListener('click', function () {
        var isOpen = item.classList.contains('is-open');

        // Close all other items
        faqItems.forEach(function (other) {
          if (other !== item) {
            other.classList.remove('is-open');
            var otherTrigger = other.querySelector('[data-faq-trigger]');
            var otherAnswer = other.querySelector('.pricing-faq__answer');
            if (otherTrigger) otherTrigger.setAttribute('aria-expanded', 'false');
            if (otherAnswer) otherAnswer.setAttribute('aria-hidden', 'true');
          }
        });

        // Toggle current
        item.classList.toggle('is-open', !isOpen);
        trigger.setAttribute('aria-expanded', String(!isOpen));
        answer.setAttribute('aria-hidden', String(isOpen));
      });
    });
  }

  /* ============================================================
     5. Product / Screenshot Tab Switching
     ============================================================ */
  function initTabs() {
    var tabTriggers = document.querySelectorAll('[data-tab-trigger]');
    if (!tabTriggers.length) return;

    tabTriggers.forEach(function (trigger) {
      trigger.addEventListener('click', function () {
        var targetTab = trigger.getAttribute('data-tab-trigger');
        var container = trigger.closest('section') || trigger.closest('.product-tabs');
        if (!container) return;

        // Deactivate all triggers
        container.querySelectorAll('[data-tab-trigger]').forEach(function (t) {
          t.classList.remove('is-active');
          t.setAttribute('aria-selected', 'false');
        });

        // Deactivate all panels
        container.querySelectorAll('[data-tab-panel]').forEach(function (p) {
          p.classList.remove('is-active');
        });

        // Activate clicked trigger and its panel
        trigger.classList.add('is-active');
        trigger.setAttribute('aria-selected', 'true');

        var panel = container.querySelector('[data-tab-panel="' + targetTab + '"]');
        if (panel) {
          panel.classList.add('is-active');
        }
      });
    });
  }

  /* ============================================================
     6. Smooth Scroll to Anchors
     ============================================================ */
  function initSmoothScroll() {
    document.addEventListener('click', function (e) {
      var link = e.target.closest('a[href^="#"]');
      if (!link) return;

      var targetId = link.getAttribute('href');
      if (targetId === '#' || targetId.length < 2) return;

      var target = document.querySelector(targetId);
      if (!target) return;

      e.preventDefault();

      var headerHeight = 80;
      var targetPosition = target.getBoundingClientRect().top + window.pageYOffset - headerHeight;

      window.scrollTo({
        top: targetPosition,
        behavior: 'smooth'
      });

      // Update URL without scrolling
      if (history.pushState) {
        history.pushState(null, null, targetId);
      }
    });
  }

  /* ============================================================
     7. Fade-in-on-Scroll (IntersectionObserver)
     ============================================================ */
  function initFadeInOnScroll() {
    var elements = document.querySelectorAll('.fade-in-section');
    if (!elements.length) return;

    // Bail out if IntersectionObserver is not supported
    if (!('IntersectionObserver' in window)) {
      elements.forEach(function (el) {
        el.style.opacity = '1';
        el.style.transform = 'none';
      });
      return;
    }

    // Initial hidden state
    elements.forEach(function (el) {
      el.style.opacity = '0';
      el.style.transform = 'translateY(30px)';
      el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    });

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
      }
    );

    elements.forEach(function (el) {
      observer.observe(el);
    });
  }

  /* ============================================================
     8. Newsletter Form Submission
     ============================================================ */
  function initNewsletterForm() {
    var form = document.getElementById('footer-newsletter');
    if (!form) return;

    form.addEventListener('submit', function (e) {
      var btn = form.querySelector('button[type="submit"]');
      if (btn) {
        var originalText = btn.textContent;
        btn.textContent = 'Subscribing...';
        btn.disabled = true;

        // Re-enable after Shopify processes (form submits normally via Liquid)
        setTimeout(function () {
          btn.textContent = originalText;
          btn.disabled = false;
        }, 3000);
      }
    });
  }

  /* ============================================================
     9. Product Image Gallery
     ============================================================ */
  function initProductGallery() {
    var thumbs = document.querySelectorAll('[data-gallery-thumb]');
    var mainImage = document.getElementById('product-main-image');
    if (!thumbs.length || !mainImage) return;

    thumbs.forEach(function (thumb) {
      thumb.addEventListener('click', function () {
        // Update main image
        var src = thumb.getAttribute('data-image-src');
        var alt = thumb.getAttribute('data-image-alt');
        if (src) mainImage.src = src;
        if (alt) mainImage.alt = alt;

        // Update active state
        thumbs.forEach(function (t) {
          t.classList.remove('is-active');
        });
        thumb.classList.add('is-active');
      });
    });
  }

  /* ============================================================
     10. Product Quantity Buttons
     ============================================================ */
  function initQuantityButtons() {
    var minusBtn = document.querySelector('[data-quantity-minus]');
    var plusBtn = document.querySelector('[data-quantity-plus]');
    var input = document.querySelector('[data-quantity-input]');

    if (!minusBtn || !plusBtn || !input) return;

    minusBtn.addEventListener('click', function () {
      var val = parseInt(input.value, 10) || 1;
      if (val > 1) {
        input.value = val - 1;
      }
    });

    plusBtn.addEventListener('click', function () {
      var val = parseInt(input.value, 10) || 1;
      input.value = val + 1;
    });

    input.addEventListener('change', function () {
      var val = parseInt(input.value, 10);
      if (isNaN(val) || val < 1) {
        input.value = 1;
      }
    });
  }

  /* ============================================================
     11. Subscription Selector (Product Page)
     ============================================================ */
  function initSubscriptionSelector() {
    var radios = document.querySelectorAll('[data-subscription-radio]');
    if (!radios.length) return;

    radios.forEach(function (radio) {
      radio.addEventListener('change', function () {
        // Update active state on option containers
        var options = document.querySelectorAll('.product-subscription__option');
        options.forEach(function (opt) {
          opt.classList.remove('is-active');
        });
        radio.closest('.product-subscription__option').classList.add('is-active');
      });
    });
  }

  /* ============================================================
     12. Variant Option Selector (Product Page)
     ============================================================ */
  function initVariantSelector() {
    var optionBtns = document.querySelectorAll('[data-variant-option]');
    if (!optionBtns.length) return;

    optionBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var optionName = btn.getAttribute('data-variant-option');
        // Deactivate siblings in the same option group
        var siblings = document.querySelectorAll('[data-variant-option="' + optionName + '"]');
        siblings.forEach(function (s) {
          s.classList.remove('is-active');
        });
        btn.classList.add('is-active');
      });
    });
  }

  /* ============================================================
     13. Collection Filter Toggle (Mobile)
     ============================================================ */
  function initCollectionFilters() {
    var filterToggle = document.querySelector('[data-filter-toggle]');
    var sidebar = document.querySelector('[data-collection-sidebar]');

    if (!filterToggle || !sidebar) return;

    filterToggle.addEventListener('click', function () {
      sidebar.classList.toggle('is-open');
      var isOpen = sidebar.classList.contains('is-open');
      filterToggle.textContent = isOpen ? 'Hide Filters' : 'Filters';
    });

    // Sort dropdown
    var sortSelect = document.querySelector('[data-sort-select]');
    if (sortSelect) {
      sortSelect.addEventListener('change', function () {
        var sortValue = sortSelect.value;
        var url = new URL(window.location.href);
        url.searchParams.set('sort_by', sortValue);
        window.location.href = url.toString();
      });
    }
  }

  /* ============================================================
     14. Download Email Gate
     ============================================================ */
  function initDownloadGate() {
    var gate = document.getElementById('download-gate');
    var gateForm = document.querySelector('[data-gate-form]');
    var closeButtons = document.querySelectorAll('[data-gate-close]');
    var gatedLinks = document.querySelectorAll('[data-download-gated]');

    if (!gate || !gatedLinks.length) return;

    var pendingFileUrl = null;
    var emailCollected = sessionStorage.getItem('tcpro_download_email');

    function openGate(fileUrl) {
      pendingFileUrl = fileUrl;
      gate.classList.add('is-open');
      gate.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';

      var emailInput = gate.querySelector('#gate-email');
      if (emailInput) emailInput.focus();
    }

    function closeGate() {
      gate.classList.remove('is-open');
      gate.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
      pendingFileUrl = null;
    }

    function triggerDownload(url) {
      if (!url) return;
      var a = document.createElement('a');
      a.href = url;
      a.download = '';
      a.style.display = 'none';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
    }

    // Gated download links
    gatedLinks.forEach(function (link) {
      link.addEventListener('click', function (e) {
        e.preventDefault();
        var fileUrl = link.getAttribute('data-file-url');

        if (emailCollected) {
          // Already collected email this session, skip gate
          triggerDownload(fileUrl);
        } else {
          openGate(fileUrl);
        }
      });
    });

    // Close buttons
    closeButtons.forEach(function (btn) {
      btn.addEventListener('click', closeGate);
    });

    // Escape key
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && gate.classList.contains('is-open')) {
        closeGate();
      }
    });

    // Form submission
    if (gateForm) {
      gateForm.addEventListener('submit', function (e) {
        e.preventDefault();
        var emailInput = gate.querySelector('#gate-email');
        var email = emailInput ? emailInput.value.trim() : '';

        if (!email) return;

        // Store in session so we don't ask again
        sessionStorage.setItem('tcpro_download_email', email);
        emailCollected = email;

        // Send to Shopify customer API or external service
        // This posts to the Shopify newsletter endpoint
        fetch('/contact', {
          method: 'POST',
          headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
          body: 'form_type=customer&utf8=%E2%9C%93&contact%5Btags%5D=download&contact%5Bemail%5D=' + encodeURIComponent(email)
        }).catch(function () {
          // Silently fail — the download still works
        });

        closeGate();
        triggerDownload(pendingFileUrl);
      });
    }
  }

  /* ============================================================
     Initialize All Modules on DOMContentLoaded
     ============================================================ */
  function init() {
    initMobileMenu();
    initStickyHeader();
    initPricingToggle();
    initFaqAccordion();
    initTabs();
    initSmoothScroll();
    initFadeInOnScroll();
    initNewsletterForm();
    initProductGallery();
    initQuantityButtons();
    initSubscriptionSelector();
    initVariantSelector();
    initCollectionFilters();
    initDownloadGate();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
