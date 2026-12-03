/*
  i18n.js — English (default) and Swedish copy for the CV site.

  HOW IT WORKS
  ────────────
  1. HTML tags translatable text with data-i18n="section.key" (plain text)
     or data-i18n-html="section.key" (safe HTML snippets).
  2. COPY.en and COPY.sv hold nested objects — keys match those attributes.
  3. CVI18n.applyLang("en" | "sv") updates the DOM and saves the choice in localStorage.
  4. app.js calls applyLang when the user clicks EN/SV.

  ADDING A STRING: duplicate the key under en and sv, then add data-i18n in HTML.
*/
(function (global) {
  "use strict";

  var COPY = {
    en: {
      meta: {
        title: "Lotfar Kaes · Senior Full-Stack Developer",
        description:
          "CV of Lotfar Kaes — senior software developer with 8+ years building React, Next.js, Node.js and scalable web platforms. Based in Malmö."
      },
      skip: "Skip to content",
      nav: { label: "Main navigation", about: "About", skills: "Skills", experience: "Experience", projects: "Projects", contact: "Contact", education: "Education" },
      lang: { group: "Choose language", en: "English", sv: "Swedish" },
      theme: { label: "Toggle dark mode", title: "Toggle theme" },
      menu: { open: "Open menu", close: "Close menu", cta: "Get in touch" },
      hero: {
        badge: "Senior full-stack · 8+ years",
        greeting: 'Hi, I\'m <span class="swash">Lotfar Kaes</span><span class="dot">.</span>',
        summary:
          "I combine solid backends with fast interfaces in React, Next.js and TypeScript. Over eight years I've shipped CRM, e-commerce and business systems — and today I build my own products with AI and cloud tech.",
        ctaContact: "Get in touch",
        ctaPdf: "Download CV (PDF)",
        role: "Senior Software Developer · Full-stack",
        stat1: "years experience",
        stat2: "React & Node",
        stat3: "own products",
        floatCloud: "AI & cloud",
        typed: [
          "builds scalable web platforms.",
          "delivers full-stack with React and Node.",
          "turns complex needs into clear code."
        ],
        altLinkedIn: "LinkedIn profile",
        altEmail: "Send email",
        altPhone: "Call me",
        altPhoto: "Portrait of Lotfar Kaes"
      },
      about: {
        eyebrow: "( 01 ) — About",
        title: 'Who I am and <em>how I work</em>',
        p1: "As a full-stack developer I've built scalable web platforms and business-critical systems for over eight years. I combine PHP, C#/.NET and Node.js backends with modern front ends in React, Next.js, Vue.js, TypeScript and Tailwind.",
        p2: "At Vessinge IT I led development of CRM, e-commerce, HR and property systems. I designed APIs and microservices, talked requirements with clients and turned them into software people actually enjoy using.",
        p3: "Since early 2026 I run my own SaaS products from idea to production — with LLM integration, cloud hosting and a stack I know deeply: Next.js, Prisma, PostgreSQL and Git.",
        factsLabel: "Quick facts",
        factsTitle: "Quick facts",
        factName: "Name",
        factLive: "Based in",
        factLang: "Languages",
        factFocus: "Focus",
        factWork: "Ways of working",
        factLangVal: "Swedish · English",
        chip1: "Client-focused",
        chip2: "Code review & TDD",
        chip3: "API design",
        chip4: "Team player"
      },
      skills: {
        eyebrow: "( 02 ) — Tech",
        title: 'Tools I use <em>every day</em>',
        core: "Core skills",
        barHint: "Percentages reflect real-world experience — not an exam score.",
        bar2: "Node.js, APIs & microservices",
        bar4: "Vue.js & responsive front end",
        stack: "Stack & tools",
        aiTitle: "AI & cloud",
        aiText:
          "I integrate LLM APIs and cloud services into products — from prompt design to deploy — so users get smart, automated workflows."
      },
      experience: {
        eyebrow: "( 03 ) — Experience",
        title: 'Where I\'ve <em>built</em>',
        e1when: "Jan 2026 — present",
        e1role: 'Independent software developer <span class="at">· Self-employed</span>',
        e1desc:
          "I design, build and operate my own SaaS products end to end. Stack: Next.js, React, Node.js, Tailwind, Prisma, PostgreSQL, TypeScript and Git. LLM and cloud services where they make the product better.",
        e2when: "Dec 2017 — Nov 2025",
        e2role: 'Software developer <span class="at">· Vessinge IT, Malmö</span>',
        e2desc:
          "I led full-stack delivery of business systems: CRM, e-commerce, HR and property platforms. Backend in Laravel and C#, front end in Vue and React, faster releases with Docker and Linux. Code review, refactoring and TDD were part of daily work.",
        e3when: "Nov 2016 — Jun 2017",
        e3role: 'Systems developer <span class="at">· Barkfors Fleet AB, Malmö</span>',
        e3desc:
          "I improved a transport management system for fleet operators. C#, SQL, MVC/MVVM and responsive UI with HTML, CSS, JavaScript and jQuery — including Telerik Kendo and DevExpress."
      },
      projects: {
        eyebrow: "( 04 ) — Projects",
        title: 'Products I\'m <em>building</em>',
        p1desc:
          "My own SaaS product in active development. Modern web stack focused on usability and scalable cloud architecture.",
        p1link: "Visit site",
        p2desc:
          "E-commerce product platform I develop and operate — from concept to production, with the same full-stack approach as my other SaaS work.",
        p3title: "Enterprise platforms · Vessinge IT",
        p3desc:
          "Custom CRM, HR and property systems for clients. API and microservice architecture that handles growing data and parallel user flows."
      },
      education: {
        eyebrow: "( 05 ) — Education",
        title: 'Formal <em>background</em>',
        degree: "B.Sc. Software Development",
        school: "Kristianstad University",
        note: "Foundation in programming, systems design and web development — the base I've built on in every role since.",
        langTitle: "Languages",
        langOrg: "Everyday and professional communication",
        langSv: "<strong>Swedish</strong> — intermediate (improving in practice)",
        langEn: "<strong>English</strong> — professional working level"
      },
      contact: {
        eyebrow: "( 06 ) — Contact",
        title: 'Let\'s <em>talk</em>',
        lead:
          "Feel free to email or call if you're looking for a senior full-stack developer, want to collaborate on a project or just talk tech.",
        email: "Email",
        phone: "Phone",
        location: "Location",
        copy: "Copy email address",
        copied: "Email copied",
        quote: "\"I like turning complex needs into software people actually want to use.\"",
        send: "Send email",
        pdf: "Download PDF CV"
      },
      footer: "Built with HTML, CSS and a little JavaScript.",
      toTop: "Back to top"
    },
    sv: {
      meta: {
        title: "Lotfar Kaes · Senior fullstack-utvecklare",
        description:
          "CV för Lotfar Kaes — senior mjukvaruutvecklare med 8+ års erfarenhet av React, Next.js, Node.js och skalbara webbplattformar. Bas i Malmö."
      },
      skip: "Hoppa till innehåll",
      nav: { label: "Huvudmeny", about: "Om mig", skills: "Kompetens", experience: "Erfarenhet", projects: "Projekt", contact: "Kontakt", education: "Utbildning" },
      lang: { group: "Välj språk", en: "Engelska", sv: "Svenska" },
      theme: { label: "Byt mörkt/ljust läge", title: "Byt tema" },
      menu: { open: "Öppna meny", close: "Stäng meny", cta: "Kontakta mig" },
      hero: {
        badge: "Senior fullstack · 8+ års erfarenhet",
        greeting: 'Hej, jag är <span class="swash">Lotfar Kaes</span><span class="dot">.</span>',
        summary:
          "Jag förenar stabil backend med snabba gränssnitt i React, Next.js och TypeScript. Under åtta år har jag levererat CRM-, e-handels- och affärssystem — och bygger i dag egna produkter med AI och molnteknik.",
        ctaContact: "Kontakta mig",
        ctaPdf: "Ladda ner CV (PDF)",
        role: "Senior mjukvaruutvecklare · Fullstack",
        stat1: "års erfarenhet",
        stat2: "React & Node",
        stat3: "egna produkter",
        floatCloud: "AI & moln",
        typed: [
          "bygger skalbara webbplattformar.",
          "levererar fullstack med React och Node.",
          "gör komplexa behov enkla i kod."
        ],
        altLinkedIn: "LinkedIn-profil",
        altEmail: "Skicka e-post",
        altPhone: "Ring mig",
        altPhoto: "Porträtt av Lotfar Kaes"
      },
      about: {
        eyebrow: "( 01 ) — Om mig",
        title: "Vem jag är och <em>hur jag jobbar</em>",
        p1: "Som fullstackutvecklare har jag byggt skalbara webbplattformar och affärskritiska system i över åtta år. Jag kombinerar backend i PHP, C#/.NET och Node.js med moderna gränssnitt i React, Next.js, Vue.js, TypeScript och Tailwind.",
        p2: "På Vessinge IT ledde jag utvecklingen av CRM-, e-handels-, personaladministrations- och fastighetssystem. Jag designade API:er och mikrotjänster, pratade med kunder om krav och omsatte dem till lösningar som är enkla att använda.",
        p3: "Sedan starten av 2026 driver jag egna SaaS-produkter från idé till produktion — med LLM-integration, molndrift och ett stack jag kan på riktigt: Next.js, Prisma, PostgreSQL och Git.",
        factsLabel: "Snabbinfo",
        factsTitle: "Snabbinfo",
        factName: "Namn",
        factLive: "Bor",
        factLang: "Språk",
        factFocus: "Fokus",
        factWork: "Arbetssätt",
        factLangVal: "Svenska · Engelska",
        chip1: "Kundorienterad",
        chip2: "Kodgranskning & TDD",
        chip3: "API-design",
        chip4: "Teamspelare"
      },
      skills: {
        eyebrow: "( 02 ) — Teknik",
        title: "Verktyg jag använder <em>dagligen</em>",
        core: "Kärnkompetens",
        barHint: "Procenten speglar erfarenhet i praktiken — inte ett provresultat.",
        bar2: "Node.js, API & mikrotjänster",
        bar4: "Vue.js & responsiv frontend",
        stack: "Stack & verktyg",
        aiTitle: "AI & moln",
        aiText:
          "Jag integrerar LLM-API:er och molntjänster i produkter — från promptdesign till deploy på molnservrar — så att användarna får smarta, automatiserade flöden."
      },
      experience: {
        eyebrow: "( 03 ) — Erfarenhet",
        title: "Var jag har <em>utvecklat</em>",
        e1when: "jan 2026 — nu",
        e1role: 'Självständig mjukvaruutvecklare <span class="at">· Egenföretagare</span>',
        e1desc:
          "Jag designar, bygger och driftsätter egna SaaS-produkter — hela kedjan från idé till produktion. Stack: Next.js, React, Node.js, Tailwind, Prisma, PostgreSQL, TypeScript och Git. LLM- och molntjänster ingår där de gör produkten bättre.",
        e2when: "dec 2017 — nov 2025",
        e2role: 'Mjukvaruutvecklare <span class="at">· Vessinge IT, Malmö</span>',
        e2desc:
          "Jag ledde fullstackutvecklingen av företagssystem: CRM, e-handel, personaladministration och fastighetsplattformar. Jag byggde backend i Laravel och C#, frontend i Vue och React, och effektiviserade release med Docker och Linux. Kodgranskning, refaktorering och TDD var en naturlig del av vardagen.",
        e3when: "nov 2016 — jun 2017",
        e3role: 'Systemutvecklare <span class="at">· Barkfors Fleet AB, Malmö</span>',
        e3desc:
          "Jag vidareutvecklade ett transportledningssystem för att göra vardagen enklare för transportföretag. C#, SQL, MVC/MVVM och responsiva gränssnitt med HTML, CSS, JavaScript och jQuery — inklusive Telerik Kendo och DevExpress."
      },
      projects: {
        eyebrow: "( 04 ) — Projekt",
        title: "Produkter jag <em>bygger</em>",
        p1desc:
          "Egen SaaS-produkt under aktiv utveckling. Modern webbstack med fokus på användarvänlighet och skalbar arkitektur i molnet.",
        p1link: "Besök sajten",
        p2desc:
          "E-handels-/produktplattform jag utvecklar och driver — från koncept till drift, med samma fullstack-approach som mina andra SaaS-initiativ.",
        p3title: "Företagsplattformar · Vessinge IT",
        p3desc:
          "Skräddarsydda CRM-, personal- och fastighetssystem för kunder. API- och mikrotjänstarkitektur som klarar växande datamängder och flera parallella användarflöden."
      },
      education: {
        eyebrow: "( 05 ) — Utbildning",
        title: "Formell <em>bakgrund</em>",
        degree: "Kandidatexamen, mjukvaruutveckling",
        school: "Högskolan Kristianstad",
        note: "Grund i programmering, systemdesign och webbutveckling — den bas jag byggt vidare på i varje anställning sedan dess.",
        langTitle: "Språk",
        langOrg: "Kommunikation i vardagen och på jobbet",
        langSv: "<strong>Svenska</strong> — medelgod nivå (växer i praktiken)",
        langEn: "<strong>Engelska</strong> — professionell arbetsnivå"
      },
      contact: {
        eyebrow: "( 06 ) — Kontakt",
        title: "Hör av <em>dig</em>",
        lead:
          "Du är välkommen att maila eller ringa om du söker en senior fullstackutvecklare, vill samarbeta kring ett projekt eller bara vill prata teknik.",
        email: "E-post",
        phone: "Telefon",
        location: "Plats",
        copy: "Kopiera e-postadress",
        copied: "E-post kopierad",
        quote: "“Jag gillar att göra komplexa behov enkla i mjukvara som folk faktiskt vill använda.”",
        send: "Skicka e-post",
        pdf: "Ladda ner PDF-CV"
      },
      footer: "Byggd med HTML, CSS och lite JavaScript.",
      toTop: "Tillbaka till toppen"
    }
  };

  /**
   * Walks a dot path ("hero.badge") on the language pack object.
   */
  function getNested(translationObject, dotPath) {
    return dotPath.split(".").reduce(function (current, keyName) {
      return current && current[keyName] !== undefined ? current[keyName] : null;
    }, translationObject);
  }

  /**
   * Applies one language pack to every [data-i18n*] node and updates UI chrome.
   */
  function applyLang(lang, onTypedRoles) {
    var pack = COPY[lang] || COPY.en;
    document.documentElement.lang = lang;

    var titleEl = document.querySelector("title");
    var descEl = document.querySelector('meta[name="description"]');
    if (titleEl) titleEl.textContent = pack.meta.title;
    if (descEl) descEl.setAttribute("content", pack.meta.description);

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var key = el.getAttribute("data-i18n");
      var text = getNested(pack, key);
      if (text != null) el.textContent = text;
    });

    document.querySelectorAll("[data-i18n-html]").forEach(function (el) {
      var key = el.getAttribute("data-i18n-html");
      var html = getNested(pack, key);
      if (html != null) el.innerHTML = html;
    });

    document.querySelectorAll("[data-i18n-aria]").forEach(function (el) {
      var key = el.getAttribute("data-i18n-aria");
      var text = getNested(pack, key);
      if (text != null) el.setAttribute("aria-label", text);
    });

    document.querySelectorAll("[data-i18n-alt]").forEach(function (el) {
      var key = el.getAttribute("data-i18n-alt");
      var text = getNested(pack, key);
      if (text != null) el.setAttribute("alt", text);
    });

    var themeBtn = document.getElementById("themeToggle");
    if (themeBtn && pack.theme) {
      themeBtn.setAttribute("title", pack.theme.title);
    }

    if (typeof onTypedRoles === "function") {
      onTypedRoles(pack.hero.typed);
    }

    document.querySelectorAll(".lang-toggle__btn").forEach(function (btn) {
      var active = btn.getAttribute("data-lang") === lang;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", active ? "true" : "false");
    });

    try {
      localStorage.setItem("lang", lang);
    } catch (e) {}
  }

  global.CVI18n = {
    COPY: COPY,
    applyLang: applyLang,
    defaultLang: "en"
  };
})(window);