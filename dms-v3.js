/* =========================================================================
   DMS Solutions v3.0 — Zero-Dependency Interactive Engine (AR/FR + Dark)
   ========================================================================= */
(function () {
  "use strict";

  const CFG = window.DMS_CONFIG || {};
  const WA_NUM = CFG.whatsappNumber || "213772566016";
  const PHONE = CFG.phoneDisplay || "0772566016";
  const EMAIL = CFG.email || "mdergham64@gmail.com";

  // Bilingual dictionary (Home + BF Print shared keys)
  const I18N = {
    ar: {
      brand_tag: "Click Cash • Resto • StockPro • BF Print",
      nav_cash: "Click Cash",
      nav_resto: "Resto Click",
      nav_stock: "StockPro",
      nav_print: "BF Print PRO",
      nav_dl: "التحميل",
      nav_faq: "الأسئلة",
      nav_contact: "التواصل",
      nav_cta: "تحميل مجاني",
      hero_eyebrow: "صناعة جزائرية 100% • 4 أنظمة احترافية • دعم عبر 58 ولاية",
      hero_h1_1: "أنظمة",
      hero_h1_2: "إدارة متكاملة",
      hero_h1_3: "لمحلك، مطعمك، بوتيكك ومطبعتك",
      hero_lead: "برمجيات مكتبية فائقة السرعة تعمل 100% أوفلاين بدون اشتراكات شهرية، بتشفير SQLCipher AES-256 وتوافق كامل مع السوق والضرائب الجزائرية (TVA • الطابع • G50 • Yalidine).",
      hero_btn_dl: "حمّل التطبيقات الآن",
      hero_btn_wa: "استشارة عبر واتساب",
      badge_new: "جديد v5.6.1",
      badge_flag: "الأكثر مبيعاً",
      badge_resto: "المطاعم",
      badge_stock: "البوتيكات",
      price_sur_devis: "عرض مؤسسي",
      c1_desc: "للمحلات التجارية، السوبرماركت، وتجار الجملة والتجزئة مع دعم الباركود والفوترة الرسمية.",
      c2_desc: "للمطاعم والمقاهي والفاست فود: شاشة مطبخ KDS، طاولات، منيو QR وتوصيل.",
      c3_desc: "لمحلات الملابس والأحذية والبوتيكات: مصفوفة المقاسات والألوان وتصدير 58 ولاية.",
      c4_desc: "نظام ERP دوائي وأوفست: GMP، شهادة CoC، تتبّع التشغيلات، أرشيف SHA\u2011256",
      btn_explore: "استكشف النظام",
      btn_download: "تحميل",
      m1: "ولاية جزائرية — دعم وتثبيت",
      m2: "أوفلاين بدون انقطاع إنترنت",
      m3: "اشتراك شهري — ملكية كاملة",
      m4: "تشفير قواعد البيانات المحلية",
      show_kicker: "معاينة تفاعلية حقيقية",
      show_title: "لقطات فعلية من داخل الأنظمة الأربعة",
      show_sub: "اضغط على أي نظام لمشاهدة واجهته الحقيقية بالعربية والفرنسية والتكبير الكامل.",
      adv_kicker: "مستشار الاختيار الذكي",
      adv_title: "أي نظام DMS يناسب نشاطك؟",
      adv_sub: "اختر قطاع عملك وسنرشّح لك الحل الأنسب مباشرةً.",
      why_kicker: "هندسة بدون تنازلات",
      why_title: "لماذا تختار أكثر من مئة مؤسسة أنظمة DMS؟",
      why_sub: "بُنيت كل شاشة لسرعة العمل اليومي في السوق الجزائري الحقيقي.",
      calc_kicker: "تجربة حية — BF Print PRO v5.6.1",
      calc_title: "حاسبة تسعير النشرات الدوائية والأوفست",
      calc_sub: "جرّب معادلة الضبط الثابت (Calage Heidelberg) ونسبة التشغيل لحساب السعر والربح الحقيقي قبل إصدار الـ Devis.",
      dl_kicker: "مركز التحميل الرسمي",
      dl_title: "حمّل أحدث الإصدارات الرسمية (Windows 10/11)",
      dl_sub: "جميع الملفات مستضافة مباشرة على GitHub Releases مع بصمة SHA-256 للتحقق الأمني.",
      faq_kicker: "الأسئلة الشائعة",
      faq_title: "كل ما تحتاج معرفته قبل التثبيت",
      cta_title: "جاهز لنقل مؤسستك إلى العمل الاحترافي؟",
      cta_sub: "فريق DMS يرافقك في التثبيت والتدريب عبر الـ 58 ولاية — هاتفياً، عن بُعد، أو حضورياً.",
      footer_desc: "شركة جزائرية متخصصة في تطوير أنظمة نقاط البيع والـ ERP المكتبية السريعة والمشفّرة التي تعمل 100% أوفلاين.",
      // BF Print Page
      bf_eyebrow: "ERP دوائي وأوفست متكامل • الإصدار v5.6.1 • ثنائي اللغة AR/FR",
      bf_h1: "إدارة مطبعتك الدوائية بدقة",
      bf_h1_g: "GMP وربحية حقيقية 100%",
      bf_lead: "من تسعير النشرة وإدارة باليطات الورق والأحبار (FEFO) إلى عدّاد الماكينة، القص، شهادة المطابقة CoC، التتبّع العكسي للتشغيلات، الأرشيف المشفّر SHA-256، والفوترة الجزائرية G50.",
      bf_dl_btn: "تحميل",
      bf_gal_kicker: "جولة كاملة داخل v5.6.1",
      bf_gal_title: "12 شاشة حقيقية من الورشة إلى المالية والرواتب",
      bf_gal_sub: "انقر على أي صورة لتكبيرها بدقة كاملة — كل واجهة متوفرة بالعربية والفرنسية والوضع الليلي.",
      bf_feat_kicker: "قوة معيارية حقيقية",
      bf_feat_title: "مصمم خصيصاً لمتطلبات مطابع الأدوية والأوفست",
      bf_verify: "91/91 اختبار xUnit + SQLCipher • 29/29 اختبارات واجهة • تدقيق HTTP هجومي ناجح"
    },
    fr: {
      brand_tag: "Click Cash • Resto • StockPro • BF Print",
      nav_cash: "Click Cash",
      nav_resto: "Resto Click",
      nav_stock: "StockPro",
      nav_print: "BF Print PRO",
      nav_dl: "Télécharger",
      nav_faq: "FAQ",
      nav_contact: "Contact",
      nav_cta: "Télécharger",
      hero_eyebrow: "Développé en Algérie • 4 logiciels pros • Support 58 wilayas",
      hero_h1_1: "Logiciels",
      hero_h1_2: "tout-en-un",
      hero_h1_3: "pour magasin, resto, boutique & imprimerie",
      hero_lead: "Des applications desktop ultra-rapides, 100% hors-ligne, sans abonnement mensuel, chiffrées SQLCipher AES-256 et conformes à la fiscalité algérienne (TVA • Timbre • G50 • Yalidine).",
      hero_btn_dl: "Télécharger maintenant",
      hero_btn_wa: "Conseil WhatsApp",
      badge_new: "NOUVEAU v5.6.1",
      badge_flag: "Best-seller",
      badge_resto: "Restauration",
      badge_stock: "Boutiques",
      price_sur_devis: "Sur devis",
      c1_desc: "Pour supérettes, commerces et grossistes avec scan code-barres et facturation officielle.",
      c2_desc: "Pour restaurants, cafés & fast-food : KDS cuisine, tables, menu QR et livraison.",
      c3_desc: "Pour prêt-à-porter & chaussures : matrice tailles/couleurs et export 58 wilayas.",
      c4_desc: "ERP offset & notices pharma : GMP, CoC, rappel de lot et archive SHA\u2011256",
      btn_explore: "Découvrir",
      btn_download: "Installer",
      m1: "Wilayas couvertes en Algérie",
      m2: "Hors-ligne, zéro coupure net",
      m3: "Abonnement mensuel — à vie",
      m4: "Chiffrement SQLCipher local",
      show_kicker: "Aperçu interactif réel",
      show_title: "Captures authentiques de nos 4 logiciels",
      show_sub: "Cliquez sur un logiciel pour explorer son interface réelle AR/FR en plein écran.",
      adv_kicker: "Assistant de choix",
      adv_title: "Quel logiciel DMS convient à votre activité ?",
      adv_sub: "Sélectionnez votre secteur pour une recommandation immédiate.",
      why_kicker: "Ingénierie sans compromis",
      why_title: "Pourquoi choisir la suite DMS ?",
      why_sub: "Chaque écran est pensé pour la rapidité réelle du marché algérien.",
      calc_kicker: "Démo live — BF Print PRO v5.6.1",
      calc_title: "Calculateur de coût notices pharma & offset",
      calc_sub: "Testez la formule Calage Heidelberg + gâche roulage pour estimer le coût unitaire et la marge avant devis.",
      dl_kicker: "Centre de téléchargement",
      dl_title: "Téléchargez les versions officielles (Windows 10/11)",
      dl_sub: "Tous les installateurs sont hébergés sur GitHub Releases avec empreinte SHA-256 vérifiable.",
      faq_kicker: "Questions fréquentes",
      faq_title: "Tout savoir avant l’installation",
      cta_title: "Prêt à professionnaliser votre gestion ?",
      cta_sub: "L’équipe DMS vous accompagne dans les 58 wilayas — installation, migration et formation.",
      footer_desc: "Éditeur algérien de logiciels de caisse (POS) et ERP desktop ultra-rapides, chiffrés et 100% hors-ligne.",
      bf_eyebrow: "ERP Offset & Notices Pharma • Version v5.6.1 • Bilingue AR/FR",
      bf_h1: "Pilotez votre imprimerie pharma avec",
      bf_h1_g: "rigueur GMP & marge réelle",
      bf_lead: "Du devis intelligent et stocks papier/encres (FEFO) au compteur presse, massicot, CoC bilingue, rappel de lot inversé, archive SHA-256 et G50 algérien.",
      bf_dl_btn: "Télécharger",
      bf_gal_kicker: "Visite complète v5.6.1",
      bf_gal_title: "12 écrans réels de l’atelier à la finance et la paie",
      bf_gal_sub: "Cliquez sur n’importe quelle capture pour zoomer — AR/FR et mode sombre intégrés.",
      bf_feat_kicker: "Conformité & précision",
      bf_feat_title: "Conçu pour les exigences pharmaceutiques & offset",
      bf_verify: "91/91 tests xUnit + SQLCipher • 29/29 tests UI • Audit HTTP hostile réussi"
    }
  };

  // Interactive 4-app showcase data
  const STAGE_DATA = {
    bfprint: {
      color: "#0e3d31",
      winTitle: "BF Print PRO v5.6.1 — SARL BF IMPRIMERIE",
      imgAr: "assets/bfprint-dashboard-ar.png",
      imgFr: "assets/bfprint-dashboard-fr.png",
      titleAr: "BF Print PRO v5.6.1 — نظام المطابع الدوائية والأوفست",
      titleFr: "BF Print PRO v5.6.1 — ERP Imprimerie Pharma & Offset",
      descAr: "منظومة شاملة تدير الطلبيات، حاسبة التسعير (Calage + هامش الربح)، عدّاد آلات الأوفست، ميزان القص، شهادة المطابقة CoC، التتبّع العكسي للتشغيلات في ثانية، والأرشيف القانوني 10 سنوات ببصمة SHA-256.",
      descFr: "Suite complète gérant les OF, le calculateur de coût (Calage + marge), les compteurs offset, la réconciliation massicot, le CoC bilingue, le rappel de lot en 1 seconde et l’archive SHA-256 verrouillée 10 ans.",
      chipsAr: ["حاسبة Costing → Devis", "التتبّع العكسي (Recall)", "أرشيف SHA-256 (10 سنوات)", "SQLCipher + DPAPI", "تصدير حزمة G50"],
      chipsFr: ["Costing → Devis", "Rappel de lot 1s", "Archive SHA-256 (10 ans)", "SQLCipher + DPAPI", "Pack G50 ZIP"],
      pageUrl: "bfprint.html",
      dlUrl: (CFG.downloads && CFG.downloads.bfPrintSetup && CFG.downloads.bfPrintSetup.url) || "#"
    },
    clickcash: {
      color: "#059669",
      winTitle: "Click Cash v2.6.0 PRO — Atelier Edition",
      imgAr: "assets/pos-ar.jpg",
      imgFr: "assets/pos-fr.jpg",
      titleAr: "Click Cash v2.6.0 PRO — نقاط البيع والمحلات والجملة",
      titleFr: "Click Cash v2.6.0 PRO — Caisse Commerce & Grossistes",
      descAr: "نقطة بيع سريعة جداً بالباركود مع 4 ثيمات راقية، فواتير رسمية A4 و80mm اقتصادية للحبر، تسيير ديون الزبائن والموردين، وجرد مخزون فوري مع دعم تعدد أجهزة الكاشير عبر الشبكة المحلية.",
      descFr: "Encaissement ultra-rapide par code-barres avec 4 thèmes calmes, factures A4 & tickets 80mm éco-encre, gestion créances clients/fournisseurs, inventaire instantané et multi-postes LAN.",
      chipsAr: ["باركود سريع", "فواتير A4 / 80mm", "ديون الزبائن", "متعدد الكاشير LAN", "15 000 DA للأبد"],
      chipsFr: ["Scan ultra-rapide", "A4 / 80mm éco", "Suivi dettes", "Multi-postes LAN", "15 000 DA à vie"],
      pageUrl: "#downloads",
      dlUrl: (CFG.downloads && CFG.downloads.setup && CFG.downloads.setup.url) || "#"
    },
    resto: {
      color: "#d97706",
      winTitle: "Resto Click POS v1.0.4 — KDS + QR Live",
      imgAr: "assets/resto-pos-dark-ar.jpg",
      imgFr: "assets/resto-pos-dark-fr.jpg",
      titleAr: "Resto Click POS v1.0.4 — المطاعم والمقاهي والفاست فود",
      titleFr: "Resto Click POS v1.0.4 — Restaurants, Cafés & Fast-Food",
      descAr: "ربط لحظي WebSocket عبر 8 شاشات: الكاشير، شاشة المطبخ KDS، النادل، السائق، خريطة الطاولات، ومنيو QR للزبائن مع تنبيهات صوتية وتقارير مبيعات ومخزون المكونات.",
      descFr: "Synchronisation WebSocket temps réel sur 8 écrans : caisse, KDS cuisine, serveur, livreur, plan de salle, menu QR client et alertes sonores avec suivi des stocks.",
      chipsAr: ["شاشة مطبخ KDS", "منيو QR للزبون", "خريطة طاولات", "تطبيق النادل والسائق", "22 000 DA للأبد"],
      chipsFr: ["Écran KDS cuisine", "Menu QR client", "Plan de salle", "App Serveur/Livreur", "22 000 DA à vie"],
      pageUrl: "resto.html",
      dlUrl: (CFG.downloads && CFG.downloads.restoSetup && CFG.downloads.restoSetup.url) || "#"
    },
    stockpro: {
      color: "#b48421",
      winTitle: "StockPro Atelier v5.3.5 — Prêt-à-Porter & E-Com",
      imgAr: "assets/stockpro-pos-dark-ar.jpg",
      imgFr: "assets/stockpro-pos-fr.jpg",
      titleAr: "StockPro Atelier v5.3.5 — البوتيكات والألبسة والأحذية",
      titleFr: "StockPro Atelier v5.3.5 — Boutiques, Mode & Chaussures",
      descAr: "مصفوفة المقاسات والألوان، طباعة ملصقات الباركود، متابعة طلبيات التجارة الإلكترونية وتصدير ملفات شركات التوصيل (Yalidine • ZR Express • Maystro) عبر 58 ولاية مع تسيير الصندوق والمناوبات.",
      descFr: "Matrice tailles/couleurs, étiquettes code-barres, gestion des commandes e-commerce et export direct Yalidine / ZR Express / Maystro sur 58 wilayas avec caisse & shifts.",
      chipsAr: ["مقاسات وألوان", "Yalidine / ZR Express", "طلبيات 58 ولاية", "تسيير المناوبات", "15 000 DA للأبد"],
      chipsFr: ["Tailles & couleurs", "Yalidine / ZR Express", "Commandes 58 wilayas", "Gestion shifts", "15 000 DA à vie"],
      pageUrl: "stockpro.html",
      dlUrl: (CFG.downloads && CFG.downloads.stockProSetup && CFG.downloads.stockProSetup.url) || "#"
    }
  };

  const ADVISOR_DATA = {
    retail: {
      key: "clickcash",
      color: "#059669",
      titleAr: "ننصحك بـ Click Cash v2.6.0 PRO",
      titleFr: "Recommandé : Click Cash v2.6.0 PRO",
      descAr: "أسرع حل للمحلات والسوبرماركت والجملة — سعر 15 000 DA لمرة واحدة، تجربة مجانية 15 يوماً.",
      descFr: "La référence pour commerces, supérettes & grossistes — 15 000 DA à vie, essai 15 jours.",
      href: "#downloads",
      btnAr: "تحميل Click Cash",
      btnFr: "Télécharger Click Cash"
    },
    resto: {
      key: "resto",
      color: "#d97706",
      titleAr: "ننصحك بـ Resto Click POS v1.0.4",
      titleFr: "Recommandé : Resto Click POS v1.0.4",
      descAr: "إدارة كاملة للصالات والمطبخ KDS والطلبات عبر QR — 22 000 DA لمرة واحدة.",
      descFr: "Gestion complète salle, cuisine KDS & commandes QR — 22 000 DA à vie.",
      href: "resto.html",
      btnAr: "استكشف Resto Click",
      btnFr: "Voir Resto Click"
    },
    fashion: {
      key: "stockpro",
      color: "#b48421",
      titleAr: "ننصحك بـ StockPro Atelier v5.3.5",
      titleFr: "Recommandé : StockPro Atelier v5.3.5",
      descAr: "مصفوفة المقاسات والألوان + توصيل 58 ولاية Yalidine/ZR Express — 15 000 DA لمرة واحدة.",
      descFr: "Matrice tailles/couleurs + export 58 wilayas Yalidine/ZR Express — 15 000 DA à vie.",
      href: "stockpro.html",
      btnAr: "استكشف StockPro",
      btnFr: "Voir StockPro"
    },
    print: {
      key: "bfprint",
      color: "#0e3d31",
      titleAr: "ننصحك بـ BF Print PRO v5.6.1",
      titleFr: "Recommandé : BF Print PRO v5.6.1",
      descAr: "ERP احترافي لمطابع الأدوية والأوفست: GMP، CoC، تتبّع التشغيلات، وحاسبة Costing → Devis.",
      descFr: "ERP dédié imprimeries pharma & offset : GMP, CoC, rappel de lot & Costing → Devis.",
      href: "bfprint.html",
      btnAr: "استكشف BF Print PRO",
      btnFr: "Voir BF Print PRO"
    }
  };

  let lang = localStorage.getItem("dms_lang") || "ar";
  let theme = localStorage.getItem("dms_theme") || "light";
  const qs = new URLSearchParams(window.location.search);
  if (qs.get("lang") === "fr" || qs.get("lang") === "ar") lang = qs.get("lang");
  if (qs.get("theme") === "dark" || qs.get("theme") === "light") theme = qs.get("theme");

  function showToast(msg) {
    const t = document.getElementById("dmsToast");
    if (!t) return;
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(showToast._tm);
    showToast._tm = setTimeout(() => t.classList.remove("show"), 2600);
  }

  function applyTheme(next) {
    theme = next === "dark" ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("dms_theme", theme);
    const btn = document.getElementById("themeToggle");
    if (btn) {
      btn.innerHTML = theme === "dark"
        ? '<svg class="ico" viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>'
        : '<svg class="ico" viewBox="0 0 24 24"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>';
    }
  }

  let activeStage = "bfprint";
  if (qs.get("stage") && STAGE_DATA[qs.get("stage")]) {
    activeStage = qs.get("stage");
  }
  function renderStage(key) {
    if (!STAGE_DATA[key]) return;
    activeStage = key;
    const d = STAGE_DATA[key];
    document.querySelectorAll(".stage-tab").forEach((el) => {
      el.classList.toggle("active", el.getAttribute("data-stage") === key);
    });
    const img = document.getElementById("stageImg");
    const winTitle = document.getElementById("stageWinTitle");
    const title = document.getElementById("stageTitle");
    const desc = document.getElementById("stageDesc");
    const chips = document.getElementById("stageChips");
    const explore = document.getElementById("stageExplore");
    const dl = document.getElementById("stageDl");
    if (img) { img.src = lang === "fr" ? d.imgFr : d.imgAr; img.alt = lang === "fr" ? d.titleFr : d.titleAr; }
    if (winTitle) winTitle.textContent = d.winTitle;
    if (title) title.textContent = lang === "fr" ? d.titleFr : d.titleAr;
    if (desc) desc.textContent = lang === "fr" ? d.descFr : d.descAr;
    if (chips) {
      const list = lang === "fr" ? d.chipsFr : d.chipsAr;
      chips.innerHTML = list.map((c) => `<span class="stage-chip">${c}</span>`).join("");
    }
    if (explore) explore.href = d.pageUrl;
    if (dl) dl.href = d.dlUrl;
  }

  let activeAdvisor = "print";
  function renderAdvisor(key) {
    if (!ADVISOR_DATA[key]) return;
    activeAdvisor = key;
    const d = ADVISOR_DATA[key];
    document.querySelectorAll(".advisor-btn").forEach((b) => {
      b.classList.toggle("active", b.getAttribute("data-adv") === key);
    });
    const box = document.getElementById("advisorResult");
    if (!box) return;
    box.style.borderColor = d.color;
    box.innerHTML = `
      <div>
        <strong style="font-size:1.15rem;font-weight:900;color:${d.color};display:block;">${lang === "fr" ? d.titleFr : d.titleAr}</strong>
        <span style="font-size:0.88rem;color:var(--muted);font-weight:600;">${lang === "fr" ? d.descFr : d.descAr}</span>
      </div>
      <a href="${d.href}" class="btn" style="background:${d.color};color:#fff;">${lang === "fr" ? d.btnFr + " →" : d.btnAr + " ←"}</a>
    `;
  }

  function applyLang(next) {
    lang = next === "fr" ? "fr" : "ar";
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "fr" ? "ltr" : "rtl";
    localStorage.setItem("dms_lang", lang);

    const dict = I18N[lang];
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const k = el.getAttribute("data-i18n");
      if (dict[k]) el.textContent = dict[k];
    });
    document.querySelectorAll("[data-ar][data-fr]").forEach((el) => {
      el.textContent = lang === "fr" ? el.getAttribute("data-fr") : el.getAttribute("data-ar");
    });
    document.querySelectorAll("[data-src-ar][data-src-fr]").forEach((img) => {
      img.src = lang === "fr" ? img.getAttribute("data-src-fr") : img.getAttribute("data-src-ar");
    });

    const lBtn = document.getElementById("langToggle");
    if (lBtn) {
      const sp = lBtn.querySelector("span");
      if (sp) sp.textContent = lang === "fr" ? "عربي" : "FR";
    }
    renderStage(activeStage);
    renderAdvisor(activeAdvisor);
    calcQuote();
  }

  // Live Heidelberg/Tharstern Notice Costing Calculator (matches BF Print PRO v5.6.1)
  function fmtDa(n) {
    return Math.round(n).toLocaleString("fr-FR") + " DA";
  }
  function calcQuote() {
    const qtyEl = document.getElementById("cQty");
    if (!qtyEl) return;
    const qty = Math.max(1, Number(qtyEl.value) || 0);
    const poses = Math.max(1, Number((document.getElementById("cPoses") || {}).value) || 28);
    const paperCost = Math.max(0, Number((document.getElementById("cPaper") || {}).value) || 7.2);
    const passes = Math.max(1, Number((document.getElementById("cMode") || {}).value) || 2);
    const setup = Math.max(0, Number((document.getElementById("cSetup") || {}).value) || 200);
    const margin = Math.min(85, Math.max(0, Number((document.getElementById("cMargin") || {}).value) || 30));

    const netSheets = Math.ceil(qty / poses);
    const runWaste = Math.ceil(netSheets * 0.015);
    const planned = netSheets + setup + runWaste;

    const pCost = planned * paperCost;
    const iCost = (planned / 1000) * passes * 450;
    const plCost = (passes === 1 ? 1 : passes === 4 ? 4 : 2) * 1200;
    const lCost = 4000 + (qty / 1000) * 45;
    const totalCost = pCost + iCost + plCost + lCost;
    const unitHt = Math.round(((totalCost / (1 - margin / 100)) / qty) * 10000) / 10000;
    const totalHt = unitHt * qty;
    const ttc = totalHt * 1.19;
    const profit = totalHt - totalCost;

    const set = (id, v) => { const e = document.getElementById(id); if (e) e.textContent = v; };
    set("rUnit", unitHt.toFixed(4) + " DA");
    const sheetsEl = document.getElementById("rSheets");
    if (sheetsEl) sheetsEl.textContent = planned.toLocaleString("fr-FR");
    const sheetsUnitEl = document.getElementById("rSheetsUnit");
    if (sheetsUnitEl) sheetsUnitEl.textContent = lang === "fr" ? "feuilles" : "ورقة";
    set("rPaper", fmtDa(pCost));
    set("rInk", fmtDa(iCost + plCost));
    set("rLabor", fmtDa(lCost));
    set("rCost", fmtDa(totalCost));
    set("rHt", fmtDa(totalHt));
    set("rTtc", fmtDa(ttc));
    set("rProfit", fmtDa(profit));

    const waBtn = document.getElementById("calcWaBtn");
    if (waBtn) {
      const msg = lang === "fr"
        ? `Bonjour DMS, je suis intéressé par BF Print PRO v5.6.1 (Devis test: ${qty.toLocaleString("fr-FR")} notices, ${unitHt.toFixed(4)} DA HT/u, TTC ${fmtDa(ttc)}).`
        : `مرحباً DMS، أرغب في تجربة BF Print PRO v5.6.1 (عرض تجريبي: ${qty.toLocaleString("fr-FR")} نشرة، السعر ${unitHt.toFixed(4)} DA HT).`;
      waBtn.href = `https://wa.me/${WA_NUM}?text=${encodeURIComponent(msg)}`;
    }
  }

  // Hydrate WhatsApp/Phone/Email & SHA-256 links from window.DMS_CONFIG
  function hydrateConfig() {
    document.querySelectorAll("[data-wa-link]").forEach((a) => {
      const custom = a.getAttribute("data-wa-text") || "";
      a.href = `https://wa.me/${WA_NUM}${custom ? "?text=" + encodeURIComponent(custom) : ""}`;
    });
    document.querySelectorAll("[data-phone-display]").forEach((el) => { el.textContent = PHONE; });
    document.querySelectorAll("[data-tel-link]").forEach((a) => { a.href = `tel:${PHONE}`; });
    document.querySelectorAll("[data-email-link]").forEach((a) => { a.href = `mailto:${EMAIL}`; a.textContent = EMAIL; });
    if (CFG.facebookUrl) document.querySelectorAll("[data-fb-link]").forEach((a) => { a.href = CFG.facebookUrl; });
    if (CFG.instagramUrl) document.querySelectorAll("[data-ig-link]").forEach((a) => { a.href = CFG.instagramUrl; });
    if (CFG.telegramUrl) document.querySelectorAll("[data-tg-link]").forEach((a) => { a.href = CFG.telegramUrl; });

    document.querySelectorAll("[data-copy-sha]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const val = btn.getAttribute("data-copy-sha") || "";
        navigator.clipboard?.writeText(val).then(
          () => showToast(lang === "fr" ? "SHA-256 copié !" : "تم نسخ بصمة SHA-256!"),
          () => showToast(val)
        );
      });
    });
  }

  // Scroll Progress, Sticky Navbar, Scroll-Spy & Back-to-Top
  function bindScroll() {
    const bar = document.getElementById("scrollProgress");
    const nav = document.getElementById("navbar");
    const topBtn = document.getElementById("backToTop");
    const spyLinks = Array.from(document.querySelectorAll('#navLinks a[href^="#"]'));
    const sections = spyLinks
      .map((a) => ({ a, el: document.querySelector(a.getAttribute("href")) }))
      .filter((x) => x.el);

    const onScroll = () => {
      const st = window.scrollY;
      const dh = document.documentElement.scrollHeight - window.innerHeight;
      if (bar && dh > 0) bar.style.width = `${Math.min(100, (st / dh) * 100)}%`;
      if (nav) nav.classList.toggle("scrolled", st > 24);
      if (topBtn) topBtn.classList.toggle("show", st > 480);

      let activeId = "";
      for (const s of sections) {
        const rect = s.el.getBoundingClientRect();
        if (rect.top <= 180 && rect.bottom >= 140) activeId = s.el.id;
      }
      spyLinks.forEach((a) => a.classList.toggle("spy-active", activeId && a.getAttribute("href") === `#${activeId}`));
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    topBtn?.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
    onScroll();
  }

  // Reveal Observer + Count-up (safe for hash jumps & instant first paint)
  function revealElement(el) {
    if (el.classList.contains("in")) return;
    el.classList.add("in");
    el.querySelectorAll("[data-count]").forEach((c) => {
      if (c.dataset.counted) return;
      c.dataset.counted = "1";
      const target = Number(c.getAttribute("data-count")) || 0;
      let cur = 0;
      const step = Math.max(1, Math.ceil(target / 28));
      const tm = setInterval(() => {
        cur += step;
        if (cur >= target) { c.textContent = String(target); clearInterval(tm); }
        else c.textContent = String(cur);
      }, 26);
    });
  }

  function sweepReveals() {
    const vh = window.innerHeight || 900;
    document.querySelectorAll(".reveal:not(.in)").forEach((el) => {
      const r = el.getBoundingClientRect();
      if (r.top < vh + 140) revealElement(el);
    });
  }

  function bindReveals() {
    const reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || typeof IntersectionObserver === "undefined") {
      document.querySelectorAll(".reveal").forEach(revealElement);
      return;
    }
    const obs = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        revealElement(en.target);
        obs.unobserve(en.target);
      });
    }, { threshold: 0.05, rootMargin: "120px 0px" });
    document.querySelectorAll(".reveal").forEach((el) => obs.observe(el));
    sweepReveals();
    window.addEventListener("scroll", sweepReveals, { passive: true });
    window.addEventListener("hashchange", () => setTimeout(sweepReveals, 80));
    setTimeout(sweepReveals, 350);
    setTimeout(sweepReveals, 900);
  }

  // Lightbox
  function bindLightbox() {
    const lb = document.getElementById("lightbox");
    const lbImg = document.getElementById("lightboxImg");
    if (!lb || !lbImg) return;
    document.querySelectorAll("[data-zoom]").forEach((el) => {
      el.addEventListener("click", () => {
        const src = el.tagName === "IMG" ? el.src : el.querySelector("img")?.src;
        if (!src) return;
        lbImg.src = src;
        lb.classList.add("open");
      });
    });
    lb.addEventListener("click", (e) => { if (e.target === lb || e.target.id === "lightboxClose") lb.classList.remove("open"); });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") lb.classList.remove("open"); });
  }

  document.addEventListener("DOMContentLoaded", () => {
    hydrateConfig();
    applyTheme(theme);
    applyLang(lang);
    bindScroll();
    bindReveals();
    bindLightbox();

    document.getElementById("themeToggle")?.addEventListener("click", () => applyTheme(theme === "dark" ? "light" : "dark"));
    document.getElementById("langToggle")?.addEventListener("click", () => applyLang(lang === "ar" ? "fr" : "ar"));
    document.getElementById("menuBtn")?.addEventListener("click", () => document.getElementById("navLinks")?.classList.toggle("open"));
    document.querySelectorAll("#navLinks a").forEach((a) => a.addEventListener("click", () => document.getElementById("navLinks")?.classList.remove("open")));

    document.querySelectorAll(".stage-tab").forEach((t) => t.addEventListener("click", () => renderStage(t.getAttribute("data-stage"))));
    document.querySelectorAll(".advisor-btn").forEach((b) => b.addEventListener("click", () => renderAdvisor(b.getAttribute("data-adv"))));
    document.querySelectorAll(".faq-q").forEach((q) => q.addEventListener("click", () => q.closest(".faq-item")?.classList.toggle("open")));
    ["cQty", "cPoses", "cPaper", "cMode", "cSetup", "cMargin"].forEach((id) => {
      document.getElementById(id)?.addEventListener("input", calcQuote);
      document.getElementById(id)?.addEventListener("change", calcQuote);
    });
  });
})();
