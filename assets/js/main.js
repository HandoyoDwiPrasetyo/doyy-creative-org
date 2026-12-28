(function () {
  const root = document.documentElement;
  const THEME_KEY = 'doyy_theme';
  const LANG_KEY = 'doyy_lang';

  /* ------------------------------------------------------------------------
     1. Theme (Light / OLED Dark)
     ------------------------------------------------------------------------ */
  function applyTheme(theme) {
    root.setAttribute('data-theme', theme);
    const toggleBtn = document.querySelector('[data-theme-toggle]');
    if (toggleBtn) {
      toggleBtn.setAttribute(
        'aria-label',
        theme === 'dark' ? 'Switch to Light Mode' : 'Switch to OLED Dark Mode'
      );
      toggleBtn.innerHTML =
        theme === 'dark'
          ? '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>'
          : '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>';
    }
  }

  const savedTheme = localStorage.getItem(THEME_KEY);
  const prefersDark =
    window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  applyTheme(savedTheme || (prefersDark ? 'dark' : 'light'));

  /* ------------------------------------------------------------------------
     2. Bilingual Language Switcher (EN default for Google OAuth / Play review)
     ------------------------------------------------------------------------ */
  function getInitialLang() {
    const params = new URLSearchParams(window.location.search);
    const paramLang = params.get('lang');
    if (paramLang === 'id' || paramLang === 'en') {
      return paramLang;
    }
    const saved = localStorage.getItem(LANG_KEY);
    if (saved === 'id' || saved === 'en') {
      return saved;
    }
    return 'en';
  }

  function applyLang(lang) {
    root.setAttribute('data-lang', lang);
    root.setAttribute('lang', lang);
    localStorage.setItem(LANG_KEY, lang);

    document.querySelectorAll('[data-lang-btn]').forEach(function (btn) {
      const isActive = btn.getAttribute('data-lang-btn') === lang;
      btn.classList.toggle('active', isActive);
      btn.setAttribute('aria-pressed', String(isActive));
    });

    document.querySelectorAll('[data-en][data-id]').forEach(function (el) {
      const text = el.getAttribute(lang === 'id' ? 'data-id' : 'data-en');
      if (text !== null) {
        el.textContent = text;
      }
    });
  }

  /* ------------------------------------------------------------------------
     3. Hydrate Centralized Config (Emails, WhatsApp, Effective Dates)
     ------------------------------------------------------------------------ */
  function hydrateConfig() {
    const cfg = window.DOYY_CONFIG;
    if (!cfg) return;

    document.querySelectorAll('[data-cfg-email="support"]').forEach(function (el) {
      el.textContent = cfg.supportEmail;
      if (el.tagName === 'A') {
        el.setAttribute('href', 'mailto:' + cfg.supportEmail);
      }
    });

    document.querySelectorAll('[data-cfg-email="privacy"]').forEach(function (el) {
      el.textContent = cfg.privacyEmail;
      if (el.tagName === 'A') {
        el.setAttribute('href', 'mailto:' + cfg.privacyEmail);
      }
    });

    document.querySelectorAll('[data-cfg-wa]').forEach(function (el) {
      const msg = encodeURIComponent(
        el.getAttribute('data-cfg-wa-msg') ||
          'Halo doyy creative, saya ingin bertanya tentang aplikasi Anda.'
      );
      if (el.tagName === 'A') {
        el.setAttribute('href', 'https://wa.me/' + cfg.whatsappNumber + '?text=' + msg);
      }
      if (el.hasAttribute('data-cfg-wa-text')) {
        el.textContent = cfg.whatsappDisplay;
      }
    });

    document.querySelectorAll('[data-cfg-github]').forEach(function (el) {
      if (el.tagName === 'A') {
        el.setAttribute('href', cfg.githubOrgUrl);
      }
    });

    document.querySelectorAll('[data-cfg-year]').forEach(function (el) {
      el.textContent = String(new Date().getFullYear());
    });
  }

  /* ------------------------------------------------------------------------
     4. Interactive Fundoy Privacy Mode Preview + Mobile Nav
     ------------------------------------------------------------------------ */
  document.addEventListener('DOMContentLoaded', function () {
    applyTheme(root.getAttribute('data-theme') || 'light');
    applyLang(getInitialLang());
    hydrateConfig();

    const themeBtn = document.querySelector('[data-theme-toggle]');
    if (themeBtn) {
      themeBtn.addEventListener('click', function () {
        const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
        localStorage.setItem(THEME_KEY, next);
        applyTheme(next);
      });
    }

    document.querySelectorAll('[data-lang-btn]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const nextLang = btn.getAttribute('data-lang-btn');
        if (nextLang === 'en' || nextLang === 'id') {
          applyLang(nextLang);
        }
      });
    });

    const menuBtn = document.querySelector('[data-mobile-menu]');
    const navLinks = document.querySelector('[data-nav-links]');
    if (menuBtn && navLinks) {
      menuBtn.addEventListener('click', function () {
        const isOpen = navLinks.classList.toggle('open');
        menuBtn.setAttribute('aria-expanded', String(isOpen));
      });
    }

    const privacyToggle = document.querySelector('[data-privacy-preview-toggle]');
    if (privacyToggle) {
      let hidden = false;
      privacyToggle.addEventListener('click', function () {
        hidden = !hidden;
        document.querySelectorAll('[data-sensitive-value]').forEach(function (el) {
          el.textContent = hidden
            ? 'Rp •••••••'
            : el.getAttribute('data-sensitive-value');
        });
        const labelEl = privacyToggle.querySelector('[data-privacy-label]');
        if (labelEl) {
          const isId = root.getAttribute('data-lang') === 'id';
          labelEl.textContent = hidden
            ? isId
              ? 'Tampilkan'
              : 'Show'
            : isId
              ? 'Mode Privasi'
              : 'Privacy Mode';
        }
      });
    }
  });
})();
