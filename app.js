/**
 * app.js — UI behaviour for the CV site (vanilla JavaScript, no frameworks).
 *
 * Modules in this file (top → bottom):
 *  1. Theme         — light/dark + localStorage
 *  2. Mobile menu   — burger toggle + aria labels
 *  3. Scroll        — header shadow, back-to-top button
 *  4. Navigation    — active section highlight
 *  5. Reveal        — IntersectionObserver for [data-reveal]
 *  6. Typing line   — hero role rotation
 *  7. Language      — wires EN/SV to CVI18n.applyLang
 *  8. Clipboard     — copy email with fallback
 */
(function () {
  "use strict";

  /* ─── Shared state & DOM refs ─── */

  var prefersReducedMotion =
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  var documentRoot = document.documentElement;
  var navigationToggleButton = document.getElementById("navToggle");
  var siteHeaderElement = document.querySelector(".site-header");
  var mobileMenuElement = document.getElementById("mobileMenu");
  var themeToggleButton = document.getElementById("themeToggle");
  var scrollToTopButton = document.getElementById("toTop");
  var heroTypedElement = document.getElementById("typed");

  var currentLanguageCode = "en";
  var typingPhrases = CVI18n.COPY.en.hero.typed.slice();
  var typingAnimationTimer = null;

  function setBurgerMenuLabel(isMenuOpen) {
    var languagePack = CVI18n.COPY[currentLanguageCode] || CVI18n.COPY.en;
    navigationToggleButton.setAttribute(
      "aria-label",
      isMenuOpen ? languagePack.menu.close : languagePack.menu.open
    );
  }

  /* ─── 1. Theme ─── */

  var savedThemePreference = null;
  try {
    savedThemePreference = localStorage.getItem("theme");
  } catch (storageError) { /* localStorage blocked — use default theme */ }

  if (savedThemePreference) {
    documentRoot.dataset.theme = savedThemePreference;
  } else if (window.matchMedia("(prefers-color-scheme: dark)").matches) {
    documentRoot.dataset.theme = "dark";
  }

  themeToggleButton.addEventListener("click", function () {
    var nextTheme = documentRoot.dataset.theme === "dark" ? "light" : "dark";
    documentRoot.dataset.theme = nextTheme;
    try {
      localStorage.setItem("theme", nextTheme);
    } catch (storageError) { /* ignore */ }
  });

  /* ─── 2. Mobile menu ─── */

  function closeMobileMenu() {
    siteHeaderElement.classList.remove("menu-open");
    navigationToggleButton.setAttribute("aria-expanded", "false");
    setBurgerMenuLabel(false);
  }

  navigationToggleButton.addEventListener("click", function () {
    var isOpen = siteHeaderElement.classList.toggle("menu-open");
    navigationToggleButton.setAttribute("aria-expanded", String(isOpen));
    setBurgerMenuLabel(isOpen);
  });

  mobileMenuElement.querySelectorAll("a").forEach(function (menuLink) {
    menuLink.addEventListener("click", closeMobileMenu);
  });

  /* ─── 3. Scroll (header + back to top) ─── */

  function handlePageScroll() {
    siteHeaderElement.classList.toggle("scrolled", window.scrollY > 24);
    scrollToTopButton.classList.toggle("show", window.scrollY > 600);
  }

  window.addEventListener("scroll", handlePageScroll, { passive: true });
  handlePageScroll();

  scrollToTopButton.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: prefersReducedMotion ? "auto" : "smooth" });
  });

  /* ─── 4. Active nav link for visible section ─── */

  var desktopNavLinks = document.querySelectorAll(".nav__link");
  var sectionVisibilityObserver = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var sectionHash = "#" + entry.target.id;
        desktopNavLinks.forEach(function (navLink) {
          navLink.classList.toggle("active", navLink.getAttribute("href") === sectionHash);
        });
      });
    },
    { rootMargin: "-45% 0px -50% 0px" }
  );

  document.querySelectorAll("main section[id]").forEach(function (sectionElement) {
    sectionVisibilityObserver.observe(sectionElement);
  });

  /* ─── 5. Scroll reveal ─── */

  var revealTargets = document.querySelectorAll("[data-reveal]");

  if (prefersReducedMotion) {
    revealTargets.forEach(function (element) {
      element.classList.add("in-view");
    });
  } else {
    var revealObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -40px 0px" }
    );
    revealTargets.forEach(function (element) {
      revealObserver.observe(element);
    });
  }

  /* ─── 6. Hero typing animation ─── */

  var typingPhraseIndex = 0;
  var typingCharacterIndex = 0;
  var isDeletingCharacters = false;

  function clearTypingTimer() {
    if (typingAnimationTimer) {
      clearTimeout(typingAnimationTimer);
      typingAnimationTimer = null;
    }
  }

  function restartTypingAnimation() {
    clearTypingTimer();
    if (!heroTypedElement) return;

    if (prefersReducedMotion) {
      heroTypedElement.textContent = typingPhrases[0] || "";
      return;
    }

    typingPhraseIndex = 0;
    typingCharacterIndex = typingPhrases[0] ? typingPhrases[0].length : 0;
    isDeletingCharacters = false;

    (function typeNextCharacter() {
      var currentPhrase = typingPhrases[typingPhraseIndex] || "";
      heroTypedElement.textContent = currentPhrase.slice(0, typingCharacterIndex);

      var pauseMilliseconds = isDeletingCharacters ? 26 : 52;
      if (!isDeletingCharacters && typingCharacterIndex === currentPhrase.length) {
        pauseMilliseconds = 2200;
        isDeletingCharacters = true;
      } else if (isDeletingCharacters && typingCharacterIndex === 0) {
        isDeletingCharacters = false;
        typingPhraseIndex = (typingPhraseIndex + 1) % typingPhrases.length;
        pauseMilliseconds = 400;
      }

      typingCharacterIndex += isDeletingCharacters ? -1 : 1;
      typingAnimationTimer = setTimeout(typeNextCharacter, pauseMilliseconds);
    })();
  }

  /* ─── 7. Language (EN / SV) ─── */

  function applySiteLanguage(languageCode) {
    if (languageCode !== "en" && languageCode !== "sv") languageCode = "en";
    currentLanguageCode = languageCode;

    CVI18n.applyLang(languageCode, function (updatedTypingPhrases) {
      typingPhrases = updatedTypingPhrases.slice();
      restartTypingAnimation();
    });
  }

  var savedLanguageCode = null;
  try {
    savedLanguageCode = localStorage.getItem("lang");
  } catch (storageError) { /* use default language */ }

  if (savedLanguageCode === "sv") {
    applySiteLanguage("sv");
  } else {
    applySiteLanguage("en");
  }

  document.querySelectorAll(".lang-toggle__btn").forEach(function (languageButton) {
    languageButton.addEventListener("click", function () {
      var requestedLang = languageButton.getAttribute("data-lang");
      if (requestedLang && requestedLang !== currentLanguageCode) {
        applySiteLanguage(requestedLang);
      }
    });
  });

  /* ─── 8. Copy email ─── */

  function copyTextWithFallback(textToCopy) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(textToCopy).catch(function () {
        return Promise.resolve(legacyCopyText(textToCopy));
      });
    }
    return Promise.resolve(legacyCopyText(textToCopy));
  }

  function legacyCopyText(textToCopy) {
    var hiddenTextArea = document.createElement("textarea");
    hiddenTextArea.value = textToCopy;
    hiddenTextArea.style.position = "fixed";
    hiddenTextArea.style.opacity = "0";
    document.body.appendChild(hiddenTextArea);
    hiddenTextArea.select();
    try {
      document.execCommand("copy");
    } catch (copyError) {
      document.body.removeChild(hiddenTextArea);
      return false;
    }
    document.body.removeChild(hiddenTextArea);
    return true;
  }

  document.querySelectorAll(".copy-btn").forEach(function (copyButton) {
    copyButton.addEventListener("click", function () {
      var emailAddress = copyButton.dataset.email;
      var languagePack = CVI18n.COPY[currentLanguageCode] || CVI18n.COPY.en;

      copyTextWithFallback(emailAddress).then(function () {
        copyButton.classList.add("copied");
        copyButton.setAttribute("aria-label", languagePack.contact.copied);
        setTimeout(function () {
          copyButton.classList.remove("copied");
          copyButton.setAttribute("aria-label", languagePack.contact.copy);
        }, 2000);
      });
    });
  });

  var yearElement = document.getElementById("year");
  if (yearElement) yearElement.textContent = String(new Date().getFullYear());
})();