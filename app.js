/* =========================================================================
   DMS Solutions — Multi-Product Interactive Controller
   Click Cash v2.0 PRO (index.html) & Resto Click POS v1.0 (resto.html)
   100% Static • Zero Dependencies • Full AR (RTL) ⇄ FR (LTR) & Dark Mode
   ========================================================================= */
(function () {
  "use strict";

  const CFG = window.DMS_CONFIG || {
    brandName: "DMS",
    productName: "Click Cash",
    version: "v2.6.0",
    whatsappNumber: "213772566016",
    phoneDisplay: "0772566016",
    email: "mdergham64@gmail.com",
    cityAr: "الجزائر — خدمة وتوصيل وتثبيت عبر 58 ولاية",
    cityFr: "Algérie — Déploiement & support sur les 58 wilayas",
    facebookUrl: "#",
    instagramUrl: "#",
    telegramUrl: "#",
    downloads: {
      setup: {
        fileName: "ClickCash-Setup-v2.6.0.exe",
        sizeMb: "50.5 MB",
        url: "https://github.com/mohamed07salh-lang/dms-clickcash/releases/download/v2.6.0/ClickCash-Setup-v2.6.0.exe",
        sha256: "5F255FB4D8BE81B1875D8E53CA279CDFCE20721F1B81B14F7F49D61C5F273D0B",
        zipUrl: "https://github.com/mohamed07salh-lang/dms-clickcash/releases/download/v2.6.0/ClickCash-Setup-v2.6.0.zip",
        zipSizeMb: "50.0 MB"
      },
      portable: {
        fileName: "ClickCash-v2.6.0-Portable.zip",
        sizeMb: "70.6 MB",
        url: "https://github.com/mohamed07salh-lang/dms-clickcash/releases/download/v2.6.0/ClickCash-v2.6.0-Portable.zip",
        sha256: "F8F7193DE0B2AC41DDC2AE6AA1B70F7BF2AD8B3EC8F20DBD8BF9013D5557BBBB"
      },
      restoSetup: {
        fileName: "Resto-Click-POS-Setup-1.0.4.exe",
        sizeMb: "88.61 MB",
        url: "https://github.com/mohamed07salh-lang/dms-clickcash/releases/download/resto-v1.0.4/Resto-Click-POS-Setup-1.0.4.exe",
        sha256: "7C434D1372968CBE045AA6EF94B920A74F626E7E8E6A961E9C6E77C2DD8DFFD2",
        zipUrl: "https://github.com/mohamed07salh-lang/dms-clickcash/releases/download/resto-v1.0.4/Resto-Click-POS-Setup-1.0.4.zip",
        zipSizeMb: "88.61 MB"
      }
    },
    pricing: {
      starter: "15 000 DA",
      pro: "15 000 DA",
      extraCashier: "3 000 DA",
      enterprise: "25 000 DA",
      vipAddon: "10 000 DA"
    },
    restoClick: {
      pricing: {
        annual: "15 000 DA",
        monthly: "1 800 DA",
        pro: "22 000 DA",
        proOriginal: "25 000 DA",
        installment: "12 000 DA × 2",
        enterprise: "42 000 DA",
        extraBranch: "8 000 DA"
      }
    }
  };

  /* ==================== CRISP INLINE SVG HELPERS ==================== */
  const SVG_MOON = '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>';
  const SVG_SUN = '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>';
  const SVG_GLOBE = '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>';
  const SVG_MENU = '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 6h16M4 12h16M4 18h16"/></svg>';
  const SVG_CLOSE = '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12"/></svg>';

  /* ==================== 58 ALGERIAN WILAYAS ==================== */
  const WILAYAS = [
    ["01", "أدرار", "Adrar"], ["02", "الشلف", "Chlef"], ["03", "الأغواط", "Laghouat"],
    ["04", "أم البواقي", "Oum El Bouaghi"], ["05", "باتنة", "Batna"], ["06", "بجاية", "Béjaïa"],
    ["07", "بسكرة", "Biskra"], ["08", "بشار", "Béchar"], ["09", "البليدة", "Blida"],
    ["10", "البويرة", "Bouira"], ["11", "تمنراست", "Tamanrasset"], ["12", "تبسة", "Tébessa"],
    ["13", "تلمسان", "Tlemcen"], ["14", "تيارت", "Tiaret"], ["15", "تيزي وزو", "Tizi Ouzou"],
    ["16", "الجزائر", "Alger"], ["17", "الجلفة", "Djelfa"], ["18", "جيجل", "Jijel"],
    ["19", "سطيف", "Sétif"], ["20", "سعيدة", "Saïda"], ["21", "سكيكدة", "Skikda"],
    ["22", "سيدي بلعباس", "Sidi Bel Abbès"], ["23", "عنابة", "Annaba"], ["24", "قالمة", "Guelma"],
    ["25", "قسنطينة", "Constantine"], ["26", "المدية", "Médéa"], ["27", "مستغانم", "Mostaganem"],
    ["28", "المسيلة", "M'Sila"], ["29", "معسكر", "Mascara"], ["30", "ورقلة", "Ouargla"],
    ["31", "وهران", "Oran"], ["32", "البيض", "El Bayadh"], ["33", "إليزي", "Illizi"],
    ["34", "برج بوعريريج", "Bordj Bou Arréridj"], ["35", "بومرداس", "Boumerdès"], ["36", "الطارف", "El Tarf"],
    ["37", "تندوف", "Tindouf"], ["38", "تيسمسيلت", "Tissemsilt"], ["39", "الوادي", "El Oued"],
    ["40", "خنشلة", "Khenchela"], ["41", "سوق أهراس", "Souk Ahras"], ["42", "تيبازة", "Tipaza"],
    ["43", "ميلة", "Mila"], ["44", "عين الدفلى", "Aïn Defla"], ["45", "النعامة", "Naâma"],
    ["46", "عين تموشنت", "Aïn Témouchent"], ["47", "غرداية", "Ghardaïa"], ["48", "غليزان", "Relizane"],
    ["49", "تيميمون", "Timimoun"], ["50", "برج باجي مختار", "Bordj Badji Mokhtar"], ["51", "أولاد جلال", "Ouled Djellal"],
    ["52", "بني عباس", "Béni Abbès"], ["53", "عين صالح", "In Salah"], ["54", "عين قزام", "In Guezzam"],
    ["55", "تقرت", "Touggourt"], ["56", "جانت", "Djanet"], ["57", "المغير", "El M'Ghair"],
    ["58", "المنيعة", "El Meniaa"]
  ];

  /* ==================== CLICK CASH 5-SCREEN STAGE ==================== */
  const STAGE_SCREENS = {
    portal: {
      imgAr: "assets/screen-startup-portal.png",
      imgFr: "assets/screen-startup-portal.png",
      contain: false,
      chromeAr: "Click Cash v2.0 PRO — بوابة الدخول الآمنة للوردية",
      chromeFr: "Click Cash v2.0 PRO — Portail Sécurisé de Session",
      titleAr: "بوابة الدخول الآمنة للموظفين (Employee-Safe Portal)",
      titleFr: "Portail de Démarrage Sécurisé par PIN (Employee-Safe)",
      descAr: "يفتح التطبيق مباشرة على اختيار الموظف ورمز PIN — بدون كشف أرباح المحل أو رصيد الخزينة أمام البائعين.",
      descFr: "Ouverture directe sur la sélection employé + code PIN — aucun chiffre sensible ou bénéfice exposé aux caissiers."
    },
    pos: {
      imgAr: "assets/pos-ar.jpg",
      imgFr: "assets/pos-fr.jpg",
      contain: true,
      chromeAr: "Click Cash v2.0 PRO — نقطة البيع السريعة (POS)",
      chromeFr: "Click Cash v2.0 PRO — Point de Vente Rapide (POS)",
      titleAr: "كاشير فائق السرعة مع 4 سلات متوازية وباركود الهاتف",
      titleFr: "Caisse ultra-rapide avec 4 paniers simultanés et scanner mobile",
      descAr: "دعم كامل لقارئات الباركود، الدفع الجزئي والآجل، حساب الباقي التلقائي واختصارات F1 / F3 / F4.",
      descFr: "Prise en charge complète des douchettes, paiements partiels/crédit, rendu monnaie automatique et raccourcis F1/F3/F4."
    },
    stats: {
      imgAr: "assets/stats-bilan.jpg",
      imgFr: "assets/stats-bilan.jpg",
      contain: true,
      chromeAr: "Click Cash v2.0 PRO — الحصيلة المالية والأرباح (للمدير فقط)",
      chromeFr: "Click Cash v2.0 PRO — Bilan Financier & Bénéfices (Admin)",
      titleAr: "حصيلة مالية دقيقة وأرباح صافية محمية لحساب المدير فقط",
      titleFr: "Bilan financier précis et bénéfice net réservés à l'administrateur",
      descAr: "صافي الربح الحقيقي بعد خصم المصاريف والخصومات، ساعات الذروة، الديون وتصريح G50 / État 104.",
      descFr: "Bénéfice net réel après charges et remises, heures de pointe, créances/dettes et états fiscaux G50 / État 104."
    },
    clients: {
      imgAr: "assets/clients.jpg",
      imgFr: "assets/clients.jpg",
      contain: true,
      chromeAr: "Click Cash v2.0 PRO — تسيير العملاء والديون (Crédit)",
      chromeFr: "Click Cash v2.0 PRO — Gestion Clients & Créances",
      titleAr: "متابعة فورية لعملائك، الديون والدفعات الجزئية",
      titleFr: "Suivi instantané des clients, créances et versements partiels",
      descAr: "كشف حساب مفصّل لكل عميل، سجل الدفعات، وتذكير مباشر عبر واتساب بنقرة واحدة.",
      descFr: "Relevé détaillé par client, historique des versements et relance WhatsApp en un clic."
    },
    suppliers: {
      imgAr: "assets/suppliers.jpg",
      imgFr: "assets/suppliers.jpg",
      contain: true,
      chromeAr: "Click Cash v2.0 PRO — الموردون والمشتريات الرسمية",
      chromeFr: "Click Cash v2.0 PRO — Fournisseurs & Achats Officiels",
      titleAr: "إدارة الموردين، المشتريات وفواتير الشراء الرسمية (FAC / BR / BC)",
      titleFr: "Gestion des fournisseurs, achats et factures officielles (FAC / BR / BC)",
      descAr: "تسجيل فواتير الموردين، تحديث متوسط سعر الشراء والمخزون تلقائياً، وتتبع الديون المستحقة.",
      descFr: "Enregistrement des factures fournisseurs, mise à jour automatique du stock et suivi des dettes."
    }
  };

  /* ==================== RESTO CLICK POS v1.0 6-SCREEN STAGE ==================== */
  const RESTO_STAGE_SCREENS = {
    posDark: {
      imgAr: "assets/resto-pos-dark-ar.jpg",
      imgFr: "assets/resto-pos-dark-fr.jpg",
      chromeAr: "Resto Click POS v1.0 — نقطة البيع اللمسية السريعة (الوضع الداكن)",
      chromeFr: "Resto Click POS v1.0 — Caisse Tactile Rapide (Mode Sombre)",
      titleAr: "كاشير لمسي احترافي بصور الأطباق والإضافات والوجبات (Combos)",
      titleFr: "Caisse tactile fluide avec photos de plats, suppléments & menus Combos",
      descAr: "دعم فوري للطلبات المحلية (طاولة)، السفري والتوصيل، تقسيم الفاتورة، وتبديل لحظي بين العربية والفرنسية والإنجليزية مع دج ⇄ DA.",
      descFr: "Sur place, à emporter et livraison, partage d'addition, suppléments et bascule instantanée AR / FR / EN avec conversion دج ⇄ DA."
    },
    posLight: {
      imgAr: "assets/resto-pos-light-ar.jpg",
      imgFr: "assets/resto-pos-light-ar.jpg",
      chromeAr: "Resto Click POS v1.0 — المظهر النهاري الأبيض النقي",
      chromeFr: "Resto Click POS v1.0 — Thème Clair Épuré (Minimal Light)",
      titleAr: "تبديل فوري بنقرة واحدة بين المظهر الداكن الفاخر والأبيض النقي",
      titleFr: "Bascule instantanée entre le thème Sombre Luxe et le thème Clair Épuré",
      descAr: "تصميم مريح للعين في المقاهي النهارية والمطاعم الليلية، مع إظهار واضح لصور الأطباق والأسعار وحالة الترخيص والوردية.",
      descFr: "Confort visuel optimal de jour comme de nuit avec cartes produits claires, photos HD et barre d'état temps réel."
    },
    tables: {
      imgAr: "assets/resto-tables-ar.jpg",
      imgFr: "assets/resto-tables-ar.jpg",
      chromeAr: "Resto Click POS v1.0 — خريطة الصالة والطاولات التفاعلية",
      chromeFr: "Resto Click POS v1.0 — Plan de Salle & Gestion des Tables",
      titleAr: "خريطة طاولات تفاعلية بالصالات (الصالة الرئيسية، التراس، VIP) + الحجوزات",
      titleFr: "Plan de salle interactif par zones (Salle, Terrasse, VIP) & réservations",
      descAr: "تتبع فوري للطاولات المتاحة والمشغولة وقيد الحساب مع إجمالي كل طاولة، دعم نقل ودمج الطاولات والفواتير المتعددة.",
      descFr: "Suivi en direct des tables libres, occupées ou en attente d'encaissement, transfert, fusion et additions multiples."
    },
    kds: {
      imgAr: "assets/resto-kds-ar.jpg",
      imgFr: "assets/resto-kds-ar.jpg",
      chromeAr: "Resto Click POS v1.0 — شاشة المطبخ والبار الحية (KDS)",
      chromeFr: "Resto Click POS v1.0 — Écran Cuisine & Bar en Direct (KDS)",
      titleAr: "شاشة مطبخ ذكية بتقسيم المحطات وملخص التحضير المجمع لأوقات الذروة",
      titleFr: "Écran cuisine KDS multi-stations avec compteur temps réel et synthèse de préparation",
      descAr: "تصل الطلبات للمطبخ لحظياً عبر الشبكة المحلية مع تنبيه صوتي، تصفية حسب المحطة (مطبخ، مقهى، مشويات، حلويات) وزر «جاهز».",
      descFr: "Réception instantanée sur réseau local avec alerte sonore, filtrage par poste (cuisine, bar, grill, pâtisserie) et statut prêt."
    },
    qr: {
      imgAr: "assets/resto-qr-ar.jpg",
      imgFr: "assets/resto-qr-ar.jpg",
      chromeAr: "Resto Click POS v1.0 — قائمة QR الرقمية للزبائن على الطاولة",
      chromeFr: "Resto Click POS v1.0 — Menu QR Digital Interactif sur Table",
      titleAr: "قائمة QR مصوّرة باللغات الثلاث + استدعاء النادل وطلب الفاتورة من هاتف الزبون",
      titleFr: "Menu QR illustré trilingue avec appel serveur et demande d'addition",
      descAr: "يمسح الزبون كود الطاولة ليتصفح القائمة بصورها ويطلب مباشرة — فتصل الطلبات للكاشير للموافقة الفورية بدون إنترنت خارجي.",
      descFr: "Le client scanne le QR de sa table pour consulter le menu illustré, appeler le serveur ou commander en local."
    },
    reports: {
      imgAr: "assets/resto-reports-ar.jpg",
      imgFr: "assets/resto-reports-ar.jpg",
      chromeAr: "Resto Click POS v1.0 — التقارير المالية وصافي الربح الحقيقي",
      chromeFr: "Resto Click POS v1.0 — Rapports Financiers & Bénéfice Net Réel",
      titleAr: "لوحة تحليلات متكاملة: صافي الربح بعد المصاريف وتكلفة الوصفات + PDF / Excel",
      titleFr: "Tableau analytique complet : bénéfice net après charges et coût matières + PDF / Excel",
      descAr: "حساب دقيق لتكلفة المكونات (COGS %)، توزيع طرق الدفع، تقارير الهدر والمرتجعات، سجل التدقيق الأمني، وتصدير PDF و Excel.",
      descFr: "Calcul précis du ratio coût matières, répartition des encaissements, pertes/remboursements, journal d'audit et exports PDF/CSV."
    }
  };

  const PRINT_SAMPLES = {
    "sale-a4": {
      img: "assets/invoice-sale-a4.png",
      captionAr: "فاتورة بيع A4 — أبيض وأسود نقي + تفقيط بالعربية + رمز QR",
      captionFr: "Facture de vente A4 — Noir & Blanc pur + montant en lettres + QR"
    },
    "purchase-a4": {
      img: "assets/invoice-official-purchase-a4.png",
      captionAr: "فاتورة شراء رسمية A4 — مطابقة جبائياً (RC / NIF / NIS / AI + TVA 19%)",
      captionFr: "Facture d'achat officielle A4 — Conforme (RC / NIF / NIS / AI + TVA 19%)"
    },
    "sale-80mm": {
      img: "assets/invoice-sale-80mm.png",
      captionAr: "وصل كاشير حراري 80mm — حاد، واضح وسريع الطباعة مع كود QR",
      captionFr: "Ticket thermique 80mm — Net, lisible et ultra-rapide avec QR code"
    }
  };

  /* ==================== FULL BILINGUAL AR ⇄ FR DICTIONARY (ZERO EMOJI) ==================== */
  const I18N = {
    ar: {
      page_title: "DMS Solutions — Click Cash v2.0 PRO & Resto Click POS v1.0 | أنظمة نقاط البيع والمطاعم الجزائرية",
      resto_page_title: "Resto Click POS v1.0 — نظام المطاعم، المقاهي والفاست فود الجزائري | شركة DMS",
      brand_sub: "Click Cash v2.0 • Resto Click POS",
      nav_preview: "Click Cash",
      nav_resto: "Resto Click",
      nav_compare: "أي نظام يناسبك؟",
      nav_features: "المزايا",
      nav_printing: "الفواتير",
      nav_pricing: "الأسعار",
      nav_services: "خدمات DMS",
      nav_download: "التحميل",
      nav_faq: "الأسئلة",
      nav_contact: "التواصل",
      nav_cta: "تحميل مجاني",
      nav_screens: "الشاشات",
      nav_lan: "شبكة المطعم",

      /* DMS Gateway Hero (index.html) */
      gw_pill: "شركة DMS للحلول البرمجية • تطبيقا نقاط البيع والمطاعم 100% أوفلاين (58 ولاية)",
      hero_h1: 'برمجيات <span class="accent-word">DMS</span> الجزائرية لإدارة محلك أو مطعمك بدقة احترافية',
      gw_lead: "اختر النظام المصمّم خصيصاً لطبيعة نشاطك — يعمل 100% أوفلاين بدون اشتراكات سحابية مفاجئة، بتجربة مجانية 15 يوماً أو 50 عملية، مع تثبيت ودعم مباشر عبر 58 ولاية.",
      gw_cc_aud: "للمحلات، السوبرماركت، الصيدليات وتجار الجملة",
      gw_cc_b1: "بوابة موظفين آمنة (PIN) تخفي الأرباح + تشفير AES-256",
      gw_cc_b2: "8 وثائق رسمية A4/80mm + تصريح G50 و État 104",
      gw_cc_b3: "سكانر باركود بالهاتف (QR) + تعدد الكاشيرات LAN",
      gw_cc_btn1: "استكشف Click Cash",
      gw_cc_btn2: "تحميل مجاني",
      gw_rc_aud: "للمطاعم، المقاهي، البيتزيريا ومحلات الفاست فود",
      gw_rc_b1: "كاشير لمسي بصور الأطباق + خريطة صالة وطاولات تفاعلية",
      gw_rc_b2: "شاشة مطبخ KDS + قائمة QR + نادل وسائق على LAN مجاناً",
      gw_rc_b3: "مخزون بالوصفات (FEFO) + رواتب + تقسيط آمن ‎12 000 DA × 2‎",
      gw_rc_btn1: "فتح صفحة Resto Click",
      gw_rc_btn2: "تحميل مجاني",
      suite_new: "جديد v1.0",

      /* Quick Decision Matrix (index.html) */
      dec_eyebrow: "دليل الاختيار في 10 ثوانٍ",
      dec_h2: "أي تطبيق من DMS يناسب نشاطك التجاري؟",
      dec_sub: "صمّمنا كل برنامج بهندسة متخصّصة لقطاعه بدلاً من حل عام ناقص — اختر برنامجك المناسب بثقة.",
      dec_cc_h: "اختر Click Cash v2.0 PRO إذا كان نشاطك:",
      dec_cc_c1: "سوبرماركت ومواد غذائية",
      dec_cc_c2: "تجارة جملة وتوزيع",
      dec_cc_c3: "كوسميتيك، صيدليات، قطع غيار وأجهزة",
      dec_cc_c4: "فواتير رسمية A4 وتصريح G50",
      dec_cc_c5: "باركود سريع وديون عملاء وموردين",
      dec_cc_cta: "استعراض شاشات Click Cash وأسعاره",
      dec_rc_h: "اختر Resto Click POS v1.0 إذا كان نشاطك:",
      dec_rc_c1: "مطعم، مشويات أو بيتزيريا",
      dec_rc_c2: "مقهى، صالون شاي أو حلويات",
      dec_rc_c3: "فاست فود، تاكوس وبرغر",
      dec_rc_c4: "طاولات، شاشة مطبخ KDS وقائمة QR",
      dec_rc_c5: "توصيل، وصفات مكونات وجدول عمال",
      dec_rc_cta: "الدخول لصفحة Resto Click POS الكاملة",

      /* Click Cash Section Header on index.html */
      cc_sec_eyebrow: "المنتج الأول — Click Cash v2.0 PRO",
      cc_sec_h2: "النظام الجزائري الأذكى لنقاط البيع والمحاسبة",
      cc_sec_lead: "صُمم خصيصاً للمحلات وتجار الجملة والشركات في الجزائر. يعمل 100% أوفلاين بتشفير AES-256، يحمي أرباحك ببوابة دخول آمنة، ويطبع 8 وثائق رسمية بتوفير 90% من الحبر.",

      /* Resto Click Spotlight Banner on index.html */
      spot_eyebrow: "المنتج الثاني لشركة DMS — صفحة متخصّصة للمطاعم",
      spot_h2: "تُدير مطعماً، مقهى أو فاست فود؟ اكتشف Resto Click POS v1.0",
      spot_p: "خصصنا لك صفحة كاملة ومفصّلة تستعرض الشاشات الـ 6 الحقيقية (الكاشير اللمسي، خريطة الصالة، شاشة المطبخ KDS، قائمة QR، التقارير) مع حاسبة التوفير وخطة الدفع والتقسيط الآمن.",
      spot_s1: "‎22 000 DA‎ مدى الحياة (عرض الإطلاق)",
      spot_s2: "أو تقسيط آمن ‎12 000 DA × 2‎",
      spot_s3: "KDS + QR + نادل مجاناً على LAN",
      spot_s4: "تجربة مجانية 15 يوماً أو 50 طلباً",
      spot_cta1: "زيارة صفحة Resto Click الكاملة",
      spot_cta2: "تحميل Resto Click الآن",

      /* Dedicated Resto Click Hero & Metrics (resto.html) */
      rc_hero_h1: 'النظام المتكامل <span class="accent-word-amber">للمطاعم والمقاهي</span> — 100% أوفلاين على شبكتك',
      rc_m1: "رسوم إضافية لشاشات KDS وQR والنُدل",
      rc_m2: "أوفلاين على Wi-Fi المطعم المحلي",
      rc_m3: "يوماً أو 50 طلباً — تجربة مجانية كاملة",
      rc_m4: "ولاية جزائرية — تثبيت عبر AnyDesk",

      /* LAN Ecosystem (resto.html) */
      lan_eyebrow: "منظومة محلية متكاملة عبر Wi-Fi المطعم",
      lan_h2: "حاسوب واحد يربط كل شاشات وهواتف المطعم مجاناً",
      lan_sub: "بدون خوادم سحابية وبدون رسوم لكل جهاز — بمجرد تشغيل Resto Click على جهاز الكاشير، تتصل بقية الأجهزة فورياً عبر WebSocket على شبكتك المحلية.",
      lan_n1_t: "الكاشير الرئيسي",
      lan_n1_p: "Windows Desktop محصّن بـ Ed25519 + طباعة حرارية 80mm عربية",
      lan_n2_t: "شاشة المطبخ KDS",
      lan_n2_p: "تابلت أو شاشة في المطبخ والبار مع تنبيه صوتي وملخص تحضير",
      lan_n3_t: "قائمة QR للطاولات",
      lan_n3_p: "قائمة مصوّرة باللغات الثلاث + استدعاء النادل من هاتف الزبون",
      lan_n4_t: "تطبيق النادل والسائق",
      lan_n4_p: "أخذ الطلبات عند الطاولة + متابعة وتحصيل التوصيل من الهاتف",
      lan_n5_t: "شاشة الاستلام",
      lan_n5_p: "شاشة عرض أرقام الطلبات قيد التحضير والجاهزة (/pickup)",

      /* Resto Click ROI Calculator (resto.html) */
      rc_roi_title: "حاسبة التوفير لمطعمك أو مقهاك",
      rc_roi_desc: "بافتراض متوسط اشتراك أنظمة المطاعم الشهرية في السوق (‎5 000 DA‎ شهرياً لكل فرع):",
      rc_roi_br_lbl: "عدد الفروع / المطاعم",
      rc_roi_yr_lbl: "مدة الاستخدام (بالسنوات)",
      rc_roi_sub: "تكلفة برامج الاشتراك الشهري للمطاعم",
      rc_roi_save: "المبلغ الذي توفّره في ميزانية مطعمك",
      rc_br_unit: "فرع",
      rc_brs_unit: "فروع",

      /* Resto Click Download & FAQ (resto.html) */
      rc_dl_h2: "حمّل Resto Click POS v1.0 وجرّبه مجاناً الآن",
      rc_dl_sub: "نسخة Windows 10/11 (64-bit) مستقلة وموثّقة ببصمة SHA-256 — تشمل تجربة مجانية كاملة لمدة 15 يوماً أو 50 طلباً مدفوعاً.",
      rc_faq1_q: "هل تعمل شاشة المطبخ KDS وقائمة QR وتطبيق النادل بدون إنترنت؟",
      rc_faq1_a: "نعم 100%. كل الأجهزة (شاشة المطبخ، شاشة الاستلام، هواتف النُدل والسائقين، وقائمة QR للطاولات) تتصل محلياً عبر راوتر Wi-Fi داخل المطعم بدون إنترنت خارجي وبدون أي رسوم لكل جهاز إضافي.",
      rc_faq2_q: "كيف يعمل خيار التقسيط الآمن (‎12 000 DA × 2‎) لباقة PRO الدائمة؟",
      rc_faq2_a: "تدفع الدفعة الأولى ‎12 000 DA‎ وتستلم فوراً مفتاحاً مؤقتاً (RC1T) لمدة 30 يوماً لتشغيل مطعمك بالكامل؛ وعند دفع ‎12 000 DA‎ المتبقية تستلم المفتاح الدائم مدى الحياة (RC1E) بدون فقدان أي بيانات أو توقف للعمل.",
      rc_faq3_q: "هل يخصم المخزون تلقائياً حسب وصفة كل طبق؟",
      rc_faq3_a: "نعم، تحدّد مكونات كل طبق (مثلاً غرامات اللحم، الجبن، الخبز، القهوة) ليقوم النظام بخصمها آلياً عند كل بيع مع تنبيهات انخفاض المخزون وانتهاء الصلاحية (FEFO) وحساب تكلفة المكونات وصافي الربح.",
      rc_faq4_q: "هل يدعم الطابعات الحرارية 80mm باللغة العربية والفرنسية؟",
      rc_faq4_a: "نعم، يعمل مع جميع الطابعات الحرارية 80mm المنتشرة في الجزائر (Xprinter, Epson, Rongta...) مع دعم كامل للفواتير العربية والفرنسية وتوجيه تذاكر المطبخ والبار تلقائياً حسب المحطة.",
      rc_faq5_q: "كيف أستفيد من التجربة المجانية وهل أحتاج بطاقة بنكية؟",
      rc_faq5_a: "لا تحتاج أي بطاقة أو تسجيل. حمّل المثبّت أعلاه وشغّله مباشرة لتستفيد من 15 يوماً أو 50 طلباً مدفوعاً بكامل المزايا وقائمة طعام مصوّرة جاهزة للاختبار.",
      rc_faq6_q: "ماذا يحدث لبياناتي أو رخصتي إذا قمت بتغيير الحاسوب؟",
      rc_faq6_a: "يوفّر التطبيق نسخاً احتياطية مشفّرة (AES-256) محلياً، كما تشمل باقة PRO الدائمة أول نقل مجاني للرخصة عند تلف الجهاز أو تغييره بعد التواصل مع فريق DMS.",
      rc_cnt_h2: "اطلب تفعيل Resto Click POS لمطعمك عبر 58 ولاية",
      rc_cnt_sub: "اختر الباقة المناسبة واملأ النموذج في 15 ثانية ليفتح واتساب مباشرة مع فريق DMS للتثبيت عبر AnyDesk والتفعيل الفوري خلال 5 دقائق.",

      /* Shared & Click Cash Dictionary (Clean, No Emojis) */
      hero_pill: "جديد v2.0 PRO • بوابة موظفين آمنة + 8 وثائق رسمية + طباعة اقتصادية",
      hero_lead: "صُمم خصيصاً للمحلات، تجار الجملة والشركات في الجزائر. يعمل 100% أوفلاين بتشفير AES-256، يحمي أرباحك عن العمال ببوابة دخول آمنة، ويطبع 8 وثائق تجارية رسمية بتوفير 90% من الحبر — برخصة مدى الحياة بدون أي اشتراك شهري.",
      hero_cta_dl: "تحميل Click Cash v2.0 PRO",
      hero_cta_order: "اطلب نسختك عبر واتساب",
      trust_1: "دفع لمرة واحدة للأبد",
      trust_2: "100% أوفلاين وآمن AES-256",
      trust_3: "عربي / فرنسي بنقرة واحدة",
      trust_4: "تثبيت ودعم عبر 58 ولاية",

      tab_portal: "بوابة الدخول الآمنة",
      tab_pos: "نقطة البيع السريعة",
      tab_stats: "الحصيلة والأرباح",
      tab_clients: "العملاء والديون",
      tab_suppliers: "الموردون والمشتريات",
      stage_zoom: "تكبير بدقة كاملة",

      metric_1: "ولاية جزائرية — دعم وتنصيب",
      metric_2: "أوفلاين بدون انقطاع إنترنت",
      metric_3: "اشتراك شهري — ملكية للأبد",
      metric_4: "توفير في حبر الطباعة A4 / 80mm",

      feat_eyebrow: "صُمم لسرعة الكاشير وأمان صاحب المحل",
      feat_h2: "كل ما تحتاجه لإدارة تجارتك بدقة بنكية",
      feat_sub: "هندسة برمجية متقنة تجمع بين بساطة الاستعمال للبائع وقوة الرقابة والمحاسبة لصاحب المؤسسة.",
      bento_1_t: "بوابة موظفين آمنة + تشفير عسكري AES-256",
      bento_1_p: "عند تشغيل الجهاز أو قفل الوردية بـ Ctrl+L، تظهر بوابة الدخول الآمنة برمز PIN فقط — صفر أرقام حساسة أو أرباح ظاهرة للعمال. قاعدة البيانات مشفّرة بالكامل بـ SQLCipher مع نسخ احتياطي تلقائي ومشفّر نحو Telegram وقرصك المحلي.",
      tag_pin: "دخول سريع PIN",
      tag_tg: "نسخ احتياطي Telegram",
      tag_roles: "صلاحيات حسب الدور",
      bento_2_t: "لوحة قيادة تنفيذية وحصيلة G50 للمدير",
      bento_2_p: "صفحة تقارير مخصّصة للمدير فقط تعرض صافي الربح الحقيقي، توزيع السيولة (نقداً / CIB / آجل)، المنتجات الأكثر مبيعاً، تنبيهات النفاذ والديون، وتصريح G50 و État 104 بضغطة زر.",
      tag_excel: "تصدير Excel / PDF",
      tag_profit: "صافي الربح الفعلي",
      bento_3_t: "كاشير صاروخي + سكانر عبر الهاتف",
      bento_3_p: "خدمة 4 عملاء في نفس الوقت، اختصارات لوحة المفاتيح F1/F3/F4، وحوّل هاتفك الذكي فوراً إلى قارئ باركود لاسلكي عبر رمز QR بدون الحاجة لأي تطبيق خارجي.",
      tag_qr: "سكانر QR بالهاتف",
      tag_carts: "4 سلات متوازية",
      bento_4_t: "مخزون ذكي، ديون وخزينة متعددة",
      bento_4_p: "تتبّع فوري لكميات المخزون وتواريخ الصلاحية، تسيير ديون العملاء والموردين مع دفعات جزئية وتذكير واتساب، وفصل كامل بين صندوق الكونطوار، البنك و CCP.",
      tag_debts: "ديون العملاء والموردين",
      tag_alerts: "تنبيهات الصلاحية",
      bento_5_t: "متعدد الصناديق LAN + تحديثات آمنة",
      bento_5_p: "اربط عدة حواسيب في نفس المحل أو المستودع على الشبكة المحلية بدون إنترنت، مع تحديثات موقّعة رقمياً (.ccupd) لا تمسّ بياناتك أبداً.",
      tag_upd: "تحديثات .ccupd",

      print_eyebrow: "محرك طباعة سويسري موفّر للحبر",
      print_h2: "8 وثائق رسمية للبيع والشراء بتوفير 90% من الحبر",
      print_sub: "تصميم أبيض وأسود نقي بخطوط هندسية متطابقة للطباعة الليزرية والحرارية، يدعم الشعار التلقائي بتدرج الرمادي، كود QR للتحقق، البيانات الجبائية (RC / NIF / NIS / AI)، TVA 19%، الطابع الجبائي والتفقيط بالحروف.",
      docs_sales_h: "4 وثائق مبيعات رسمية",
      doc_s1: "فاتورة بيع رسمية",
      doc_s2: "وصل تسليم",
      doc_s3: "عرض سعر",
      doc_s4: "فاتورة شكلية",
      docs_purch_h: "4 وثائق مشتريات رسمية",
      doc_p1: "فاتورة شراء رسمية",
      doc_p2: "وصل استلام",
      doc_p3: "طلب شراء",
      doc_p4: "طلب عرض أسعار",
      ptab_sale_a4: "فاتورة بيع A4",
      ptab_purch_a4: "فاتورة شراء A4",
      ptab_sale_80mm: "وصل حراري 80mm",
      print_zoom_hint: "اضغط على الوثيقة لتكبيرها وملاحظة دقة الطباعة الحقيقية",

      cmp_eyebrow: "ثنائي اللغة بالكامل",
      cmp_h2: "اسحب المؤشر وشاهد التحوّل الفوري بين العربية والفرنسية",
      cmp_sub: "لا حاجة لإعادة تشغيل البرنامج — بدّل بين الواجهة العربية (RTL) والفرنسية (LTR) في جزء من الثانية حسب لغة كل موظف أو عميل.",

      price_eyebrow: "شفافية كاملة — بدون رسوم خفية",
      price_h2: "باقات Click Cash — ادفع مرة واحدة للأبد",
      price_sub: "جرّب حاسبة التوفير أدناه وقارن تكلفة Click Cash مع أنظمة الاشتراك الشهري السحابية.",
      roi_title: "حاسبة التوفير الحقيقي (Click Cash)",
      roi_desc: "بافتراض متوسط اشتراك البرامج الشهرية في السوق (‎3 500 DA‎ شهرياً لكل نقطة بيع):",
      roi_pcs_lbl: "عدد نقاط البيع / الحواسيب",
      roi_years_lbl: "مدة الاستخدام (بالسنوات)",
      roi_bar_sub: "تكلفة برامج الاشتراك الشهري",
      roi_bar_cc_pro: "Click Cash PRO (دفعة واحدة للأبد)",
      roi_bar_cc_ent: "Click Cash Multi-Caisses (دفعة واحدة للأبد)",
      roi_save_lbl: "المبلغ الذي توفّره في جيبك",
      roi_pc_unit: "حاسوب",
      roi_pcs_unit: "حواسيب",
      roi_year_unit: "سنة",
      roi_years_unit: "سنوات",

      tier1_tag: "لحاسوب واحد — كامل المزايا",
      tier1_name: "الباقة الكاملة — Solo",
      tier1_desc: "جميع مزايا Click Cash v2.0 PRO كاملة بدون أي تقييد لنقطة بيع واحدة.",
      tier2_badge: "الأكثر طلباً للمحلات والسوبرماركت",
      tier2_tag: "للمحلات بأكثر من نقطة بيع (LAN)",
      tier2_name: "تعدد الكاشيرات — LAN",
      tier2_desc: "اربط عدة حواسيب في محلك بسعر عادل جداً لكل كاشير إضافي.",
      tier3_tag: "للشركات — التطبيق + المتابعة + التحديثات",
      tier3_name: "الباقة الذهبية — VIP",
      tier3_desc: "راحة بال كاملة: التطبيق + متابعة وأولوية دعم + وصول لكل التحديثات الكبرى الجديدة.",
      price_once: "دفعة واحدة مدى الحياة • بدون اشتراك",
      price_extra_cashier: "+ ‎3 000 DA‎ فقط لكل كاشير إضافي • مدى الحياة",
      price_vip_sub: "15 000 تطبيق + 10 000 متابعة وتحديثات (+ 3 000 / كاشير)",
      t1_f1: "رخصة أصلية دائمة لحاسوب واحد (1 PC)",
      t1_f2: "كامل مزايا الكاشير، المخزون، العملاء والموردين",
      t1_f3: "بوابة الموظفين الآمنة (PIN) + 8 وثائق رسمية للبيع والشراء",
      t1_f4: "لوحة القيادة التنفيذية + تقارير G50 و État 104",
      t1_f5: "سكانر الباركود بالهاتف (QR) + نسخ Telegram + تثبيت أولي",
      t2_f1: "الحاسوب الرئيسي بـ ‎15 000 DA‎ + كل كاشير إضافي بـ ‎3 000 DA‎ فقط",
      t2_f2: "كل مزايا الباقة الكاملة بدون استثناء على جميع الأجهزة",
      t2_f3: "مزامنة فورية بين الصناديق عبر الشبكة المحلية LAN بدون إنترنت",
      t2_f4: "تعدد الصناديق (كونطوار، بنك، CCP) وسجل تدقيق كامل لكل بائع",
      t2_f5: "إعداد الشبكة المحلية وتدريب الموظفين عن بُعد عبر AnyDesk",
      t3_f1: "التطبيق الكامل (‎15 000 DA‎) + كل كاشير إضافي بـ ‎3 000 DA‎",
      t3_f2: "متابعة مستمرة ودعم فني VIP بأولوية قصوى لمدة سنة كاملة",
      t3_f3: "وصول مجاني لكل التحديثات الكبرى الجديدة (بما فيها الإصدار v3.0)",
      t3_f4: "استيراد ونقل منتجاتك وأسعارك من Excel وتخصيص الفاتورة مجاناً",
      t3_f5: "مرافقة في إعداد الطابعات والنسخ السحابي Telegram",
      btn_order_plan: "اطلب هذه الباقة",
      btn_order_pro: "اطلب باقة تعدد الكاشيرات",

      srv_eyebrow: "شركة DMS للحلول البرمجية",
      srv_h2: "أكثر من مجرد كاشير — شريكك الرقمي المتكامل",
      srv_sub: "نرافق التجار والمؤسسات الجزائرية من تصميم الأنظمة الخاصة إلى تجهيز المحلات والمواقع الإلكترونية.",
      srv1_t: "برمجة أنظمة تسيير خاصة",
      srv1_p: "تطوير برمجيات سطح مكتب (Desktop / ERP) مفصّلة على مقاس نشاطك التجاري أو الصناعي.",
      srv2_t: "تصميم المواقع والمتاجر",
      srv2_p: "مواقع تعريفية فاخرة ومتاجر إلكترونية سريعة متوافقة مع الهواتف ومحركات البحث.",
      srv3_t: "تطبيقات الهواتف والباركود",
      srv3_p: "حلول ربط فورية مع الهواتف للجرد السريع، متابعة المندوبين ومسح الباركود لاسلكياً.",
      srv4_t: "تركيب العتاد والدعم 58 ولاية",
      srv4_p: "إعداد الطابعات الحرارية، قارئات الباركود، وشبكات الصناديق مع دعم فني متواصل.",

      dl_eyebrow: "مركز التحميل الرسمي والموثّق",
      dl_h2: "حمّل تطبيقات DMS الرسمية وجرّبها مجاناً",
      dl_sub: "نسخ نظيفة ومستقلة بالكامل لنظام Windows 10/11 (64-bit) — لا تتطلب تثبيت أي برامج إضافية، مع بصمة تحقق SHA-256.",
      dl_rec: "موصى به • محلات",
      dl_port_badge: "نسخة محمولة بدون تثبيت",
      dl_setup_t: "Click Cash v2.6 PRO — مثبّت Windows",
      dl_setup_p: "تثبيت تلقائي سريع في 30 ثانية مع اختصار على سطح المكتب وتهيئة تلقائية لقواعد البيانات المشفّرة.",
      dl_rc_badge: "جديد • مطاعم ومقاهي",
      dl_rc_t: "Resto Click POS v1.0.4 — مثبّت Windows",
      dl_rc_p: "مثبّت رسمي محصّن بـ Electron Fuses + Ed25519 + فتح تلقائي لمنفذ الشبكة 3456 + تجربة مجانية 15 يوماً أو 50 طلباً.",
      dl_rc_zip: "بديل سريع لمتصفح Edge (المثبّت مضغوطاً .zip — 88.61 MB)",
      dl_port_t: "Click Cash — النسخة المحمولة (Portable ZIP)",
      dl_port_p: "فك الضغط وشغّل البرنامج مباشرة من أي مجلد أو مفتاح USB — مثالية للتجربة الفورية أو النقل بين الأجهزة.",
      copy_sha: "نسخ SHA",
      copied_sha: "تم النسخ",
      dl_setup_zip: "بديل سريع لمتصفح Edge (المثبّت مضغوطاً .zip — 49.9 MB)",
      dl_guide_title: "دليل التحميل والتثبيت الآمن (إذا ظهر تنبيه Edge أو Windows SmartScreen)",
      dl_guide_sub: "لأن إصدارات Click Cash v2.0 PRO و Resto Click POS v1.0 جديدة ومستقلة، قد يعرض المتصفح أو Windows رسالة تحقق احترازية — اتبع هذه الخطوات البسيطة:",
      dl_s1_t: "في متصفح Edge / Chrome",
      dl_s1_p: "إذا ظهرت رسالة «ليس شائع التحميل / n'est pas fréquemment téléchargé»: اضغط على النقاط الثلاث (•••) بجانب الملف ← «Conserver / احتفاظ» ← «Afficher plus / عرض المزيد» ← «Conserver quand même»، أو حمّل رابط (.zip) أعلاه مباشرة.",
      dl_s2_t: "عند تشغيل المثبّت (SmartScreen)",
      dl_s2_p: "إذا ظهرت نافذة Windows الزرقاء «حماية جهازك»: اضغط فقط على «معلومات إضافية / Informations complémentaires» ثم «التشغيل على أي حال / Exécuter quand même».",
      dl_s3_t: "ملف نظيف + تجربة مجانية فورية",
      dl_s3_p: "التطبيق 100% نظيف وموثّق ببصمة SHA-256 أعلاه، ويمنحك تجربة مجانية فورية لمدة 15 يوماً أو 50 عملية بيع.",

      rc_eyebrow: "التطبيق الثاني لشركة DMS — جديد v1.0 PRO",
      rc_h2: "Resto Click POS — النظام المتكامل للمطاعم، المقاهي والفاست فود",
      rc_sub: "مصمّم خصيصاً للمطاعم، البيتزيريا، المقاهي ومحلات الوجبات السريعة في الجزائر. يعمل 100% أوفلاين على شبكتك المحلية مع شاشة المطبخ (KDS)، قائمة QR للطاولات، تطبيق النادل وسائق التوصيل، الوصفات والمخزون والرواتب — بحماية Ed25519 + DPAPI.",
      rc_cta_dl: "تحميل Resto Click POS مجاناً",
      rc_cta_price: "عرض خطة الدفع والباقات",
      rc_t1: "تجربة مجانية: 15 يوماً أو 50 طلباً",
      rc_t2: "عربي / فرنسي / إنجليزي (دج ⇄ DA تلقائياً)",
      rc_t3: "مظهر داكن فاخر + أبيض نقي",
      rc_t4: "شاشة مطبخ KDS + QR + نادل + توصيل",
      rc_tab_pos_dark: "الكاشير اللمسي (داكن)",
      rc_tab_pos_light: "الوضع النهاري",
      rc_tab_tables: "خريطة الصالة والطاولات",
      rc_tab_kds: "شاشة المطبخ (KDS)",
      rc_tab_qr: "قائمة QR للزبائن",
      rc_tab_reports: "الأرباح والتقارير",
      rc_f1_t: "كاشير لمسي صاروخي + خريطة طاولات تفاعلية",
      rc_f1_p: "إدارة الصالات والتراس والـ VIP مع خريطة طاولات بالسحب والإفلات، حجوزات، نقل ودمج الطاولات، فواتير متعددة للطاولة وتقسيم الحساب، إضافات وأحجام، ووجبات Combo + طباعة حرارية 80mm عربية.",
      rc_tag_tables: "خريطة صالة + حجوزات",
      rc_tag_split: "تقسيم الفاتورة",
      rc_f2_t: "شاشة مطبخ KDS + قائمة QR + نادل وسائق على LAN",
      rc_f2_p: "اربط شاشة المطبخ، شاشة استلام الطلبات للزبائن (/pickup)، هواتف النُدل، تطبيق سائقي التوصيل، وقائمة QR على الطاولات — كل ذلك عبر Wi-Fi المحل بدون إنترنت وبمزامنة فورية عبر WebSocket.",
      rc_tag_qr: "قائمة QR تفاعلية",
      rc_tag_lan: "نادل وسائق LAN",
      rc_f3_t: "مخزون ذكي بالوصفات وFEFO",
      rc_f3_p: "خصم تلقائي لمكونات كل طبق عند البيع، تحضير مسبق، جرد فعلي وفروقات، فواتير الشراء والموردين، وتنبيهات انتهاء الصلاحية.",
      rc_tag_recipes: "خصم آلي بالوصفات",
      rc_f4_t: "جدول الدوام والرواتب والسُلف",
      rc_f4_p: "جدول ورديات أسبوعي مسبق، تسجيل حضور وانصراف، سُلف ومكافآت واقتطاعات شهرية مفصّلة مع تسوية الصافي مباشرة من الخزينة.",
      rc_tag_roster: "جدول ورديات",
      rc_tag_payroll: "رواتب وسُلف",
      rc_f5_t: "حماية DMS القوية + تقارير صافي الربح",
      rc_f5_p: "توقيع Ed25519 + DPAPI + صمامات Electron Fuses، تقارير X/Z، صافي الربح بعد المصاريف وتكلفة المكونات، وتصدير PDF / Excel ونسخ احتياطي مشفّر AES-256.",
      rc_price_eyebrow: "خطة الدفع وباقات Resto Click POS",
      rc_price_h2: "اختر الباقة الأنسب لمطعمك أو مقهاك — بتفعيل فوري",
      rc_price_sub: "جرّب التطبيق مجاناً لمدة 15 يوماً أو 50 طلباً مدفوعاً أولاً، ثم فعّله فوراً عبر BaridiMob أو CCP أو كاش بدون أي انقطاع في بياناتك.",
      rc_t1_tag: "اشتراك سنوي مرن (أو شهري)",
      rc_t1_name: "الباقة السنوية — Flexible",
      rc_t1_desc: "مثالية للمقاهي ومحلات الفاست فود الجديدة التي تفضّل بداية بميزانية خفيفة.",
      rc_t1_sub: "سنوياً (أو ‎1 800 DA‎ شهرياً) • مفتاح مؤقت RC1T",
      rc_t1_f1: "كامل مزايا Resto Click POS بدون أي تقييد خلال مدة الاشتراك",
      rc_t1_f2: "شاشة المطبخ KDS + قائمة QR + تطبيق النادل والسائق على LAN",
      rc_t1_f3: "المخزون بالوصفات، الورديات X/Z، الرواتب وتقارير PDF / Excel",
      rc_t1_f4: "دعم فني وتحديثات طوال مدة الاشتراك",
      rc_t1_f5: "إمكانية الترقية للباقة الدائمة في أي وقت بدفع الفارق فقط",
      rc_t2_badge: "الأكثر مبيعاً — عرض الإطلاق",
      rc_t2_tag: "دفع مرة واحدة مدى الحياة (جهاز رئيسي)",
      rc_t2_name: "باقة المطعم الكاملة — PRO",
      rc_t2_desc: "امتلك نظام مطعمك مدى الحياة بدون أي اشتراكات شهرية مع ربط مجاني لكل شاشات وهواتف المحل.",
      rc_t2_sub: "دفعة واحدة مدى الحياة • مفتاح دائم RC1E (بدون اشتراك)",
      rc_t2_f1: "رخصة أصلية دائمة مدى الحياة للجهاز الرئيسي (إصدار v1.x)",
      rc_t2_f2: "عدد غير محدود من شاشات المطبخ KDS وهواتف النُدل وقوائم QR على LAN",
      rc_t2_f3: "كامل الوحدات: الطاولات، المخزون بالوصفات، الموردين، الرواتب والأرباح",
      rc_t2_f4: "تثبيت وضبط الطابعة الحرارية عن بُعد عبر AnyDesk مجاناً",
      rc_t2_f5: "تحديثات v1.x مجانية + أول نقل مجاني عند تلف الجهاز",
      rc_btn_order_pro: "اطلب باقة PRO مدى الحياة",
      rc_t3_tag: "لسلاسل المطاعم والمطابخ المركزية",
      rc_t3_name: "باقة الفروع — Enterprise",
      rc_t3_desc: "حل متكامل لأصحاب أكثر من فرع مع مزامنة وتدريب الفريق وأولوية دعم VIP.",
      rc_t3_sub: "ترخيصان دائمان مدى الحياة (+ ‎8 000 DA‎ لكل فرع إضافي)",
      rc_t3_f1: "رخصتان دائمتان (RC1E) لفرعين + ‎8 000 DA‎ فقط لكل فرع إضافي",
      rc_t3_f2: "تفعيل وحدة مزامنة الفروع ونقل المخزون والتقارير المجمّعة",
      rc_t3_f3: "إدخال قائمة الطعام والوصفات والأسعار وضبط الطابعات مجاناً",
      rc_t3_f4: "دعم فني VIP ذو أولوية قصوى + تدريب كامل للفريق عن بُعد",
      rc_t3_f5: "سعر تفضيلي خاص عند الترقية المستقبلية للإصدار v2.0",
      rc_inst_title: "تسهيل الدفع على دفعتين (لباقة PRO الدائمة)",
      rc_inst_desc: "يمكنك البدء بـ ‎12 000 DA‎ الآن (تستلم مفتاحاً مؤقتاً RC1T لمدة 30 يوماً)، وعند دفع ‎12 000 DA‎ المتبقية تستلم المفتاح الدائم مدى الحياة RC1E فوراً بدون توقف عمل المطعم.",
      rc_inst_btn: "اطلب الدفع على دفعتين",
      pay_baridi: "BaridiMob (تحويل فوري)",
      pay_ccp: "CCP (بريد الجزائر)",
      pay_cash: "الدفع كاش عند التثبيت",
      pay_fast: "تفعيل خلال 5 دقائق — واتساب 0772566016",
      opt_rc_pro: "Resto Click PRO مدى الحياة — 22 000 DA (عرض الإطلاق)",
      opt_rc_inst: "Resto Click PRO بالتقسيط الآمن — 12 000 DA × 2",
      opt_rc_annual: "Resto Click السنوية — 15 000 DA / سنة (أو 1 800 DA / شهر)",
      opt_rc_ent: "Resto Click الفروع Enterprise — 42 000 DA (فرعان + 8 000 DA / فرع)",

      faq_eyebrow: "أسئلة شائعة",
      faq_h2: "إجابات واضحة قبل أن تبدأ",
      faq1_q: "هل يعمل Click Cash بدون إنترنت تماماً؟",
      faq1_a: "نعم 100%. البرنامج يعمل محلياً على جهازك بسرعة فائقة ولا يتوقف أبداً عند انقطاع الإنترنت. الإنترنت يُستعمل فقط اختيارياً للنسخ الاحتياطي التلقائي نحو Telegram أو التحديثات.",
      faq2_q: "كيف أحمي أرباح محلي ورصيد الخزينة من العمال؟",
      faq2_a: "في إصدار v2.0 PRO، يفتح البرنامج مباشرة على «بوابة الدخول الآمنة» برمز PIN لكل موظف بدون عرض أي أرقام مالية. البائع يرى نقطة البيع فقط، بينما لوحة القيادة التنفيذية والأرباح والخصومات والتقارير محجوزة لحساب المدير وحده.",
      faq3_q: "هل يوجد أي اشتراك شهري أو سنوي بعد الشراء؟",
      faq3_a: "لا أبداً! تدفع ثمن الرخصة مرة واحدة فقط وتصبح ملكك مدى الحياة بدون أي رسوم تجديد أو فواتير شهرية مفاجئة.",
      faq4_q: "هل يتوافق مع طابعات الكاشير الحرارية وقارئات الباركود في السوق الجزائري؟",
      faq4_a: "نعم، يعمل مع جميع الطابعات الحرارية 80mm (Xprinter, Epson, Rongta...) وطابعات A4 الليزرية والحبرية (HP, Canon, Epson...) ومع كل قارئات الباركود USB واللاسلكية، إضافةً لميزة استعمال هاتفك كسكانر عبر QR.",
      faq5_q: "ماذا يحدث لبياناتي إذا تعطل الحاسوب أو قمت بعمل فورمات؟",
      faq5_a: "يقوم Click Cash بإنشاء نسخ احتياطية مشفّرة تلقائياً، ويمكن ربطه ببوت Telegram الخاص بك ليصلك ملف النسخة الاحتياطية يومياً لهاتفك — فتسترجع كل منتجاتك وديونك وفواتيرك في أقل من دقيقة.",
      faq6_q: "هل يعمل Resto Click POS (شاشة المطبخ KDS، قائمة QR والنادل) بدون إنترنت أيضاً؟",
      faq6_a: "نعم 100%! كل الشاشات المتصلة (المطبخ KDS، شاشة الاستلام، هواتف النُدل والسائقين، وقائمة QR للطاولات) تعمل محلياً عبر راوتر Wi-Fi داخل المطعم بدون إنترنت خارجي، وبدون أي رسوم إضافية لكل جهاز متصل، مع تجربة مجانية 15 يوماً أو 50 طلباً مدفوعاً وخيار الدفع عبر BaridiMob أو CCP أو التقسيط الآمن (‎12 000 DA × 2‎).",

      cnt_eyebrow: "طلب الرخصة والاستشارة المجانية",
      cnt_h2: "تواصل مع فريق DMS عبر 58 ولاية",
      cnt_sub: "املأ النموذج في 15 ثانية وسيتم فتح محادثة واتساب مباشرة مع فريقنا لتفعيل نسختك أو حجز عرض مباشر.",
      cnt_card_h: "دعم مباشر وسريع في خدمتك",
      cnt_card_p: "فريقنا جاهز للإجابة على استفساراتك، تثبيت البرنامج عن بُعد عبر AnyDesk، وتدريبك خطوة بخطوة.",
      cnt_lbl_phone: "الهاتف وواتساب",
      cnt_lbl_email: "البريد الإلكتروني",
      cnt_lbl_area: "التغطية الجغرافية",

      f_name: "الاسم الكامل أو اسم المحل / المطعم *",
      f_name_ph: "مثال: مطعم الباهية / محلات النور",
      f_phone: "رقم الهاتف *",
      f_wilaya: "الولاية (58 ولاية)",
      f_plan: "الباقة أو الخدمة المطلوبة",
      opt_pro: "Click Cash تعدد الكاشيرات — 15 000 DA + 3 000 DA / كاشير",
      opt_starter: "Click Cash Solo — 15 000 DA (حاسوب واحد)",
      opt_ent: "Click Cash الذهبية VIP — 25 000 DA (التطبيق + المتابعة)",
      opt_custom: "تطوير نظام خاص / موقع إلكتروني (DMS)",
      f_notes: "ملاحظات إضافية (اختياري)",
      f_notes_ph: "نوع النشاط، عدد الأجهزة أو أي سؤال...",
      f_submit: "إرسال الطلب مباشرة عبر واتساب",
      form_err: "يرجى إدخال الاسم ورقم الهاتف قبل الإرسال.",
      footer_copy: "© 2026 DMS — Digital Management Solutions • Click Cash v2.0 PRO & Resto Click POS v1.0. جميع الحقوق محفوظة."
    },

    fr: {
      page_title: "DMS Solutions — Click Cash v2.0 PRO & Resto Click POS v1.0 | Logiciels de Caisse & Restaurants en Algérie",
      resto_page_title: "Resto Click POS v1.0 — Logiciel Caisse Restaurant, Café & Fast-Food en Algérie | DMS",
      brand_sub: "Click Cash v2.0 • Resto Click POS",
      nav_preview: "Click Cash",
      nav_resto: "Resto Click",
      nav_compare: "Comparer",
      nav_features: "Fonctions",
      nav_printing: "Factures",
      nav_pricing: "Tarifs",
      nav_services: "Services",
      nav_download: "Télécharger",
      nav_faq: "FAQ",
      nav_contact: "Contact",
      nav_cta: "Essai gratuit",
      nav_screens: "Écrans",
      nav_lan: "Réseau LAN",

      /* DMS Gateway Hero (index.html) */
      gw_pill: "DMS Solutions Algérie • 2 logiciels professionnels 100% hors-ligne (58 wilayas)",
      hero_h1: 'Les logiciels <span class="accent-word">DMS</span> pour piloter votre commerce ou votre restaurant',
      gw_lead: "Choisissez la solution conçue sur mesure pour votre secteur — 100% hors-ligne sans abonnement imposé, essai gratuit 15 jours ou 50 ventes, installation et support sur les 58 wilayas.",
      gw_cc_aud: "Commerces, supérettes, pharmacies & grossistes",
      gw_cc_b1: "Portail employés PIN masquant vos bénéfices + AES-256",
      gw_cc_b2: "8 documents officiels A4/80mm + G50 & État 104",
      gw_cc_b3: "Scanner mobile QR + Multi-caisses sur réseau local LAN",
      gw_cc_btn1: "Explorer Click Cash",
      gw_cc_btn2: "Télécharger",
      gw_rc_aud: "Restaurants, cafés, pizzerias & fast-foods",
      gw_rc_b1: "Caisse tactile illustrée + plan de salle & tables interactif",
      gw_rc_b2: "KDS Cuisine + Menu QR + Serveur & Livreur gratuits en LAN",
      gw_rc_b3: "Stock par recettes (FEFO) + paie + facilité 12 000 DA × 2",
      gw_rc_btn1: "Ouvrir Resto Click",
      gw_rc_btn2: "Télécharger",
      suite_new: "Nouveau v1.0",

      /* Quick Decision Matrix (index.html) */
      dec_eyebrow: "Guide de choix en 10 secondes",
      dec_h2: "Quel logiciel DMS correspond à votre activité ?",
      dec_sub: "Chaque logiciel est conçu spécifiquement pour son métier — choisissez l'outil parfaitement adapté.",
      dec_cc_h: "Choisissez Click Cash v2.0 PRO si vous gérez :",
      dec_cc_c1: "Supérette & alimentation",
      dec_cc_c2: "Grossiste & distribution",
      dec_cc_c3: "Boutique, cosmétique & pièces",
      dec_cc_c4: "Facturation A4 & états G50",
      dec_cc_c5: "Code-barres & créances clients",
      dec_cc_cta: "Voir les écrans et tarifs Click Cash",
      dec_rc_h: "Choisissez Resto Click POS v1.0 si vous gérez :",
      dec_rc_c1: "Restaurant, grillade ou pizzeria",
      dec_rc_c2: "Café, salon de thé ou pâtisserie",
      dec_rc_c3: "Fast-food, tacos & burger",
      dec_rc_c4: "Tables, écran cuisine KDS & QR",
      dec_rc_c5: "Livraison, fiches recettes & paie",
      dec_rc_cta: "Accéder à la page Resto Click POS",

      /* Click Cash Section Header on index.html */
      cc_sec_eyebrow: "1er Logiciel — Click Cash v2.0 PRO",
      cc_sec_h2: "Le logiciel algérien le plus intelligent de caisse & gestion",
      cc_sec_lead: "Conçu pour les commerces, grossistes et entreprises en Algérie. 100% hors-ligne avec chiffrement AES-256, portail PIN masquant vos bénéfices et 8 documents officiels économisant 90% d'encre.",

      /* Resto Click Spotlight Banner on index.html */
      spot_eyebrow: "2ème Logiciel DMS — Page dédiée Restauration",
      spot_h2: "Vous gérez un restaurant, café ou fast-food ? Découvrez Resto Click POS v1.0",
      spot_p: "Consultez la page complète dédiée aux restaurateurs avec les 6 écrans réels (Caisse tactile, Plan de salle, KDS Cuisine, Menu QR, Rapports), le simulateur d'économies et le plan de paiement en 2 fois.",
      spot_s1: "22 000 DA à vie (Offre lancement)",
      spot_s2: "Ou paiement en 2 fois : 12 000 DA × 2",
      spot_s3: "KDS + QR + Serveurs gratuits en LAN",
      spot_s4: "Essai gratuit 15 jours ou 50 commandes",
      spot_cta1: "Voir la page Resto Click complète",
      spot_cta2: "Télécharger Resto Click",

      /* Dedicated Resto Click Hero & Metrics (resto.html) */
      rc_hero_h1: 'Le logiciel complet pour <span class="accent-word-amber">Restaurants &amp; Cafés</span> — 100% hors-ligne',
      rc_m1: "Frais en plus pour KDS, QR & Serveurs",
      rc_m2: "Hors-ligne sur votre Wi-Fi local",
      rc_m3: "Jours ou 50 commandes — Essai gratuit",
      rc_m4: "Wilayas — Installation via AnyDesk",

      /* LAN Ecosystem (resto.html) */
      lan_eyebrow: "Écosystème complet sur votre Wi-Fi local",
      lan_h2: "Un seul PC connecte tous les écrans de votre salle gratuitement",
      lan_sub: "Zéro serveur cloud et zéro frais par appareil — dès l'ouverture de Resto Click sur la caisse, tous les postes communiquent en temps réel via WebSocket sur votre Wi-Fi.",
      lan_n1_t: "Caisse Principale",
      lan_n1_p: "Windows Desktop sécurisé Ed25519 + impression thermique 80mm",
      lan_n2_t: "Écran Cuisine KDS",
      lan_n2_p: "Tablette ou moniteur cuisine/bar avec alerte sonore & synthèse",
      lan_n3_t: "Menu QR sur Table",
      lan_n3_p: "Menu illustré trilingue + appel serveur depuis le mobile client",
      lan_n4_t: "Serveur & Livreur",
      lan_n4_p: "Prise de commande en salle & suivi encaissement livraison",
      lan_n5_t: "Écran de Retrait",
      lan_n5_p: "Affichage client des numéros en préparation & prêts (/pickup)",

      /* Resto Click ROI Calculator (resto.html) */
      rc_roi_title: "Simulateur d'économies pour votre restaurant",
      rc_roi_desc: "Sur la base d'un abonnement mensuel moyen du marché restauration (5 000 DA / mois par branche) :",
      rc_roi_br_lbl: "Nombre de branches / restaurants",
      rc_roi_yr_lbl: "Durée d'utilisation (années)",
      rc_roi_sub: "Coût des logiciels par abonnement",
      rc_roi_save: "Économie nette conservée dans votre trésorerie",
      rc_br_unit: "branche",
      rc_brs_unit: "branches",

      /* Resto Click Download & FAQ (resto.html) */
      rc_dl_h2: "Téléchargez Resto Click POS v1.0 gratuitement",
      rc_dl_sub: "Installateur autonome Windows 10/11 (64-bit) vérifié par SHA-256 — inclut 15 jours ou 50 commandes gratuites avec menu illustré prêt à tester.",
      rc_faq1_q: "L'écran cuisine KDS, le menu QR et l'app serveur fonctionnent-ils sans Internet ?",
      rc_faq1_a: "Oui à 100%. Tous les écrans et téléphones connectés (KDS, écran de retrait, serveurs, livreurs et menu QR) fonctionnent sur votre routeur Wi-Fi local sans Internet et sans frais par appareil.",
      rc_faq2_q: "Comment fonctionne le paiement en 2 fois (12 000 DA × 2) pour le Pack PRO à vie ?",
      rc_faq2_a: "Vous réglez 12 000 DA au démarrage et recevez immédiatement une clé temporaire (RC1T) de 30 jours ; au règlement des 12 000 DA restants, vous recevez votre clé perpétuelle à vie (RC1E) sans aucune coupure.",
      rc_faq3_q: "Le stock est-il déduit automatiquement selon les recettes des plats ?",
      rc_faq3_a: "Oui, vous définissez la fiche technique de chaque plat (grammes de viande, fromage, café...) et le stock est déduit automatiquement à chaque vente avec alertes FEFO et calcul du coût matières.",
      rc_faq4_q: "Est-il compatible avec les imprimantes thermiques 80mm en Algérie ?",
      rc_faq4_a: "Oui, compatible avec toutes les imprimantes thermiques 80mm (Xprinter, Epson, Rongta...) avec tickets bilingues AR/FR et routage automatique cuisine/bar par poste.",
      rc_faq5_q: "Comment tester gratuitement ? Faut-il une carte bancaire ?",
      rc_faq5_a: "Aucune carte ni inscription requise. Téléchargez simplement l'installateur ci-dessus pour profiter de 15 jours ou 50 commandes gratuites avec toutes les fonctions actives.",
      rc_faq6_q: "Que se passe-t-il en cas de panne PC ou de changement de matériel ?",
      rc_faq6_a: "Resto Click génère des sauvegardes chiffrées (AES-256) et la licence PRO à vie inclut le 1er transfert de matériel offert en cas de panne après contact avec l'équipe DMS.",
      rc_cnt_h2: "Commandez Resto Click POS sur les 58 wilayas",
      rc_cnt_sub: "Choisissez votre pack et validez en 15 secondes pour ouvrir WhatsApp avec notre équipe — installation via AnyDesk et activation en 5 minutes.",

      /* Shared & Click Cash Dictionary (Clean, No Emojis) */
      hero_pill: "Nouveau v2.0 PRO • Portail Employés PIN + 8 Docs Officiels + Impression Éco",
      hero_lead: "Conçu sur mesure pour les commerces, grossistes et entreprises en Algérie. 100% hors-ligne avec chiffrement AES-256, portail de connexion sécurisé masquant vos bénéfices aux employés, et 8 documents officiels économisant 90% d'encre — licence à vie sans abonnement.",
      hero_cta_dl: "Télécharger Click Cash v2.0 PRO",
      hero_cta_order: "Commander via WhatsApp",
      trust_1: "Paiement unique à vie",
      trust_2: "100% Hors-ligne & AES-256",
      trust_3: "Arabe / Français instantané",
      trust_4: "Installation sur 58 wilayas",

      tab_portal: "Portail Sécurisé PIN",
      tab_pos: "Point de Vente POS",
      tab_stats: "Bilan & Bénéfices",
      tab_clients: "Clients & Créances",
      tab_suppliers: "Fournisseurs & Achats",
      stage_zoom: "Agrandir en HD",

      metric_1: "Wilayas couvertes — Installation",
      metric_2: "Hors-ligne sans coupure",
      metric_3: "Abonnement mensuel — À vie",
      metric_4: "Économie d'encre A4 / 80mm",

      feat_eyebrow: "Pensé pour la vitesse en caisse et la sécurité du gérant",
      feat_h2: "Tout pour piloter votre commerce avec une précision bancaire",
      feat_sub: "Une ingénierie logicielle alliant simplicité extrême pour les vendeurs et contrôle financier absolu pour le dirigeant.",
      bento_1_t: "Portail employés sécurisé + chiffrement AES-256",
      bento_1_p: "Au lancement ou au verrouillage (Ctrl+L), le portail PIN s'affiche sans jamais exposer vos bénéfices ni votre trésorerie. Base de données chiffrée SQLCipher avec sauvegardes automatiques chiffrées sur Telegram et en local.",
      tag_pin: "Connexion PIN rapide",
      tag_tg: "Backup Telegram auto",
      tag_roles: "Rôles & Permissions",
      bento_2_t: "Tableau exécutif & déclarations G50 (Admin)",
      bento_2_p: "Espace réservé au gérant affichant le bénéfice net réel, la répartition de trésorerie (Espèces / CIB / Crédit), le top produits, les alertes stock/dettes et les états G50 & État 104 en un clic.",
      tag_excel: "Export Excel / PDF",
      tag_profit: "Bénéfice net réel",
      bento_3_t: "Caisse ultra-rapide + Scanner smartphone QR",
      bento_3_p: "Servez jusqu'à 4 clients simultanément, utilisez les raccourcis F1/F3/F4 et transformez votre téléphone en lecteur code-barres sans fil par simple QR code.",
      tag_qr: "Scanner Mobile QR",
      tag_carts: "4 paniers simultanés",
      bento_4_t: "Stock intelligent, créances & multi-caisses",
      bento_4_p: "Suivi temps réel des quantités et dates d'expiration, gestion des crédits clients/fournisseurs avec relances WhatsApp, et séparation Comptoir / Banque / CCP.",
      tag_debts: "Créances & Dettes",
      tag_alerts: "Alertes péremption",
      bento_5_t: "Réseau local LAN + Mises à jour sécurisées",
      bento_5_p: "Connectez plusieurs postes de caisse en réseau local sans Internet, avec des mises à jour signées (.ccupd) qui préservent intégralement vos données.",
      tag_upd: "Mises à jour .ccupd",

      print_eyebrow: "Moteur d'impression suisse économiseur d'encre",
      print_h2: "8 documents officiels Vente & Achat avec 90% d'encre en moins",
      print_sub: "Mise en page noir et blanc ultra-nette optimisée laser et thermique, logo automatique en niveaux de gris, QR code de vérification, mentions fiscales (RC / NIF / NIS / AI), TVA 19%, timbre fiscal et montant en lettres.",
      docs_sales_h: "4 Documents de Vente Officiels",
      doc_s1: "Facture de vente",
      doc_s2: "Bon de livraison",
      doc_s3: "Devis commercial",
      doc_s4: "Facture proforma",
      docs_purch_h: "4 Documents d'Achat Officiels",
      doc_p1: "Facture d'achat",
      doc_p2: "Bon de réception",
      doc_p3: "Bon de commande",
      doc_p4: "Demande de prix",
      ptab_sale_a4: "Facture Vente A4",
      ptab_purch_a4: "Facture Achat A4",
      ptab_sale_80mm: "Ticket Thermique 80mm",
      print_zoom_hint: "Cliquez sur le document pour l'inspecter en résolution réelle",

      cmp_eyebrow: "100% Bilingue instantané",
      cmp_h2: "Glissez le curseur pour comparer Arabe et Français en direct",
      cmp_sub: "Aucun redémarrage requis — basculez entre l'interface Arabe (RTL) et Française (LTR) en une fraction de seconde selon l'employé ou le client.",

      price_eyebrow: "Transparence totale — Zéro frais cachés",
      price_h2: "Tarifs Click Cash — Payez une seule fois à vie",
      price_sub: "Testez notre simulateur ci-dessous et comparez Click Cash aux logiciels à abonnement mensuel.",
      roi_title: "Simulateur d'Économies Réelles (Click Cash)",
      roi_desc: "Sur la base d'un abonnement mensuel moyen du marché (3 500 DA / mois par poste de caisse) :",
      roi_pcs_lbl: "Nombre de caisses / PC",
      roi_years_lbl: "Durée d'utilisation (années)",
      roi_bar_sub: "Coût des logiciels par abonnement",
      roi_bar_cc_pro: "Click Cash PRO (paiement unique à vie)",
      roi_bar_cc_ent: "Click Cash Multi-Caisses (paiement unique)",
      roi_save_lbl: "Économie nette dans votre poche",
      roi_pc_unit: "PC",
      roi_pcs_unit: "PCs",
      roi_year_unit: "an",
      roi_years_unit: "ans",

      tier1_tag: "1 Poste — Toutes les fonctionnalités",
      tier1_name: "Pack Complet — Solo",
      tier1_desc: "Toutes les fonctions de Click Cash v2.0 PRO sans aucune restriction pour 1 PC.",
      tier2_badge: "Le plus populaire pour commerces & supérettes",
      tier2_tag: "Multi-postes en réseau local (LAN)",
      tier2_name: "Pack Multi-Caisses (LAN)",
      tier2_desc: "Connectez plusieurs caisses dans votre magasin à un tarif juste par poste ajouté.",
      tier3_tag: "Entreprises — App + Suivi VIP + Mises à jour",
      tier3_name: "Pack Gold — VIP",
      tier3_desc: "Sérénité totale : logiciel complet + suivi VIP 1 an + toutes les futures mises à jour majeures.",
      price_once: "Paiement unique à vie • Sans abonnement",
      price_extra_cashier: "+ 3 000 DA seulement par caisse supplémentaire • À vie",
      price_vip_sub: "15 000 app + 10 000 suivi & mises à jour (+ 3 000 / caisse)",
      t1_f1: "Licence officielle perpétuelle pour 1 poste (1 PC)",
      t1_f2: "Toutes les fonctions Caisse, Stock, Clients & Fournisseurs",
      t1_f3: "Portail employés sécurisé (PIN) + 8 documents officiels Vente/Achat",
      t1_f4: "Tableau exécutif gérant + déclarations G50 & État 104",
      t1_f5: "Scanner mobile QR + sauvegarde Telegram + installation initiale",
      t2_f1: "Poste principal 15 000 DA + chaque caisse supplémentaire 3 000 DA",
      t2_f2: "100% des fonctionnalités complètes sur tous les postes",
      t2_f3: "Synchronisation temps réel en réseau local LAN sans Internet",
      t2_f4: "Multi-trésorerie (Comptoir, Banque, CCP) & journal d'audit complet",
      t2_f5: "Configuration réseau LAN et formation à distance via AnyDesk",
      t3_f1: "Logiciel complet (15 000 DA) + 3 000 DA par caisse supplémentaire",
      t3_f2: "Suivi continu et support prioritaire VIP pendant 1 an complet",
      t3_f3: "Accès gratuit à toutes les futures versions majeures (dont v3.0)",
      t3_f4: "Importation Excel de votre catalogue & personnalisation facture offerts",
      t3_f5: "Accompagnement imprimantes thermiques & backup Telegram",
      btn_order_plan: "Choisir ce pack",
      btn_order_pro: "Commander Multi-Caisses",

      srv_eyebrow: "Agence DMS — Digital Management Solutions",
      srv_h2: "Bien plus qu'une caisse — votre partenaire digital",
      srv_sub: "Nous accompagnons les commerçants et entreprises algériennes de la conception logicielle au déploiement matériel.",
      srv1_t: "Logiciels sur mesure (ERP)",
      srv1_p: "Développement d'applications de gestion Desktop adaptées à votre secteur d'activité.",
      srv2_t: "Sites Web & E-Commerce",
      srv2_p: "Sites vitrines haut de gamme et boutiques en ligne rapides, optimisés mobile et SEO.",
      srv3_t: "Solutions Mobiles & Inventaire",
      srv3_p: "Applications compagnon pour inventaire rapide, commerciaux et scan sans fil.",
      srv4_t: "Matériel POS & Support 58 Wilayas",
      srv4_p: "Installation d'imprimantes thermiques, douchettes, tiroirs-caisses et réseaux locaux.",

      dl_eyebrow: "Centre de Téléchargement Officiel Vérifié",
      dl_h2: "Téléchargez les logiciels DMS officiels gratuitement",
      dl_sub: "Binaires autonomes pour Windows 10/11 (64-bit) — aucune dépendance externe requise, vérifiables par empreinte SHA-256.",
      dl_rec: "Recommandé • Retail",
      dl_port_badge: "Sans installation",
      dl_setup_t: "Click Cash v2.6 PRO — Setup Windows",
      dl_setup_p: "Installation guidée en 30 secondes avec raccourci bureau et configuration automatique de la base chiffrée.",
      dl_port_t: "Click Cash Portable — Archive ZIP",
      dl_port_p: "Décompressez et lancez depuis n'importe quel dossier ou clé USB — idéal pour un test immédiat.",
      copy_sha: "Copier SHA",
      copied_sha: "Copié",
      dl_setup_zip: "Alternative rapide Edge (Installateur .zip — 49.9 MB)",
      dl_guide_title: "Guide de téléchargement & installation sécurisée (Edge & Windows SmartScreen)",
      dl_rc_badge: "Nouveau • Restos",
      dl_rc_t: "Resto Click POS v1.0.4 — Setup Windows",
      dl_rc_p: "Installateur officiel sécurisé (Electron Fuses + Ed25519 + pare-feu LAN 3456 auto) avec essai gratuit 15 jours ou 50 commandes.",
      dl_rc_zip: "Alternative rapide Edge (Installateur .zip — 88.61 MB)",
      dl_guide_sub: "Nos versions Click Cash v2.0 PRO & Resto Click POS v1.0 étant récentes et indépendantes, votre navigateur ou Windows peut afficher un contrôle préventif :",
      dl_s1_t: "Dans Microsoft Edge / Chrome",
      dl_s1_p: "Si le message « n'est pas fréquemment téléchargé » apparaît : cliquez sur (•••) à côté du fichier → « Conserver » → « Afficher plus » → « Conserver quand même », ou utilisez le lien (.zip) ci-dessus.",
      dl_s2_t: "Au 1er lancement (SmartScreen)",
      dl_s2_p: "Si l'écran bleu « Windows a protégé votre ordinateur » apparaît : cliquez simplement sur « Informations complémentaires » puis « Exécuter quand même ».",
      dl_s3_t: "100% sain + Essai gratuit immédiat",
      dl_s3_p: "Binaire vérifiable par empreinte SHA-256 ci-dessus. Inclut 15 jours ou 50 opérations gratuites prêtes à tester.",

      rc_eyebrow: "2ème Application DMS — Nouveau v1.0 PRO",
      rc_h2: "Resto Click POS — Le logiciel complet pour Restaurants, Cafés & Fast-Food",
      rc_sub: "Conçu sur mesure pour les restaurants, pizzerias, cafés et fast-foods en Algérie. 100% hors-ligne sur votre réseau local avec écran cuisine (KDS), menu QR sur table, apps serveur & livreur, recettes/stock et paie — protégé par Ed25519 + DPAPI.",
      rc_cta_dl: "Télécharger Resto Click gratuitement",
      rc_cta_price: "Voir les tarifs & modalités",
      rc_t1: "Essai gratuit : 15 jours ou 50 commandes",
      rc_t2: "AR / FR / EN (دج ⇄ DA automatique)",
      rc_t3: "Mode Sombre Luxe + Clair Épuré",
      rc_t4: "KDS Cuisine + QR + Serveur + Livraison",
      rc_tab_pos_dark: "Caisse Tactile (Sombre)",
      rc_tab_pos_light: "Thème Clair",
      rc_tab_tables: "Plan de Salle & Tables",
      rc_tab_kds: "Écran Cuisine (KDS)",
      rc_tab_qr: "Menu QR Clients",
      rc_tab_reports: "Bénéfices & Rapports",
      rc_f1_t: "Caisse tactile ultra-rapide + Plan de salle interactif",
      rc_f1_p: "Gestion des zones (Salle, Terrasse, VIP), plan glisser-déposer, réservations, transfert/fusion de tables, partage d'addition, suppléments/tailles, menus Combo et impression thermique 80mm.",
      rc_tag_tables: "Plan de salle & résas",
      rc_tag_split: "Partage d'addition",
      rc_f2_t: "Écran Cuisine KDS + Menu QR + Serveur & Livreur sur LAN",
      rc_f2_p: "Connectez l'écran cuisine, l'écran de retrait client (/pickup), les téléphones serveurs, les livreurs et le menu QR sur table via votre Wi-Fi local sans Internet en temps réel.",
      rc_tag_qr: "Menu QR interactif",
      rc_tag_lan: "Serveur & Livreur LAN",
      rc_f3_t: "Stock intelligent par fiches recettes & FEFO",
      rc_f3_p: "Déduction automatique des ingrédients à chaque vente, préparations, inventaire et écarts, achats fournisseurs et alertes de péremption.",
      rc_tag_recipes: "Déduction par recettes",
      rc_f4_t: "Planning hebdomadaire, paie & avances",
      rc_f4_p: "Planning des équipes, pointage arrivée/départ, avances sur salaire, primes, retenues et règlement mensuel net depuis la caisse.",
      rc_tag_roster: "Planning équipes",
      rc_tag_payroll: "Paie & avances",
      rc_f5_t: "Sécurité DMS avancée + Bénéfice net réel",
      rc_f5_p: "Signature Ed25519 + DPAPI + Electron Fuses, rapports X/Z, bénéfice net réel après charges et coût matières, exports PDF/Excel et sauvegardes chiffrées AES-256.",
      rc_price_eyebrow: "Plan de paiement & Packs Resto Click POS",
      rc_price_h2: "Choisissez le pack idéal pour votre restaurant — activation immédiate",
      rc_price_sub: "Testez gratuitement pendant 15 jours ou 50 commandes payées, puis activez instantanément par BaridiMob, CCP ou espèces sans aucune perte de données.",
      rc_t1_tag: "Abonnement flexible annuel (ou mensuel)",
      rc_t1_name: "Pack Annuel — Flexible",
      rc_t1_desc: "Idéal pour les nouveaux cafés et fast-foods souhaitant démarrer avec un budget léger.",
      rc_t1_sub: "Par an (ou 1 800 DA / mois) • Clé temporaire RC1T",
      rc_t1_f1: "Toutes les fonctions Resto Click POS sans aucune limite pendant l'abonnement",
      rc_t1_f2: "Écran cuisine KDS + Menu QR + Serveur & Livreur sur LAN",
      rc_t1_f3: "Stock par recettes, caisses X/Z, paie et exports PDF / Excel",
      rc_t1_f4: "Support technique et mises à jour inclus pendant toute la période",
      rc_t1_f5: "Passage vers la licence à vie possible à tout moment en réglant la différence",
      rc_t2_badge: "Le plus populaire — Offre de lancement",
      rc_t2_tag: "Paiement unique à vie (1 poste principal)",
      rc_t2_name: "Pack Restaurant Complet — PRO",
      rc_t2_desc: "Possédez votre logiciel à vie sans aucun abonnement mensuel avec appareils LAN illimités dans la salle.",
      rc_t2_sub: "Paiement unique à vie • Clé perpétuelle RC1E (0 abonnement)",
      rc_t2_f1: "Licence officielle perpétuelle à vie pour le poste principal (v1.x)",
      rc_t2_f2: "Écrans KDS, smartphones serveurs et menus QR illimités sur le réseau local",
      rc_t2_f3: "Tous les modules : Tables, Recettes/Stock, Fournisseurs, Paie & Bénéfices",
      rc_t2_f4: "Installation & configuration imprimante thermique à distance via AnyDesk offerte",
      rc_t2_f5: "Mises à jour v1.x offertes + 1er transfert matériel offert en cas de panne",
      rc_btn_order_pro: "Commander le Pack PRO à vie",
      rc_t3_tag: "Chaînes de restaurants & cuisines centrales",
      rc_t3_name: "Pack Multi-Branches — Enterprise",
      rc_t3_desc: "Solution complète pour plusieurs établissements avec synchronisation et support prioritaire VIP.",
      rc_t3_sub: "2 licences perpétuelles à vie (+ 8 000 DA par branche supplémentaire)",
      rc_t3_f1: "2 licences perpétuelles (RC1E) incluses + 8 000 DA / branche en plus",
      rc_t3_f2: "Module synchronisation multi-branches, transferts stock & rapports consolidés",
      rc_t3_f3: "Saisie de votre menu, fiches recettes et configuration imprimantes offertes",
      rc_t3_f4: "Support VIP prioritaire + formation complète de votre équipe à distance",
      rc_t3_f5: "Tarif préférentiel garanti lors des futures mises à niveau majeures v2.0",
      rc_inst_title: "Facilité de paiement en 2 fois (Pack PRO à vie)",
      rc_inst_desc: "Démarrez avec 12 000 DA aujourd'hui (clé temporaire RC1T de 30 jours), puis réglez les 12 000 DA restants pour recevoir votre clé définitive à vie RC1E sans interruption.",
      rc_inst_btn: "Demander le paiement en 2 fois",
      pay_baridi: "BaridiMob (Virement instantané)",
      pay_ccp: "CCP (Algérie Poste)",
      pay_cash: "Espèces à l'installation",
      pay_fast: "Activation en 5 min — WhatsApp 0772566016",
      opt_rc_pro: "Resto Click PRO à vie — 22 000 DA (Offre lancement)",
      opt_rc_inst: "Resto Click PRO en 2 fois — 12 000 DA × 2",
      opt_rc_annual: "Resto Click Annuel — 15 000 DA / an (ou 1 800 DA / mois)",
      opt_rc_ent: "Resto Click Multi-Branches Enterprise — 42 000 DA",

      faq_eyebrow: "Questions Fréquentes",
      faq_h2: "Des réponses claires avant de démarrer",
      faq1_q: "Click Cash fonctionne-t-il totalement sans Internet ?",
      faq1_a: "Oui, à 100%. Le logiciel tourne en local sur votre PC à vitesse instantanée et ne dépend d'aucune connexion. Internet est uniquement optionnel pour la sauvegarde automatique Telegram.",
      faq2_q: "Comment protéger mes bénéfices et ma trésorerie face aux employés ?",
      faq2_a: "Dans la v2.0 PRO, l'application démarre sur un portail sécurisé par code PIN sans afficher aucune donnée financière. Chaque caissier accède uniquement à la vente, tandis que les bénéfices, bilans et remises sont réservés à l'administrateur.",
      faq3_q: "Y a-t-il un abonnement mensuel ou annuel après l'achat ?",
      faq3_a: "Jamais. Vous réglez la licence une seule fois et elle vous appartient à vie, sans renouvellement ni frais cachés.",
      faq4_q: "Est-il compatible avec les imprimantes thermiques et douchettes en Algérie ?",
      faq4_a: "Oui, compatible avec toutes les imprimantes thermiques 80mm (Xprinter, Epson, Rongta...), laser/jet d'encre A4 (HP, Canon, Epson...) et tous les lecteurs code-barres USB/sans fil, plus le scan QR via smartphone.",
      faq5_q: "Que deviennent mes données en cas de panne PC ou de formatage ?",
      faq5_a: "Click Cash génère des sauvegardes chiffrées automatiques et peut envoyer chaque jour votre copie sécurisée directement sur votre Telegram personnel pour une restauration complète en moins d'une minute.",
      faq6_q: "Resto Click POS (KDS Cuisine, Menu QR & Serveurs) fonctionne-t-il aussi sans Internet ?",
      faq6_a: "Oui à 100% ! Tous les écrans connectés (cuisine KDS, écran retrait client, smartphones serveurs/livreurs et menu QR sur table) fonctionnent sur votre Wi-Fi local sans Internet et sans frais par appareil, avec essai gratuit 15 jours ou 50 commandes et paiement BaridiMob, CCP ou 2 tranches (12 000 DA × 2).",

      cnt_eyebrow: "Commander votre licence ou démo gratuite",
      cnt_h2: "Contactez l'équipe DMS partout sur les 58 wilayas",
      cnt_sub: "Remplissez ce formulaire en 15 secondes pour lancer directement une discussion WhatsApp avec notre équipe.",
      cnt_card_h: "Support direct et réactif",
      cnt_card_p: "Notre équipe vous accompagne pour choisir votre pack, installer à distance via AnyDesk et former vos équipes.",
      cnt_lbl_phone: "Téléphone & WhatsApp",
      cnt_lbl_email: "Email professionnel",
      cnt_lbl_area: "Couverture",

      f_name: "Nom complet ou nom du commerce / restaurant *",
      f_name_ph: "Ex : Resto El Bahia / Cosmétique El Nour",
      f_phone: "Numéro de téléphone *",
      f_wilaya: "Wilaya (58 wilayas)",
      f_plan: "Pack ou service souhaité",
      opt_pro: "Click Cash Multi-Caisses — 15 000 DA + 3 000 DA / caisse",
      opt_starter: "Click Cash Solo — 15 000 DA (1 PC)",
      opt_ent: "Click Cash Gold VIP — 25 000 DA (App + Suivi & Mises à jour)",
      opt_custom: "Logiciel sur mesure / Site Web (DMS)",
      f_notes: "Notes complémentaires (optionnel)",
      f_notes_ph: "Secteur d'activité, nombre de postes ou question...",
      f_submit: "Envoyer la demande sur WhatsApp",
      form_err: "Veuillez renseigner votre nom et votre numéro de téléphone.",
      footer_copy: "© 2026 DMS — Digital Management Solutions • Click Cash v2.0 PRO & Resto Click POS v1.0. Tous droits réservés."
    }
  };

  /* ==================== STATE ==================== */
  const STOCKPRO_STAGE_SCREENS = {
  posDark: {
    src: "assets/stockpro-pos-dark-ar.jpg",
    url: "stockpro-atelier://pos/atelier-dark",
    title_ar: "كاشير الألبسة والمقاسات — الوضع الليلي الداكن",
    title_fr: "Caisse Prêt-à-Porter & Tailles — Mode Sombre Atelier",
    alt_ar: "واجهة الكاشير السريعة بالوضع الداكن في StockPro Atelier",
    alt_fr: "Interface caisse rapide en mode sombre dans StockPro Atelier"
  },
  posAr: {
    src: "assets/stockpro-pos-ar.jpg",
    url: "stockpro-atelier://pos/boutique-rtl",
    title_ar: "واجهة البيع السريعة بالباركود ومصفوفة الألوان والمقاسات",
    title_fr: "Encaissement rapide par code-barres & matrice tailles/couleurs",
    alt_ar: "شاشة نقاط البيع باللغة العربية في StockPro Atelier",
    alt_fr: "Écran point de vente arabe dans StockPro Atelier"
  },
  posFr: {
    src: "assets/stockpro-pos-fr.jpg",
    url: "stockpro-atelier://pos/boutique-fr",
    title_ar: "الوضع الفرنسي الكامل LTR للفواتير واحتساب الأرباح",
    title_fr: "Interface Française complète LTR — Ventes & Facturation",
    alt_ar: "الواجهة الفرنسية في StockPro Atelier",
    alt_fr: "Interface française complète de StockPro Atelier"
  },
  inventory: {
    src: "assets/stockpro-inventory-ar.jpg",
    url: "stockpro-atelier://inventory/matrix-purchases",
    title_ar: "مخزون المقاسات والألوان وإدخال فواتير الشراء بضغطة",
    title_fr: "Stock Tailles & Couleurs + Saisie rapide des achats",
    alt_ar: "إدارة مخزون الملابس والمقاسات والألوان في StockPro Atelier",
    alt_fr: "Gestion des stocks vêtements, tailles et couleurs StockPro"
  },
  orders: {
    src: "assets/stockpro-orders-ar.jpg",
    url: "stockpro-atelier://orders/cod-58-wilayas",
    title_ar: "توصيل 58 ولاية (COD) + طلبات التفصيل والتعديلات",
    title_fr: "Livraisons COD 58 Wilayas & Retouches sur mesure",
    alt_ar: "متابعة طلبات التوصيل والخياطة في StockPro Atelier",
    alt_fr: "Suivi livraisons 58 wilayas et retouches StockPro Atelier"
  },
  hr: {
    src: "assets/stockpro-hr-ar.jpg",
    url: "stockpro-atelier://hr/payroll-team",
    title_ar: "الموارد البشرية، العمولات والرواتب الشهرية للفريق",
    title_fr: "Ressources Humaines, Commissions & Paie mensuelle",
    alt_ar: "إدارة الموظفين والرواتب في StockPro Atelier",
    alt_fr: "Gestion RH et salaires dans StockPro Atelier"
  },
  reports: {
    src: "assets/stockpro-reports-ar.jpg",
    url: "stockpro-atelier://reports/atelier-analytics",
    title_ar: "التقارير المالية والأرباح الصافية + مزامنة الفروع .spsync",
    title_fr: "Rapports financiers, bénéfices nets & Sync .spsync",
    alt_ar: "لوحة الأرباح والتقارير في StockPro Atelier",
    alt_fr: "Tableau analytique et bénéfices nets StockPro Atelier"
  }
};

Object.assign(I18N.ar, {
  page_title: "DMS Solutions — Click Cash v2.0 PRO، Resto Click POS v1.0 & StockPro Atelier v5.3 | برامج الكاشير والمحلات في الجزائر",
  nav_stockpro: "StockPro",
  nav_sp_media: "الفيديو والصور",
  gw_eyebrow: "ثلاثة أنظمة احترافية في باقة DMS Solutions الجزائر",
  gw_title: "ثلاث برامج جزائرية متخصصة. اختر الأنسب لنشاطك.",
  gw_sub: "Click Cash للسوبرماركت والتجزئة، Resto Click للمطاعم والمقاهي، و StockPro Atelier لمحلات الألبسة والأحذية والبوتيكات — بدون إنترنت وبدون اشتراك شهري.",
  gw_c3_badge: "جديد v5.3",
  gw_c3_title: "StockPro Atelier",
  gw_c3_desc: "لمحلات الألبسة، الأحذية، العبايات والبوتيكات",
  gw_c3_f1: "مصفوفة مقاسات وألوان ذكية + إدخال فواتير شراء سريع",
  gw_c3_f2: "تصدير Yalidine / ZR Express + موارد بشرية + مزامنة فروع",
  gw_c3_f3: "رخصة Solo بـ 15,000 دج مدى الحياة + تجربة 15 يوم / 50 عملية",
  gw_c3_price_tag: "ابتداءً من 15,000 دج مدى الحياة",
  gw_c3_cta: "استكشف StockPro Atelier ←",
  gw_compare_sub: "قارن بين Click Cash (السوبرماركت والتجزئة) و Resto Click (المطاعم والمقاهي) و StockPro Atelier (محلات الألبسة والأحذية).",
  dec_3_title: "اختر StockPro Atelier إذا كنت تدير:",
  dec_3_1: "بوتيك ألبسة جاهزة، عبايات، ملابس أطفال أو رياضية",
  dec_3_2: "محل أحذية وإكسسوارات يعتمد على المقاسات والألوان",
  dec_3_3: "نشاط بيع عبر الإنستغرام مع توصيل COD لـ 58 ولاية",
  dec_3_4: "محلات بفروع متعددة تحتاج مزامنة .spsync ورواتب عمال",
  dec_3_cta: "الانتقال إلى صفحة StockPro Atelier ←",
  spot_sp_badge: "جديد عائلة DMS • لمحلات الملابس والأحذية",
  spot_sp_title: "تدير بوتيك ملابس أو محل أحذية؟ تعرّف على StockPro Atelier v5.3",
  spot_sp_sub: "واجهة فاخرة تحسب كل مقاس ولون بدقة، تُسرّع إدخال فواتير الشراء، تدير التوصيل لـ 58 ولاية (Yalidine / ZR Express) ورواتب الموظفين وتقرير واتساب بنفس تسعيرة Click Cash (15,000 دج مدى الحياة).",
  spot_sp_b1: "مصفوفة S / M / L / XL والألوان + عدّاد النقود الجزائرية + تقارير واتساب",
  spot_sp_b2: "تصدير طرود Yalidine/ZR Express + Stop-Desk + إيصال هدايا",
  spot_sp_b3: "حماية ECDSA P-256 + خزنة AES-256 + 24 اختبار جودة أوتوماتيكي",
  spot_sp_btn1: "تصفح صفحة StockPro v5.3 والفيديو ←",
  spot_sp_btn2: "الباقات والأسعار (15,000 دج)",
  dl_card_sp_title: "StockPro Atelier v5.3.5",
  dl_card_sp_sub: "لمحلات الملابس، الأحذية، العبايات، التفصيل وتصدير Yalidine/ZR Express لـ 58 ولاية",
  dl_btn_sp: "تحميل مثبّت StockPro v5.3.5 (.exe)",
  dl_portable_sp_btn: "تحميل النسخة المحمولة StockPro Portable (.zip)",
  plan_grp_sp: "StockPro Atelier v5.3 — محلات الألبسة والأحذية",
  plan_sp_solo: "StockPro Solo (جهاز واحد — 15,000 دج مدى الحياة)",
  plan_sp_lan: "StockPro LAN متعدد الكاشيرات (15,000 + 3,000 دج/جهاز إضافي)",
  plan_sp_vip: "StockPro Enterprise VIP الفروع والمزامنة (25,000 دج)",

  sp_page_title: "StockPro Atelier v5.3.5 — برنامج إدارة محلات الملابس والأحذية في الجزائر | DMS",
  sp_nav_features: "المزايا",
  sp_nav_screens: "الشاشات",
  sp_nav_media: "الفيديو",
  sp_nav_pricing: "الأسعار",
  sp_nav_download: "التحميل",
  sp_eyebrow: "النظام المتكامل لمحلات الملابس والبوتيكات • v5.3.5",
  sp_hero_h1: "نظام الكاشير الأذكى <span>لمحلات الألبسة والأحذية</span> في الجزائر.",
  sp_hero_sub: "أدِر مصفوفة المقاسات والألوان، فواتير الشراء السريعة، تصدير طرود Yalidine و ZR Express لـ 58 ولاية، عدّاد النقود وتقارير واتساب مع حماية ECDSA وخزنة AES-256 — بنفس تسعيرة Click Cash (15,000 دج مدى الحياة).",
  sp_hero_cta1: "تحميل النسخة التجريبية (15 يوم / 50 عملية)",
  sp_hero_cta2: "شاهد الفيديو الترويجي",
  sp_hero_cta3: "تفعيل عبر واتساب ←",
  sp_trust_1: "مصفوفة مقاسات وألوان كاملة",
  sp_trust_2: "تصدير Yalidine / ZR Express",
  sp_trust_3: "نفس تسعيرة Click Cash",
  sp_trust_4: "يعمل بدون إنترنت 100%",
  sp_stage_posDark: "كاشير داكن",
  sp_stage_posAr: "نقطة البيع AR",
  sp_stage_posFr: "واجهة فرنسية FR",
  sp_stage_inventory: "المقاسات والشراء",
  sp_stage_orders: "التوصيل 58 ولاية",
  sp_stage_hr: "الموارد البشرية",
  sp_stage_reports: "الأرباح والتقارير",
  sp_zoom_btn: "تكبير الشاشة ⤢",
  sp_m1_num: "15,000 دج",
  sp_m1_lbl: "ترخيص Solo مدى الحياة (مطابق لـ Click Cash)",
  sp_m2_num: "58 ولاية",
  sp_m2_lbl: "تصدير Yalidine / ZR Express وStop-Desk والتفصيل",
  sp_m3_num: "15 يوم / 50 بيع",
  sp_m3_lbl: "تجربة مجانية كاملة بدون إنترنت وبدون بطاقة",
  sp_m4_num: "AES-256",
  sp_m4_lbl: "خزنة تشفير محلية + توقيع ECDSA P-256",
  sp_wn_eyebrow: "جديد الإصدار v5.3.5 • ترقية شاملة",
  sp_wn_title: "ترقية هندسية متكاملة لأصحاب البوتيكات وتجار التوصيل.",
  sp_wn_sub: "أبرز التطويرات الجديدة التي أضيفت في إصدار v5.3.5 وتم التحقق منها بـ 24 مجموعة اختبار أوتوماتيكية.",
  sp_wn1_h: "تصدير Yalidine & ZR Express & Maystro",
  sp_wn1_p: "تصدير مباشر للطرود بصيغة CSV الجاهزة للرفع، مع حقل البلدية، Stop-Desk / Domicile وتحديث جماعي لحالات الطرود.",
  sp_wn2_h: "عدّاد النقود الجزائرية وتقرير واتساب",
  sp_wn2_p: "عدّاد أوراق نقدية (2000 إلى 50 دج) عند إغلاق الوردية + إرسال ملخص المبيعات اليومي وZ-Report بنقرة واحدة لصاحب المحل.",
  sp_wn3_h: "ربحية العلامات والمواسم وتصفية الراكد",
  sp_wn3_p: "تقارير هامش الربح حسب العلامة التجارية والموسم والفئة، مع زر إنشاء عرض تصفية (-20%) للمخزون الراكد بضغطة واحدة.",
  sp_wn4_h: "إيصال هدايا، نسخ موديل وجرد جزئي آمن",
  sp_wn4_p: "طباعة إيصال هدية بدون أسعار، نسخ موديل بمقاساته (Clone)، جرد جزئي لا يصفّر الأصناف الأخرى، وحماية كاملة للـ LAN.",
  sp_cmp_eyebrow: "ثلاثي اللغات • مظهر داكن ونهاري",
  sp_cmp_h2: "اسحب المؤشر لمقارنة الواجهة العربية الداكنة والفرنسية النهارية",
  sp_cmp_sub: "تبديل فوري بنقرة واحدة بين العربية (RTL) والفرنسية (LTR) والإنجليزية مع تحويل العملة دج ⇄ DA تلقائياً.",
  sp_media_eyebrow: "العرض الترويجي والمواد التسويقية",
  sp_media_title: "شاهد StockPro Atelier أثناء العمل — وحمّل صور الإعلانات.",
  sp_media_sub: "فيديو تعريفي بدقة 1080p HD وملصقات إعلانية عالية الدقة جاهزة لمتجرك أو للتسويق عبر فيسبوك، إنستغرام وواتساب.",
  sp_vid_title: "الفيديو الترويجي الرسمي — StockPro Atelier v5.3",
  sp_vid_desc: "دقة Full HD • يستعرض الكاشير، المقاسات، التوصيل والرواتب",
  sp_vid_dl: "تحميل الفيديو (.mp4)",
  sp_p1_title: "بانر ويب وإعلان عرضي (1200×630)",
  sp_p1_desc: "مثالي لروابط الواتساب، غلاف الفيسبوك وموقع المتجر.",
  sp_p2_title: "منشور إنستغرام وفيسبوك مربع (1080×1080)",
  sp_p2_desc: "تصميم تجاري واضح يبرز التسعيرة 15,000 دج والتجربة المجانية.",
  sp_p3_title: "ستوري وريلز تيك توك وواتساب (1080×1920)",
  sp_p3_desc: "مقاس عمودي جاهز لحالات واتساب وإعلانات الستوري الممولة.",
  sp_poster_zoom: "معاينة",
  sp_poster_dl: "تحميل الصورة",
  sp_lan_eyebrow: "تعدد الأجهزة والفروع",
  sp_lan_title: "كاشيرات متعددة عبر Wi-Fi ومزامنة فروع بدون اشتراك سحابي.",
  sp_lan_sub: "اربط بائعي الصالة والكاشير عبر Wi-Fi المحلي فورياً، وتبادل المخزون والمبيعات بين الفروع بملفات .spsync المشفرة.",
  sp_lan_c1_h: "الجهاز الرئيسي (Master PC)",
  sp_lan_c1_p: "يدير قاعدة البيانات المشفرة AES-256 ومفاتيح الربط والفروع — شامل في رخصة 15,000 دج.",
  sp_lan_c2_h: "أجهزة الكاشير الإضافية (LAN POS)",
  sp_lan_c2_p: "أضف كاشير أو تابلت في المحل عبر Wi-Fi لإدخال المبيعات والجرد بـ 3,000 دج فقط للجهاز مدى الحياة.",
  sp_lan_c3_h: "مزامنة الفروع الآمنة (.spsync)",
  sp_lan_c3_p: "انقل التعديلات والسلع بين فرعين أو أكثر عبر ملفات مشفرة بضغطة زر — ضمن باقة VIP (25,000 دج).",
  sp_feat_eyebrow: "مصمم خصيصاً لطبيعة محلات الألبسة",
  sp_feat_title: "كل ما يحتاجه صاحب البوتيك في نافذة واحدة سريعة.",
  sp_feat_sub: "ودّع برامج السوبرماركت الجامدة — StockPro يفهم المقاس، اللون، الموسم، التفصيل والتوصيل.",
  sp_f1_h: "مصفوفة المقاسات والألوان الفورية",
  sp_f1_p: "اختر الموديل ثم حدد S/M/L/XL أو المقاسات الرقمية 36–46 واللون والكمية بلمسة واحدة في الكاشير والجرد.",
  sp_f2_h: "إدخال سريع لفواتير الشراء والموردين",
  sp_f2_p: "أدخل شحنة ملابس كاملة بمختلف مقاساتها في جدول موحد سريع يحسب التكلفة والربح المتوقع تلقائياً.",
  sp_f3_h: "إدارة توصيل 58 ولاية (COD) والتفصيل",
  sp_f3_p: "تتبع الطرود المرسلة، البلدية، Stop-Desk/Domicile، تصدير Yalidine/ZR Express/Maystro، وبطاقة مقاسات الخياطة.",
  sp_f4_h: "الموارد البشرية، السلف والرواتب",
  sp_f4_p: "جدول موظفين متكامل مع سجل الحضور بالباركود، العمولات، السلف مع ترحيل الفائض تلقائياً وطباعة كشف الراتب.",
  sp_f5_h: "طابعات الباركود الحرارية وتذاكر 80mm / 58mm",
  sp_f5_p: "صمّم واطبع ملصقات باركود الألبسة بمقاس القطعة وسعرها واسم المحل + وصل بيع وإيصال هدايا بالعربية أو الفرنسية.",
  sp_f6_h: "ثلاثي اللغات + Electron Fuses + خزنة تشفير",
  sp_f6_p: "تبديل فوري بين العربية (RTL)، الفرنسية (LTR) والإنجليزية مع تجميد الكود ضد التعديل وقفل بيانات المبيعات.",
  sp_roi_eyebrow: "نفس تسعيرة Click Cash الشفافة",
  sp_roi_title: "تُدفع مرة واحدة — وبدون أي اشتراك شهري أو سنوي.",
  sp_roi_sub: "احسب تكلفة محلك الدقيقة وقارنها بالاشتراكات السحابية الشهرية.",
  sp_roi_lbl1: "عدد نقاط البيع / الحواسيب",
  sp_roi_lbl2: "عدد سنوات التشغيل",
  sp_roi_unit_pcs: "أجهزة",
  sp_roi_unit_pc: "جهاز",
  sp_roi_unit_yrs: "سنوات",
  sp_roi_unit_yr: "سنة",
  sp_roi_res_lbl: "تكلفة التوفير مقارنة بالاشتراكات السحابية:",
  sp_roi_res_note: "متوسط اشتراك سحابي (~3,000 دج/جهاز شهرياً)",
  sp_p_solo_name: "الباقة الفردية (Solo PC)",
  sp_p_solo_price: "15,000 دج",
  sp_p_solo_once: "تدفع مرة واحدة مدى الحياة • لجهاز واحد",
  sp_p_solo_1: "تفعيل ECDSA P-256 دائم مرتبط بالمحل",
  sp_p_solo_2: "كاشير الألبسة، المقاسات والألوان، الشراء السريع",
  sp_p_solo_3: "توصيل 58 ولاية (Yalidine/ZR) + الموارد البشرية",
  sp_p_solo_4: "طباعة الباركود الحراري، إيصال الهدايا وتذاكر AR/FR",
  sp_p_solo_btn: "اطلب باقة Solo (15,000 دج)",
  sp_p_lan_tag: "الأكثر طلباً للمحلات",
  sp_p_lan_name: "الشبكة المحلية — LAN Multi-POS",
  sp_p_lan_price: "15,000 دج",
  sp_p_lan_once: "+ 3,000 دج لكل كاشير/جهاز إضافي مدى الحياة",
  sp_p_lan_1: "كل مميزات الباقة الفردية Solo بالكامل",
  sp_p_lan_2: "جسر شبكة LAN Wi-Fi فوري لعدة كاشيرات",
  sp_p_lan_3: "سحب المخزون والجرد من الهاتف أو التابلت داخل المحل",
  sp_p_lan_4: "مراقبة فورية للمداخيل وحركة البائعين وتقارير واتساب",
  sp_p_lan_btn: "اطلب باقة LAN للمحل",
  sp_p_vip_name: "باقة الفروع والمؤسسات VIP",
  sp_p_vip_price: "25,000 دج",
  sp_p_vip_once: "15,000 دج التطبيق + 10,000 دج مزامنة الفروع والتحديثات VIP",
  sp_p_vip_1: "مزامنة الفروع المشفرة .spsync بدون خادم خارجي",
  sp_p_vip_2: "أولوية في التحديثات والميزات المستقبلية",
  sp_p_vip_3: "مساعدة وتثبيت عن بُعد وتصميم قالب تذكرة المحل",
  sp_p_vip_4: "مثالية لسلاسل البوتيكات وتجار الجملة-التجزئة",
  sp_p_vip_btn: "اطلب باقة Enterprise VIP",
  sp_dl_eyebrow: "التحميل المباشر والتحقق الرقمي",
  sp_dl_title: "جرّب StockPro Atelier v5.3 مجاناً الآن على Windows.",
  sp_dl_sub: "15 يوماً و50 عملية بيع كاملة لتجربة كل شاشات المحل — ملفات رسمية مرفوعة على خوادم GitHub.",
  sp_dl_exe_h: "المثبت الرسمي — Windows Setup (.exe)",
  sp_dl_exe_p: "أسهل طريقة للتثبيت: معالج تنصيب تلقائي مع اختصار سطح المكتب وتفعيل التحديثات الآمنة.",
  sp_dl_exe_btn: "تحميل StockPro-Setup-5.3.5.exe",
  sp_dl_zip_btn: "تحميل مضغوط (.zip)",
  sp_dl_port_h: "النسخة المحمولة — Portable (.zip)",
  sp_dl_port_p: "تشتغل مباشرة بعد فك الضغط دون تثبيت — مثالية للتجربة على مفتاح USB أو أي حاسوب.",
  sp_dl_port_btn: "تحميل StockPro-v5.3.5-Portable.zip",
  sp_faq_eyebrow: "أسئلة شائعة قبل الشراء",
  sp_faq_title: "إجابات واضحة لأصحاب محلات الملابس.",
  sp_q1: "هل يحتاج StockPro Atelier إلى إنترنت دائم أو اشتراك شهري؟",
  sp_a1: "لا إطلاقاً. البرنامج يشتغل 100% محلياً على حاسوبك مع قاعدة بيانات مشفرة، وتدفع ثمن الرخصة مرة واحدة فقط (15,000 دج لـ Solo) دون أي رسوم شهرية أو سنوية.",
  sp_q2: "كيف تشتغل التجربة المجانية وماذا يحدث بعد انتهائها؟",
  sp_a2: "تحصل تلقائياً على 15 يوماً أو 50 عملية بيع لتجربة كل الميزات بحرية. عند الرغبة في التفعيل الدائم ترسل لنا معرّف الجهاز (Device ID) الظاهر في الشاشة ونرسل لك ملف أو مفتاح التفعيل فوراً دون ضياع أي بيانات.",
  sp_q3: "هل يقرأ قارئ الباركود ويطبع ملصقات المقاسات والألوان؟",
  sp_a3: "نعم، متوافق مع جميع قارئات الباركود USB والبلوتوث وطابعات الملصقات الحرارية (توليد باركود تلقائي باسم المحل والموديل والمقاس والسعر) وطابعات الوصل 80mm / 58mm.",
  sp_q4: "هل يمكن ربط أكثر من محل أو مستودع؟",
  sp_a4: "نعم: داخل نفس المحل تربط الكاشيرات عبر Wi-Fi المحلي (3,000 دج لكل جهاز إضافي)، وبين الفروع البعيدة تتيح باقة VIP (25,000 دج) تبادل ملفات مزامنة .spsync المشفرة بضغطة زر.",
  sp_order_eyebrow: "تفعيل سريع عبر واتساب (58 ولاية)",
  sp_order_title: "احصل على ترخيصك الدائم خلال دقائق.",
  sp_order_sub: "الدفع متاح عبر BaridiMob، CCP أو يداً بيد — التفعيل يتم عن بُعد برقم معرّف جهازك فوراً بعد التأكيد.",
  brand_sub: "Click Cash • Resto • StockPro • BF Print",
  gw_pill: "شركة DMS للحلول البرمجية • 3 أنظمة متخصّصة 100% أوفلاين (58 ولاية)",
  gw_lead: "اختر النظام المصمّم خصيصاً لنشاطك — السوبرماركت، المطاعم والمقاهي، أو محلات الملابس والأحذية — بدون اشتراكات سحابية ومع تجربة مجانية 15 يوماً أو 50 عملية.",
  hero_h1: "برمجيات <span class=\"accent-word\">DMS</span> الجزائرية لإدارة محلك، مطعمك أو متجر ملابسك بدقة احترافية",
  footer_copy: "© 2026 DMS — Digital Management Solutions • Click Cash v2.6 PRO • Resto Click v1.0.4 • StockPro v5.3.5 • BF Print PRO v5.1.0. جميع الحقوق محفوظة.",
  dl_sp_badge: "جديد v5.3 • ألبسة وبوتيكات",
  dl_sp_zip: "بديل سريع لمتصفح Edge (المثبّت مضغوطاً .zip)",
  dl_guide_sub: "لأن إصدارات Click Cash v2.0 PRO و Resto Click POS v1.0 و StockPro Atelier v5.3.5 جديدة ومستقلة، قد يعرض المتصفح أو Windows رسالة تحقق احترازية — اتبع هذه الخطوات البسيطة:",
  sp_dl_exe_badge: "الموصى به للتثبيت • Windows 10/11",
  sp_dl_port_badge: "بدون تثبيت • USB",

  /* Flagship Edition — Compatibility, Finder, Matrix, Journey, Footer & Dock */
  compat_label: "متوافق 100% مع عتاد السوق الجزائري وشركات التوصيل",
  compat_1: "Xprinter • Epson • Rongta (80mm / 58mm)",
  compat_2: "طابعات الباركود وقارئات USB / Bluetooth",
  compat_3: "أدراج نقدية RJ11 وشاشة زبون ثنائية",
  compat_4: "تصدير Yalidine • ZR Express • Maystro",
  compat_5: "Windows 10/11 • تشفير AES-256 + ECDSA",
  finder_eyebrow: "مستشار DMS الذكي",
  finder_title: "اعرف نظامك المناسب وتكلفته الدقيقة في 15 ثانية",
  finder_sub: "اختر طبيعة نشاطك وعدد أجهزتك ليحسب لك المستشار الباقة الأنسب بدون أي تكاليف زائدة.",
  finder_q1: "ما هي طبيعة نشاطك التجاري؟",
  finder_b_retail: "محل / سوبرماركت / جملة",
  finder_b_resto: "مطعم / مقهى / فاست فود",
  finder_b_apparel: "ألبسة / أحذية / بوتيك",
  finder_q2: "كم عدد نقاط البيع أو الفروع؟",
  finder_s_solo: "حاسوب واحد (Solo)",
  finder_s_lan: "2–3 كاشيرات (LAN)",
  finder_s_vip: "عدة فروع / متابعة VIP",
  mx_col_feat: "المعيار / الميزة",
  mx_r1_f: "القطاع الأنسب",
  mx_r1_c1: "سوبرماركت، تجارة جملة، كوسميتيك وقطع غيار",
  mx_r1_c2: "مطاعم، مقاهي، بيتزيريا وفاست فود",
  mx_r1_c3: "ألبسة، أحذية، عبايات وبوتيكات موضة",
  mx_r2_f: "السعر مدى الحياة",
  mx_r3_f: "العمل أوفلاين 100%",
  mx_offline_yes: "نعم — بدون اشتراك",
  mx_r4_f: "الشبكة المحلية (LAN)",
  mx_r4_c1: "+ 3 000 DA / كاشير إضافي + QR سكانر",
  mx_r4_c2: "KDS + قائمة QR + نادل وسائق مجاناً",
  mx_r4_c3: "+ 3 000 DA / كاشير + تابلت جرد ومبيعات",
  mx_r5_f: "الميزة المتخصصة الأبرز",
  mx_r5_c1: "8 وثائق رسمية A4/80mm + G50 & État 104",
  mx_r5_c2: "خريطة صالة + KDS + خصم المكونات بالوصفات",
  mx_r5_c3: "مصفوفة مقاسات وألوان + COD Yalidine/ZR + HR",
  mx_r6_f: "الحماية والتشفير",
  mx_r6_c1: "AES-256 SQLCipher + بوابة PIN + Telegram",
  mx_r6_c2: "Ed25519 + DPAPI + Electron Fuses",
  mx_r6_c3: "ECDSA P-256 + خزنة AES-256 + Electron Fuses",
  mx_r7_f: "التجربة المجانية",
  mx_r7_all: "15 يوماً أو 50 عملية كاملة بدون بطاقة",
  jrn_eyebrow: "رحلة بداية سريعة ومضمونة",
  jrn_h2: "كيف تنطلق ببرنامجك في أقل من 10 دقائق؟",
  jrn_sub: "جرّب أولاً في محلك مجاناً، وتأكّد من سرعة الطباعة والباركود قبل أن تدفع ديناراً واحداً.",
  jrn_t1: "30 ثانية",
  jrn_s1_h: "حمّل المثبّت الرسمي مجاناً",
  jrn_s1_p: "اختر تطبيقك من مركز التحميل الموثّق بـ SHA-256 وثبّته على Windows 10/11 بدون أي متطلبات إضافية.",
  jrn_t2: "15 يوم / 50 عملية",
  jrn_s2_h: "اختبر كل المزايا ببيانات محلك",
  jrn_s2_p: "جرّب الكاشير، الطابعة الحرارية، قارئ الباركود، التقارير وربط الشبكة المحلية مجاناً دون بطاقة بنكية.",
  jrn_t3: "BaridiMob / CCP",
  jrn_s3_h: "اطلب التفعيل الدائم بالطريقة التي تريحك",
  jrn_s3_p: "دفع مرن عبر BaridiMob أو CCP أو يداً بيد، مع مرافقة مجانية لتنصيب الطابعات عبر AnyDesk في 58 ولاية.",
  jrn_t4: "5 دقائق • مدى الحياة",
  jrn_s4_h: "استلم مفتاحك المشفّر وابدأ العمل",
  jrn_s4_p: "أرسل معرّف جهازك (Device ID) عبر واتساب لتستلم مفتاح التفعيل الدائم فوراً مع بقاء كل بياناتك محفوظة.",
  ft_brand_desc: "شركة جزائرية متخصّصة في تطوير أنظمة نقاط البيع والمحاسبة 100% أوفلاين بدون اشتراكات سحابية — مع تثبيت ودعم فني مباشر عبر 58 ولاية.",
  ft_col_apps: "أنظمة DMS المتخصّصة",
  ft_col_links: "روابط سريعة",
  ft_col_contact: "التواصل والدعم المباشر",
  ft_cta_wa: "اطلب استشارة أو تفعيل",
  ft_made_dz: "صُنع بدقة واحترافية للتاجر الجزائري • 58 ولاية",
  dock_wa: "واتساب مباشر",
  toast_plan_selected: "تم تحديد الباقة — أتمم بياناتك لإرسال الطلب عبر واتساب",
  toast_sha_copied: "تم نسخ بصمة التحقق SHA-256 بنجاح"
});

Object.assign(I18N.fr, {
  page_title: "DMS Solutions — Click Cash v2.0 PRO, Resto Click POS v1.0 & StockPro Atelier v5.3 | Logiciels de Caisse en Algérie",
  dec_cc_c3: "Cosmétiques, pharmacies & pièces auto",
  nav_stockpro: "StockPro",
  nav_sp_media: "Vidéo & Visuels",
  gw_eyebrow: "Suite complète DMS Solutions Algérie — 3 logiciels métiers",
  gw_title: "Trois logiciels algériens spécialisés. Choisissez le vôtre.",
  gw_sub: "Click Cash pour supérettes & retail, Resto Click pour restaurants & cafés, et StockPro Atelier pour boutiques de prêt-à-porter & chaussures — 100% hors-ligne, sans abonnement.",
  gw_c3_badge: "v5.3.5",
  gw_c3_title: "StockPro Atelier",
  gw_c3_desc: "Pour boutiques de mode, chaussures, abayas & prêt-à-porter",
  gw_c3_f1: "Matrice Tailles/Couleurs + saisie ultra-rapide des achats",
  gw_c3_f2: "Export Yalidine / ZR Express + RH/Paie + sync sans cloud",
  gw_c3_f3: "Licence Solo 15 000 DA à vie + essai gratuit 15j / 50 ventes",
  gw_c3_price_tag: "À partir de 15 000 DA à vie",
  gw_c3_cta: "Découvrir StockPro Atelier →",
  gw_compare_sub: "Comparez Click Cash (Retail & Supérettes), Resto Click (Restauration) et StockPro Atelier (Prêt-à-Porter & Chaussures).",
  dec_3_title: "Choisissez StockPro Atelier si vous gérez :",
  dec_3_1: "Une boutique de prêt-à-porter, abayas, sport ou enfants",
  dec_3_2: "Un magasin de chaussures / accessoires géré par taille & couleur",
  dec_3_3: "Une boutique avec livraisons COD 58 wilayas & retouches",
  dec_3_4: "Plusieurs dépôts nécessitant sync .spsync & paie équipe",
  dec_3_cta: "Ouvrir la page StockPro Atelier →",
  spot_sp_badge: "Nouveau dans la suite DMS • Boutiques & Chaussures",
  spot_sp_title: "Vous gérez une boutique de vêtements ? Découvrez StockPro Atelier v5.3",
  spot_sp_sub: "Chaque taille et couleur suivie au millimètre, export colis Yalidine/ZR Express, compteur de billets algériens et rapport WhatsApp — au même tarif transparent que Click Cash (15 000 DA à vie).",
  spot_sp_b1: "Matrice S / M / L / XL & couleurs + compteur billets + rapports WhatsApp",
  spot_sp_b2: "Export CSV Yalidine / ZR Express / Maystro + Stop-Desk + ticket cadeau",
  spot_sp_b3: "Sécurité ECDSA P-256 + Coffre AES-256 + 24 tests automatisés validés",
  spot_sp_btn1: "Voir la page StockPro v5.3 & Vidéo →",
  spot_sp_btn2: "Tarifs (dès 15 000 DA)",
  dl_card_sp_title: "StockPro Atelier v5.3.5",
  dl_card_sp_sub: "Pour boutiques de mode, chaussures, retouches & export Yalidine/ZR Express 58 wilayas",
  dl_btn_sp: "Télécharger StockPro v5.3.5 (.exe)",
  dl_portable_sp_btn: "Télécharger Version Portable StockPro (.zip)",
  plan_grp_sp: "StockPro Atelier v5.3 — Boutiques Mode & Chaussures",
  plan_sp_solo: "StockPro Solo (1 PC — 15 000 DA à vie)",
  plan_sp_lan: "StockPro LAN Multi-Postes (15 000 + 3 000 DA / poste supp.)",
  plan_sp_vip: "StockPro Enterprise VIP Multi-Boutiques (25 000 DA)",

  sp_page_title: "StockPro Atelier v5.3.5 — Logiciel Boutiques de Mode & Chaussures en Algérie | DMS",
  sp_nav_features: "Fonctions",
  sp_nav_screens: "Aperçus",
  sp_nav_media: "Vidéo",
  sp_nav_pricing: "Tarifs",
  sp_nav_download: "Télécharger",
  sp_eyebrow: "Logiciel de Caisse Spécialisé Prêt-à-Porter & Mode • v5.3.5",
  sp_hero_h1: "La caisse intelligente dédiée aux <span>boutiques de vêtements & chaussures</span>.",
  sp_hero_sub: "Pilotez matrices tailles/couleurs, achats rapides, export colis Yalidine/ZR Express 58 wilayas, compteur billets & rapport WhatsApp avec protection ECDSA & AES-256 — au tarif exact de Click Cash (15 000 DA à vie).",
  sp_hero_cta1: "Essai gratuit (15 jours / 50 ventes)",
  sp_hero_cta2: "Voir la vidéo promo",
  sp_hero_cta3: "Activer via WhatsApp →",
  sp_trust_1: "Matrice Tailles & Couleurs",
  sp_trust_2: "Export Yalidine / ZR Express",
  sp_trust_3: "Même tarif que Click Cash",
  sp_trust_4: "100% Hors-ligne sans abonnement",
  sp_stage_posDark: "Caisse Sombre",
  sp_stage_posAr: "Caisse Arabe AR",
  sp_stage_posFr: "Interface FR complète",
  sp_stage_inventory: "Tailles & Achats",
  sp_stage_orders: "Livraisons 58W",
  sp_stage_hr: "RH & Salaires",
  sp_stage_reports: "Rapports & Bénéfices",
  sp_zoom_btn: "Agrandir l'écran ⤢",
  sp_m1_num: "15 000 DA",
  sp_m1_lbl: "Licence Solo à vie (alignée sur Click Cash)",
  sp_m2_num: "58 Wilayas",
  sp_m2_lbl: "Export Yalidine / ZR Express, Stop-Desk & retouches",
  sp_m3_num: "15j / 50 ventes",
  sp_m3_lbl: "Essai complet hors-ligne sans carte bancaire",
  sp_m4_num: "AES-256",
  sp_m4_lbl: "Base chiffrée + signature licence ECDSA P-256",
  sp_wn_eyebrow: "Nouveautés v5.3.5 • Mise à niveau majeure",
  sp_wn_title: "Une mise à niveau complète taillée pour les boutiques & e-commerçants.",
  sp_wn_sub: "Les principales évolutions intégrées dans la v5.3.5, validées par 24 suites de tests automatisés.",
  sp_wn1_h: "Export Yalidine, ZR Express & Maystro",
  sp_wn1_p: "Export CSV direct prêt à importer chez vos livreurs, gestion Commune, Stop-Desk / Domicile et mise à jour groupée.",
  sp_wn2_h: "Compteur de billets & Rapport Z WhatsApp",
  sp_wn2_p: "Compteur de coupures algériennes (2000 à 50 DA) en clôture de caisse + envoi du bilan quotidien au gérant sur WhatsApp.",
  sp_wn3_h: "Rentabilité Marques/Saisons & Déstockage -20%",
  sp_wn3_p: "Analysez la marge réelle par marque, saison et catégorie, et créez une promo déstockage (-20%) en un clic sur les dormants.",
  sp_wn4_h: "Ticket Cadeau, Clonage Modèle & Inventaire Partiel",
  sp_wn4_p: "Imprimez un ticket cadeau sans prix, dupliquez un modèle avec ses tailles, inventoriez un rayon sans remettre le reste à zéro.",
  sp_cmp_eyebrow: "Trilingue • Thèmes Sombre & Clair",
  sp_cmp_h2: "Glissez le curseur pour comparer l'interface Arabe Sombre et Française",
  sp_cmp_sub: "Bascule instantanée en un clic entre Arabe (RTL), Français (LTR) et Anglais avec conversion automatique دج ⇄ DA.",
  sp_media_eyebrow: "Démonstration vidéo & kit visuel",
  sp_media_title: "Découvrez StockPro Atelier en action — et téléchargez nos visuels.",
  sp_media_sub: "Vidéo promotionnelle Full HD 1080p et affiches prêtes pour présenter ou revendre la solution sur Facebook, Instagram et WhatsApp.",
  sp_vid_title: "Vidéo Promotionnelle Officielle — StockPro Atelier v5.3",
  sp_vid_desc: "1080p Full HD • Caisse tactile, matrice tailles, COD & RH",
  sp_vid_dl: "Télécharger la vidéo (.mp4)",
  sp_p1_title: "Bannière Web & Partage Social (1200×630)",
  sp_p1_desc: "Format idéal pour aperçus WhatsApp, couverture Facebook et web.",
  sp_p2_title: "Post Carré Instagram & Facebook (1080×1080)",
  sp_p2_desc: "Visuel commercial mettant en avant le tarif 15 000 DA et l'essai.",
  sp_p3_title: "Story / Reels TikTok & Statut WhatsApp (1080×1920)",
  sp_p3_desc: "Format vertical HD prêt pour vos campagnes Reels et statuts.",
  sp_poster_zoom: "Aperçu",
  sp_poster_dl: "Télécharger",
  sp_lan_eyebrow: "Architecture Réseau & Boutiques",
  sp_lan_title: "Caisses en réseau Wi-Fi local & sync multi-boutiques sans cloud payant.",
  sp_lan_sub: "Connectez vendeurs et caisses en Wi-Fi local en temps réel, et synchronisez vos succursales via fichiers chiffrés .spsync.",
  sp_lan_c1_h: "Poste Principal (Master PC)",
  sp_lan_c1_p: "Héberge la base chiffrée AES-256 et coordonne les postes — inclus dans la licence 15 000 DA.",
  sp_lan_c2_h: "Caisses Secondaires (LAN POS)",
  sp_lan_c2_p: "Ajoutez des postes caisse ou tablettes en magasin via Wi-Fi pour seulement 3 000 DA / poste à vie.",
  sp_lan_c3_h: "Sync Multi-Boutiques (.spsync)",
  sp_lan_c3_p: "Transférez stock et mouvements entre succursales par fichiers chiffrés sans serveur tiers (pack VIP 25 000 DA).",
  sp_feat_eyebrow: "Conçu pour le métier de la mode",
  sp_feat_title: "Tout ce qu'exige une boutique moderne, sans lourdeur.",
  sp_feat_sub: "Oubliez les caisses généralistes rigides — StockPro parle tailles, coloris, collections, retouches et colis.",
  sp_f1_h: "Matrice Tailles & Couleurs instantanée",
  sp_f1_p: "Sélectionnez un article puis S/M/L/XL ou pointures 36–46 et coloris en un clic en caisse comme en inventaire.",
  sp_f2_h: "Saisie ultra-rapide des factures d'achat",
  sp_f2_p: "Enregistrez un arrivage complet avec toutes ses variantes dans une grille fluide calculant coûts et marges.",
  sp_f3_h: "Livraisons COD 58 Wilayas & Retouches",
  sp_f3_p: "Suivez colis, communes, Stop-Desk/Domicile, export Yalidine/ZR Express/Maystro et mesures de couture/retouche.",
  sp_f4_h: "Ressources Humaines, Avances & Paie",
  sp_f4_p: "Gérez pointage badge, commissions vendeurs, avances avec report automatique et fiches de paie mensuelles.",
  sp_f5_h: "Étiquettes Code-Barres & Tickets 80mm/58mm",
  sp_f5_p: "Imprimez vos étiquettes prix/taille/référence, tickets bilingues AR/FR et tickets cadeaux sans prix.",
  sp_f6_h: "Trilingue + Electron Fuses + Coffre AES-256",
  sp_f6_p: "Bascule instantanée AR / FR / EN, intégrité logicielle verrouillée par Electron Fuses et sauvegardes automatiques.",
  sp_roi_eyebrow: "Tarification identique à Click Cash",
  sp_roi_title: "Paiement unique à vie — Zéro abonnement mensuel.",
  sp_roi_sub: "Estimez le coût exact pour votre boutique et comparez face aux logiciels à abonnement.",
  sp_roi_lbl1: "Nombre de postes / caisses",
  sp_roi_lbl2: "Durée d'exploitation (années)",
  sp_roi_unit_pcs: "postes",
  sp_roi_unit_pc: "poste",
  sp_roi_unit_yrs: "ans",
  sp_roi_unit_yr: "an",
  sp_roi_res_lbl: "Économie face aux abonnements mensuels :",
  sp_roi_res_note: "Abonnement cloud moyen (~3 000 DA/poste/mois)",
  sp_p_solo_name: "Pack Solo PC",
  sp_p_solo_price: "15 000 DA",
  sp_p_solo_once: "Paiement unique à vie • 1 poste",
  sp_p_solo_1: "Licence cryptographique ECDSA P-256 permanente",
  sp_p_solo_2: "Caisse rapide, matrice tailles/couleurs, achats express",
  sp_p_solo_3: "Livraisons 58W (Yalidine/ZR) + module RH & paie",
  sp_p_solo_4: "Étiquettes code-barres, ticket cadeau & reçus AR/FR",
  sp_p_solo_btn: "Commander Solo (15 000 DA)",
  sp_p_lan_tag: "Le plus choisi en boutique",
  sp_p_lan_name: "Pack Réseau LAN Multi-POS",
  sp_p_lan_price: "15 000 DA",
  sp_p_lan_once: "+ 3 000 DA par caisse supplémentaire à vie",
  sp_p_lan_1: "Toutes les fonctions du Pack Solo incluses",
  sp_p_lan_2: "Pont réseau local Wi-Fi temps réel multi-caisses",
  sp_p_lan_3: "Vérification stock sur smartphone/tablette en rayon",
  sp_p_lan_4: "Suivi direct des ventes, vendeurs & rapport WhatsApp",
  sp_p_lan_btn: "Commander Pack LAN",
  sp_p_vip_name: "Pack Enterprise VIP Multi-Boutiques",
  sp_p_vip_price: "25 000 DA",
  sp_p_vip_once: "15 000 DA logiciel + 10 000 DA Sync Boutiques & VIP",
  sp_p_vip_1: "Synchronisation chiffrée .spsync entre magasins",
  sp_p_vip_2: "Priorité mises à jour et nouvelles fonctionnalités",
  sp_p_vip_3: "Installation à distance & personnalisation du ticket",
  sp_p_vip_4: "Idéal pour réseaux de boutiques & grossistes",
  sp_p_vip_btn: "Commander Enterprise VIP",
  sp_dl_eyebrow: "Téléchargement officiel & Vérification SHA-256",
  sp_dl_title: "Testez StockPro Atelier v5.3 gratuitement sur Windows.",
  sp_dl_sub: "15 jours et 50 ventes complets pour tout vérifier — fichiers hébergés directement sur GitHub Releases.",
  sp_dl_exe_h: "Installateur Windows Officiel (.exe)",
  sp_dl_exe_p: "Installation automatique rapide avec icône bureau et prise en charge des mises à jour sécurisées.",
  sp_dl_exe_btn: "Télécharger StockPro-Setup-5.3.5.exe",
  sp_dl_zip_btn: "Archive ZIP (.zip)",
  sp_dl_port_h: "Version Portable sans installation (.zip)",
  sp_dl_port_p: "Décompressez et lancez immédiatement — parfait sur clé USB ou pour tester sans rien installer.",
  sp_dl_port_btn: "Télécharger StockPro-v5.3.5-Portable.zip",
  sp_faq_eyebrow: "Questions fréquentes",
  sp_faq_title: "Tout savoir avant d'équiper votre boutique.",
  sp_q1: "Faut-il une connexion Internet permanente ou un abonnement ?",
  sp_a1: "Jamais. StockPro Atelier fonctionne 100% hors-ligne sur votre PC avec base chiffrée. Vous réglez la licence une seule fois (15 000 DA Solo) sans aucun frais récurrent.",
  sp_q2: "Comment fonctionne l'essai gratuit et l'activation ?",
  sp_a2: "L'essai inclut 15 jours ou 50 ventes complètes sans restriction. Pour activer à vie, transmettez-nous votre Device ID et recevez votre clé ECDSA instantanément sans perdre vos données.",
  sp_q3: "Est-il compatible douchettes code-barres & imprimantes étiquettes ?",
  sp_a3: "Oui, compatible avec toute douchette USB/Bluetooth, imprimantes d'étiquettes thermiques (prix, taille, référence) et imprimantes tickets 80mm / 58mm.",
  sp_q4: "Peut-on relier plusieurs caisses ou plusieurs boutiques ?",
  sp_a4: "Oui : en magasin via Wi-Fi local (3 000 DA par poste additionnel), et entre succursales distantes via l'échange de paquets chiffrés .spsync inclus dans le pack VIP (25 000 DA).",
  sp_order_eyebrow: "Commande & Activation WhatsApp (58 Wilayas)",
  sp_order_title: "Recevez votre licence définitive en quelques minutes.",
  sp_order_sub: "Paiement BaridiMob, CCP ou main propre — activation à distance immédiate avec votre ID appareil.",
  brand_sub: "Click Cash • Resto • StockPro • BF Print",
  gw_pill: "DMS Solutions Algérie • 3 logiciels métiers 100% hors-ligne (58 wilayas)",
  gw_lead: "Choisissez le logiciel conçu pour votre secteur — Retail & Supérettes, Restaurants & Cafés, ou Prêt-à-Porter & Chaussures — sans abonnement mensuel et avec essai gratuit 15 jours / 50 ventes.",
  hero_h1: "Suite logicielle <span class=\"accent-word\">DMS</span> en Algérie : Commerce, Restaurant &amp; Boutique Mode",
  footer_copy: "© 2026 DMS — Digital Management Solutions • Click Cash v2.6 PRO • Resto Click v1.0.4 • StockPro v5.3.5 • BF Print PRO v5.1.0. Tous droits réservés.",
  dl_sp_badge: "Nouveau v5.3 • Mode & Boutiques",
  dl_sp_zip: "Alternative rapide pour Edge (Installateur compressé .zip)",
  dl_guide_sub: "Click Cash v2.0 PRO, Resto Click POS v1.0 et StockPro Atelier v5.3.5 étant des éditions indépendantes récentes, Edge ou Windows peut afficher un contrôle préventif — suivez ces 3 étapes simples :",
  sp_dl_exe_badge: "Recommandé • Windows 10/11",
  sp_dl_port_badge: "Sans installation • USB",

  /* Flagship Edition — FR Translations */
  compat_label: "100% compatible avec le matériel du marché algérien & transporteurs",
  compat_1: "Xprinter • Epson • Rongta (80mm / 58mm)",
  compat_2: "Imprimantes étiquettes & douchettes USB / BT",
  compat_3: "Tiroirs-caisses RJ11 & double écran client",
  compat_4: "Export Yalidine • ZR Express • Maystro",
  compat_5: "Windows 10/11 • Chiffrement AES-256 + ECDSA",
  finder_eyebrow: "Assistant DMS Intelligent",
  finder_title: "Trouvez votre logiciel idéal & son tarif exact en 15 secondes",
  finder_sub: "Sélectionnez votre activité et votre nombre de postes pour obtenir la recommandation précise.",
  finder_q1: "Quelle est votre activité commerciale ?",
  finder_b_retail: "Commerce / Supérette / Gros",
  finder_b_resto: "Restaurant / Café / Fast-food",
  finder_b_apparel: "Mode / Chaussures / Boutique",
  finder_q2: "Combien de caisses ou succursales ?",
  finder_s_solo: "1 seul PC (Solo)",
  finder_s_lan: "2–3 postes (LAN)",
  finder_s_vip: "Multi-branches / VIP",
  mx_col_feat: "Critère / Fonction",
  mx_r1_f: "Secteur idéal",
  mx_r1_c1: "Supérettes, gros, cosmétiques & pièces auto",
  mx_r1_c2: "Restaurants, cafés, pizzerias & fast-foods",
  mx_r1_c3: "Prêt-à-porter, chaussures, abayas & mode",
  mx_r2_f: "Licence à vie",
  mx_r3_f: "100% Hors-ligne",
  mx_offline_yes: "Oui — Zéro abonnement",
  mx_r4_f: "Réseau local (LAN)",
  mx_r4_c1: "+ 3 000 DA / poste + Scanner mobile QR",
  mx_r4_c2: "KDS + Menu QR + Serveur & Livreur inclus",
  mx_r4_c3: "+ 3 000 DA / poste + Tablette vente/stock",
  mx_r5_f: "Point fort métier",
  mx_r5_c1: "8 docs officiels A4/80mm + G50 & État 104",
  mx_r5_c2: "Plan de salle + KDS + Stock par recettes",
  mx_r5_c3: "Matrice Tailles/Couleurs + Yalidine/ZR + RH",
  mx_r6_f: "Sécurité & Coffre",
  mx_r6_c1: "AES-256 SQLCipher + Portail PIN + Telegram",
  mx_r6_c2: "Ed25519 + DPAPI + Electron Fuses",
  mx_r6_c3: "ECDSA P-256 + Coffre AES-256 + Electron Fuses",
  mx_r7_f: "Essai gratuit",
  mx_r7_all: "15 jours ou 50 opérations sans carte",
  jrn_eyebrow: "Démarrage rapide & garanti",
  jrn_h2: "Démarrez sur votre caisse en moins de 10 minutes",
  jrn_sub: "Testez d'abord gratuitement dans votre boutique avec votre imprimante et douchette avant de régler.",
  jrn_t1: "30 secondes",
  jrn_s1_h: "Téléchargez l'installateur officiel",
  jrn_s1_p: "Choisissez votre logiciel vérifié par SHA-256 et installez-le sur Windows 10/11 sans prérequis.",
  jrn_t2: "15j / 50 ventes",
  jrn_s2_h: "Testez avec vos propres articles",
  jrn_s2_p: "Validez la caisse, l'imprimante thermique, la douchette, les rapports et le réseau LAN gratuitement.",
  jrn_t3: "BaridiMob / CCP",
  jrn_s3_h: "Réglez en toute confiance",
  jrn_s3_p: "Paiement flexible via BaridiMob, CCP ou main propre avec configuration imprimantes offerte via AnyDesk (58W).",
  jrn_t4: "5 min • À vie",
  jrn_s4_h: "Recevez votre clé ECDSA définitive",
  jrn_s4_p: "Envoyez votre Device ID sur WhatsApp et activez votre licence permanente immédiatement sans perdre vos données.",
  ft_brand_desc: "Éditeur algérien de logiciels de caisse et gestion 100% hors-ligne sans abonnement cloud — déploiement et support sur les 58 wilayas.",
  ft_col_apps: "Logiciels DMS",
  ft_col_links: "Liens rapides",
  ft_col_contact: "Support & Contact direct",
  ft_cta_wa: "Demander un devis / démo",
  ft_made_dz: "Conçu avec exigence pour les commerçants algériens • 58 Wilayas",
  dock_wa: "WhatsApp Direct",
  toast_plan_selected: "Pack sélectionné — complétez vos infos pour l'envoi WhatsApp",
  toast_sha_copied: "Empreinte SHA-256 copiée avec succès"
});

const IS_RESTO_PAGE = (document.body && document.body.getAttribute("data-page") === "resto");
const IS_STOCKPRO_PAGE = (document.body && document.body.getAttribute("data-page") === "stockpro");
let activeStockProStageKey = "posDark";

function setStockProStageScreen(key) {
  const item = STOCKPRO_STAGE_SCREENS[key] || STOCKPRO_STAGE_SCREENS.posDark;
  activeStockProStageKey = key in STOCKPRO_STAGE_SCREENS ? key : "posDark";

  swapImage(
    $("spStageImg"),
    item.src,
    currentLang === "fr" ? item.alt_fr : item.alt_ar
  );
  if ($("spStageChromeTitle")) $("spStageChromeTitle").textContent = item.url;
  if ($("spStageTitle")) $("spStageTitle").textContent = currentLang === "fr" ? item.title_fr : item.title_ar;
  if ($("spStageDesc")) {
    $("spStageDesc").textContent = currentLang === "fr" ? item.alt_fr : item.alt_ar;
  }

  document.querySelectorAll(".sp-stage-tab").forEach(function (btn) {
    const active = btn.getAttribute("data-sp-screen") === activeStockProStageKey;
    btn.classList.toggle("active", active);
    btn.classList.toggle("is-active", active);
    btn.setAttribute("aria-selected", active ? "true" : "false");
  });
}

function updateStockProRoiCalculator() {
  const pcsInput = $("spRoiPcs");
  const yrsInput = $("spRoiYears");
  if (!pcsInput || !yrsInput) return;

  const pcs = Math.max(1, parseInt(pcsInput.value || "2", 10) || 2);
  const yrs = Math.max(1, parseInt(yrsInput.value || "3", 10) || 3);
  const dict = I18N[currentLang] || I18N.ar;

  if ($("spRoiPcsVal")) {
    $("spRoiPcsVal").textContent = pcs + " " + (pcs === 1 ? (dict.sp_roi_unit_pc || "") : (dict.sp_roi_unit_pcs || ""));
  }
  if ($("spRoiYearsVal")) {
    $("spRoiYearsVal").textContent = yrs + " " + (yrs === 1 ? (dict.sp_roi_unit_yr || "") : (dict.sp_roi_unit_yrs || ""));
  }

  const spCfg = CFG.stockPro || {};
  const soloPrice = Number(spCfg.soloPriceDzd || 15000);
  const extraPrice = Number(spCfg.lanExtraPosDzd || 3000);
  const saasTotal = pcs * 3000 * 12 * yrs;
  const spCost = soloPrice + Math.max(0, pcs - 1) * extraPrice;
  const netSaved = Math.max(0, saasTotal - spCost);
  const barPct = Math.max(6, Math.min(100, Math.round((spCost / Math.max(saasTotal, spCost)) * 100)));

  if ($("spRoiSubCost")) $("spRoiSubCost").textContent = formatDa(saasTotal);
  if ($("spRoiCost")) $("spRoiCost").textContent = formatDa(spCost);
  if ($("spRoiSavingsVal")) $("spRoiSavingsVal").textContent = formatDa(netSaved);
  if ($("spRoiBar")) $("spRoiBar").style.width = barPct + "%";
  if ($("spRoiBreakEven")) {
    $("spRoiBreakEven").textContent = pcs === 1
      ? (currentLang === "fr" ? "StockPro Solo (1 PC à vie)" : "StockPro Solo (حاسوب واحد مدى الحياة)")
      : (currentLang === "fr"
          ? "StockPro LAN (15 000 + " + (pcs - 1) + " × 3 000 DA)"
          : "StockPro LAN (15 000 + " + (pcs - 1) + " × 3 000 DA)");
  }
}
  const urlParams = new URLSearchParams(window.location.search);
  const qLang = urlParams.get("lang");
  const qTheme = urlParams.get("theme");
  let currentLang = (qLang === "fr" || qLang === "ar") ? qLang : (localStorage.getItem("dms_lang") === "fr" ? "fr" : "ar");
  let currentTheme = (qTheme === "dark" || qTheme === "light") ? qTheme : (localStorage.getItem("dms_theme") === "dark" ? "dark" : "light");
  let activeStageKey = "portal";
  let activeRestoStageKey = "posDark";
  let activePrintKey = "sale-a4";

  /* ==================== HELPERS ==================== */
  function $(id) { return document.getElementById(id); }

  function setBtnLabel(btn, text) {
    if (!btn) return;
    const span = btn.querySelector("[data-btn-label]");
    if (span) span.textContent = text;
    else btn.textContent = text;
  }

  function parseDaPrice(str, fallback) {
    const digits = String(str || "").replace(/[^\d]/g, "");
    const num = parseInt(digits, 10);
    return Number.isFinite(num) && num > 0 ? num : fallback;
  }

  function formatDa(amount) {
    return String(Math.round(amount)).replace(/\B(?=(\d{3})+(?!\d))/g, " ") + " DA";
  }

  function buildWaUrl(text) {
    const cleanPhone = String(CFG.whatsappNumber || "213772566016").replace(/[^\d]/g, "");
    return "https://wa.me/" + cleanPhone + (text ? "?text=" + encodeURIComponent(text) : "");
  }

  /* ==================== HYDRATE FROM CONFIG.JS ==================== */
  function hydrateConfig() {
    const pricing = CFG.pricing || {};
    if ($("priceStarter") && pricing.starter) $("priceStarter").textContent = pricing.starter;
    if ($("pricePro") && pricing.pro) $("pricePro").textContent = pricing.pro;
    if ($("priceEnterprise") && pricing.enterprise) $("priceEnterprise").textContent = pricing.enterprise;

    const dl = CFG.downloads || {};
    if (dl.setup) {
      if ($("dlSetupSize")) $("dlSetupSize").textContent = dl.setup.sizeMb || "50.4 MB";
      if ($("dlSetupBtn")) {
        $("dlSetupBtn").href = dl.setup.url || "#";
        $("dlSetupBtn").title = dl.setup.fileName || "ClickCash-Setup-v2.0.0.exe";
        setBtnLabel($("dlSetupBtn"), currentLang === "fr" ? "Télécharger Click Cash (.exe)" : "تحميل Click Cash (.exe)");
      }
      if ($("dlSetupFile")) $("dlSetupFile").textContent = dl.setup.fileName || "ClickCash-Setup-v2.0.0.exe";
      if ($("dlSetupZipBtn") && dl.setup.zipUrl) $("dlSetupZipBtn").href = dl.setup.zipUrl;
      if ($("dlSetupSha")) $("dlSetupSha").textContent = "SHA-256: " + (dl.setup.sha256 || "—");
    }
    if (dl.portable) {
      if ($("dlPortableSize")) $("dlPortableSize").textContent = dl.portable.sizeMb || "70.4 MB";
      if ($("dlPortableBtn")) {
        $("dlPortableBtn").href = dl.portable.url || "#";
        $("dlPortableBtn").title = dl.portable.fileName || "ClickCash-v2.0.0-Portable.zip";
        setBtnLabel($("dlPortableBtn"), currentLang === "fr" ? "Télécharger Portable (.zip)" : "تحميل المحمولة (.zip)");
      }
      if ($("dlPortableFile")) $("dlPortableFile").textContent = dl.portable.fileName || "ClickCash-v2.0.0-Portable.zip";
      if ($("dlPortableSha")) $("dlPortableSha").textContent = "SHA-256: " + (dl.portable.sha256 || "—");
    }
    if (dl.restoSetup) {
      if ($("dlRestoSize")) $("dlRestoSize").textContent = dl.restoSetup.sizeMb || "88.61 MB";
      if ($("dlRestoBtn")) {
        $("dlRestoBtn").href = dl.restoSetup.url || "#";
        $("dlRestoBtn").title = dl.restoSetup.fileName || "Resto-Click-POS-Setup-1.0.4.exe";
        setBtnLabel($("dlRestoBtn"), currentLang === "fr" ? "Télécharger Resto Click (.exe)" : "تحميل Resto Click (.exe)");
      }
      if ($("dlRestoFile")) $("dlRestoFile").textContent = dl.restoSetup.fileName || "Resto-Click-POS-Setup-1.0.4.exe";
      if ($("dlRestoZipBtn") && dl.restoSetup.zipUrl) $("dlRestoZipBtn").href = dl.restoSetup.zipUrl;
      if ($("dlRestoSha")) $("dlRestoSha").textContent = "SHA-256: " + (dl.restoSetup.sha256 || "—");
    }
    if (dl.stockProSetup) {
      const spVer = (CFG.stockPro && CFG.stockPro.version) || "5.3.5";
      if ($("dlSpSize")) $("dlSpSize").textContent = dl.stockProSetup.sizeMb || "125 MB";
      if ($("dlSpBtn")) {
        $("dlSpBtn").href = dl.stockProSetup.url || "#";
        $("dlSpBtn").title = dl.stockProSetup.fileName || ("StockPro-Setup-" + spVer + ".exe");
        setBtnLabel($("dlSpBtn"), currentLang === "fr" ? ("Télécharger StockPro v" + spVer + " (.exe)") : ("تحميل مثبّت StockPro v" + spVer + " (.exe)"));
      }
      if ($("dlSpFile")) $("dlSpFile").textContent = dl.stockProSetup.fileName || ("StockPro-Setup-" + spVer + ".exe");
      if ($("dlSpZipBtn") && dl.stockProSetup.zipUrl) $("dlSpZipBtn").href = dl.stockProSetup.zipUrl;
      if ($("dlSpSha")) $("dlSpSha").textContent = "SHA-256: " + (dl.stockProSetup.sha256 || "—");

      if ($("dlSpPortSize")) $("dlSpPortSize").textContent = dl.stockProSetup.portableSizeMb || "158 MB";
      if ($("dlSpPortBtn")) {
        $("dlSpPortBtn").href = dl.stockProSetup.portableUrl || "#";
        $("dlSpPortBtn").title = dl.stockProSetup.portableFileName || ("StockPro-v" + spVer + "-Portable.zip");
        setBtnLabel($("dlSpPortBtn"), currentLang === "fr" ? "Télécharger Portable (.zip)" : "تحميل النسخة المحمولة (.zip)");
      }
      if ($("dlSpPortFile")) $("dlSpPortFile").textContent = dl.stockProSetup.portableFileName || ("StockPro-v" + spVer + "-Portable.zip");
      if ($("dlSpPortSha")) $("dlSpPortSha").textContent = "SHA-256: " + (dl.stockProSetup.portableSha256 || "—");
    }

    const rcPrice = CFG.restoClick && CFG.restoClick.pricing ? CFG.restoClick.pricing : {};
    if ($("rcPriceAnnual") && rcPrice.annual) $("rcPriceAnnual").textContent = rcPrice.annual;
    if ($("rcPricePro") && rcPrice.pro) $("rcPricePro").textContent = rcPrice.pro;
    if ($("rcPriceProOld") && rcPrice.proOriginal) $("rcPriceProOld").textContent = rcPrice.proOriginal;
    if ($("rcPriceEnterprise") && rcPrice.enterprise) $("rcPriceEnterprise").textContent = rcPrice.enterprise;

    if ($("optGrpResto")) {
      $("optGrpResto").label = currentLang === "fr"
        ? "Resto Click POS v1.0 (Restaurants & Cafés)"
        : "Resto Click POS v1.0 (المطاعم والمقاهي)";
    }
    if ($("optGrpStockPro")) {
      $("optGrpStockPro").label = currentLang === "fr"
        ? "StockPro Atelier v5.3 (Prêt-à-Porter & Chaussures)"
        : "StockPro Atelier v5.3 (محلات الألبسة والأحذية)";
    }
    if ($("optGrpCash")) {
      $("optGrpCash").label = currentLang === "fr"
        ? "Click Cash v2.0 PRO (Commerces & Grossistes)"
        : "Click Cash v2.0 PRO (المحلات والتجارة)";
    }

    // Dynamic gateway & spotlight screenshots (switch AR <-> FR)
    if ($("gwCashImg")) {
      $("gwCashImg").src = currentLang === "fr" ? "assets/pos-fr.jpg" : "assets/pos-ar.jpg";
    }
    if ($("gwRestoImg")) {
      $("gwRestoImg").src = currentLang === "fr" ? "assets/resto-pos-dark-fr.jpg" : "assets/resto-pos-dark-ar.jpg";
    }
    if ($("gwStockProImg")) {
      $("gwStockProImg").src = currentLang === "fr" ? "assets/stockpro-pos-fr.jpg" : "assets/stockpro-pos-dark-ar.jpg";
    }
    if ($("spotRestoImg")) {
      $("spotRestoImg").src = currentLang === "fr" ? "assets/resto-pos-dark-fr.jpg" : "assets/resto-pos-dark-ar.jpg";
    }
    if ($("spotStockProImg")) {
      $("spotStockProImg").src = currentLang === "fr" ? "assets/stockpro-pos-fr.jpg" : "assets/stockpro-pos-dark-ar.jpg";
    }

    if ($("contactPhone")) $("contactPhone").textContent = CFG.phoneDisplay || "0772566016";
    if ($("contactEmail")) $("contactEmail").textContent = CFG.email || "mdergham64@gmail.com";
    if ($("contactCity")) {
      $("contactCity").textContent = currentLang === "fr"
        ? (CFG.cityFr || "Algérie — 58 wilayas")
        : (CFG.cityAr || "الجزائر — 58 ولاية");
    }

    const defaultWaText = IS_STOCKPRO_PAGE
      ? (currentLang === "fr"
          ? "Bonjour DMS, je souhaite activer StockPro Atelier v5.3.5 pour ma boutique."
          : "السلام عليكم فريق DMS، أريد الاستفسار عن تفعيل برنامج StockPro Atelier v5.3.5 لمحل الملابس.")
      : IS_RESTO_PAGE
        ? (currentLang === "fr"
            ? "Bonjour DMS, je souhaite en savoir plus sur Resto Click POS v1.0."
            : "السلام عليكم فريق DMS، أريد الاستفسار عن برنامج Resto Click POS v1.0 للمطاعم.")
        : (currentLang === "fr"
            ? "Bonjour DMS, je souhaite en savoir plus sur Click Cash v2.0 PRO, Resto Click POS et StockPro Atelier v5.3."
            : "السلام عليكم فريق DMS، أريد الاستفسار عن برامج DMS (Click Cash و Resto Click و StockPro Atelier v5.3).");
    const waHref = buildWaUrl(defaultWaText);
    if ($("waFab")) $("waFab").href = waHref;
    if ($("waMobileDock")) $("waMobileDock").href = waHref;
    if ($("socialWa")) $("socialWa").href = waHref;
    if ($("socialFb")) $("socialFb").href = CFG.facebookUrl || "#";
    if ($("socialIg")) $("socialIg").href = CFG.instagramUrl || "#";
    if ($("socialTg")) $("socialTg").href = CFG.telegramUrl || "#";
  }

  /* ==================== WILAYAS POPULATOR ==================== */
  function populateWilayas() {
    const sel = $("fWilaya");
    if (!sel) return;
    const prev = sel.value || "16";
    sel.innerHTML = "";
    WILAYAS.forEach(function (w) {
      const opt = document.createElement("option");
      opt.value = w[0];
      opt.textContent = w[0] + " - " + (currentLang === "fr" ? w[2] : w[1]);
      if (w[0] === prev) opt.selected = true;
      sel.appendChild(opt);
    });
  }

  /* ==================== THEME CONTROLLER (CRISP SVG) ==================== */
  function applyTheme(theme) {
    currentTheme = theme === "dark" ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", currentTheme);
    localStorage.setItem("dms_theme", currentTheme);
    const btn = $("themeToggle");
    if (btn) {
      btn.innerHTML = currentTheme === "dark" ? SVG_SUN : SVG_MOON;
      btn.title = currentTheme === "dark"
        ? (currentLang === "fr" ? "Mode Clair" : "المظهر النهاري")
        : (currentLang === "fr" ? "Mode Sombre" : "المظهر الليلي");
    }
  }

  /* ==================== LANGUAGE CONTROLLER ==================== */
  function applyLanguage(lang) {
    currentLang = lang === "fr" ? "fr" : "ar";
    localStorage.setItem("dms_lang", currentLang);
    document.documentElement.lang = currentLang;
    document.documentElement.dir = currentLang === "fr" ? "ltr" : "rtl";

    const dict = I18N[currentLang];
    document.title = IS_STOCKPRO_PAGE ? dict.sp_page_title : (IS_RESTO_PAGE ? dict.resto_page_title : dict.page_title);

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      const key = el.getAttribute("data-i18n");
      if (!dict[key]) return;
      if (key === "hero_h1" || key === "rc_hero_h1" || key === "sp_hero_h1") {
        el.innerHTML = dict[key];
      } else {
        el.textContent = dict[key];
      }
    });

    document.querySelectorAll("[data-i18n-ph]").forEach(function (el) {
      const key = el.getAttribute("data-i18n-ph");
      if (dict[key]) el.setAttribute("placeholder", dict[key]);
    });

    const langBtn = $("langToggle");
    if (langBtn) {
      langBtn.innerHTML = SVG_GLOBE + "<span>" + (currentLang === "fr" ? "العربية" : "FR") + "</span>";
    }

    hydrateConfig();
    populateWilayas();
    setStageScreen(activeStageKey);
    setRestoStageScreen(activeRestoStageKey);
    setStockProStageScreen(activeStockProStageKey);
    setPrintPreview(activePrintKey);
    updateRoiCalculator();
    updateRestoRoiCalculator();
    updateStockProRoiCalculator();
    renderProductFinder();
    applyTheme(currentTheme);
  }

  /* ==================== IMAGE SWAP HELPER (CACHE-SAFE) ==================== */
  function swapImage(img, src, alt) {
    if (!img) return;
    if (img.getAttribute("src") !== src) {
      img.onload = function () { img.style.opacity = "1"; };
      img.onerror = function () { img.style.opacity = "1"; };
      img.style.opacity = "0.35";
      img.src = src;
      if (img.complete && img.naturalWidth > 0) img.style.opacity = "1";
    } else {
      img.style.opacity = "1";
    }
    img.alt = alt;
  }

  /* ==================== RESTO CLICK 6-SCREEN STAGE SWITCHER ==================== */
  function setRestoStageScreen(key) {
    const item = RESTO_STAGE_SCREENS[key] || RESTO_STAGE_SCREENS.posDark;
    activeRestoStageKey = RESTO_STAGE_SCREENS[key] ? key : "posDark";

    swapImage(
      $("restoStageImg"),
      currentLang === "fr" ? item.imgFr : item.imgAr,
      currentLang === "fr" ? item.titleFr : item.titleAr
    );
    if ($("restoStageChromeTitle")) $("restoStageChromeTitle").textContent = currentLang === "fr" ? item.chromeFr : item.chromeAr;
    if ($("restoStageTitle")) $("restoStageTitle").textContent = currentLang === "fr" ? item.titleFr : item.titleAr;
    if ($("restoStageDesc")) $("restoStageDesc").textContent = currentLang === "fr" ? item.descFr : item.descAr;

    document.querySelectorAll(".resto-stage-tab").forEach(function (btn) {
      const active = btn.getAttribute("data-resto-screen") === activeRestoStageKey;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-selected", active ? "true" : "false");
    });
  }

  /* ==================== CLICK CASH 5-SCREEN STAGE SWITCHER ==================== */
  function setStageScreen(key) {
    const item = STAGE_SCREENS[key] || STAGE_SCREENS.portal;
    activeStageKey = STAGE_SCREENS[key] ? key : "portal";

    const img = $("stageImg");
    if (img) {
      img.classList.toggle("contain-mode", Boolean(item.contain));
      swapImage(
        img,
        currentLang === "fr" ? item.imgFr : item.imgAr,
        currentLang === "fr" ? item.titleFr : item.titleAr
      );
    }
    if ($("stageChromeTitle")) $("stageChromeTitle").textContent = currentLang === "fr" ? item.chromeFr : item.chromeAr;
    if ($("stageTitle")) $("stageTitle").textContent = currentLang === "fr" ? item.titleFr : item.titleAr;
    if ($("stageDesc")) $("stageDesc").textContent = currentLang === "fr" ? item.descFr : item.descAr;

    document.querySelectorAll(".stage-tab:not(.resto-stage-tab):not(.sp-stage-tab)").forEach(function (btn) {
      const active = btn.getAttribute("data-screen") === activeStageKey;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-selected", active ? "true" : "false");
    });
  }

  /* ==================== REAL PRINT QUALITY INSPECTOR ==================== */
  function setPrintPreview(key) {
    const sample = PRINT_SAMPLES[key] || PRINT_SAMPLES["sale-a4"];
    activePrintKey = PRINT_SAMPLES[key] ? key : "sale-a4";

    swapImage($("printImg"), sample.img, currentLang === "fr" ? sample.captionFr : sample.captionAr);
    if ($("printCaption")) $("printCaption").textContent = currentLang === "fr" ? sample.captionFr : sample.captionAr;

    document.querySelectorAll(".print-tab").forEach(function (btn) {
      const active = btn.getAttribute("data-print") === activePrintKey;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-selected", active ? "true" : "false");
    });
  }

  /* ==================== FLOATING TOAST NOTIFICATIONS ==================== */
  let toastTimer = null;
  function showToast(msg, type) {
    const el = $("dmsToast");
    if (!el || !msg) return;
    el.textContent = msg;
    el.className = "dms-toast show" + (type === "error" ? " is-error" : type === "success" ? " is-success" : "");
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      el.classList.remove("show");
    }, 3000);
  }

  /* ==================== ENHANCED LIGHTBOX GALLERY MODAL ==================== */
  let lightboxItems = [];
  let lightboxIndex = 0;

  function renderLightboxItem() {
    const lb = $("lightbox");
    const img = $("lightboxImg");
    if (!lb || !img || !lightboxItems.length) return;
    const item = lightboxItems[lightboxIndex] || lightboxItems[0];
    img.src = item.src;
    img.alt = item.caption || "Preview";
    lb.classList.toggle("has-gallery", lightboxItems.length > 1);
    const capBar = $("lightboxCaptionBar");
    const capTxt = $("lightboxCaptionText");
    const capCnt = $("lightboxCounter");
    if (capTxt) capTxt.textContent = item.caption || "";
    if (capCnt) {
      capCnt.textContent = lightboxItems.length > 1 ? ((lightboxIndex + 1) + " / " + lightboxItems.length) : "";
      capCnt.style.display = lightboxItems.length > 1 ? "inline-block" : "none";
    }
    if (capBar) capBar.style.display = item.caption || lightboxItems.length > 1 ? "flex" : "none";
  }

  function openLightbox(src, alt, gallery, startIdx) {
    const lb = $("lightbox");
    if (!lb) return;
    if (Array.isArray(gallery) && gallery.length > 0) {
      lightboxItems = gallery;
      lightboxIndex = Math.max(0, Math.min(gallery.length - 1, startIdx || 0));
    } else if (src) {
      lightboxItems = [{ src: src, caption: alt || "" }];
      lightboxIndex = 0;
    } else {
      return;
    }
    renderLightboxItem();
    lb.classList.add("open");
    document.body.style.overflow = "hidden";
  }

  function navigateLightbox(delta) {
    if (lightboxItems.length <= 1) return;
    lightboxIndex = (lightboxIndex + delta + lightboxItems.length) % lightboxItems.length;
    renderLightboxItem();
  }

  function closeLightbox() {
    const lb = $("lightbox");
    if (!lb) return;
    lb.classList.remove("open");
    document.body.style.overflow = "";
  }

  /* ==================== 15-SECOND INTERACTIVE DMS PRODUCT FINDER ==================== */
  let finderBiz = "retail";
  let finderScale = "solo";

  function renderProductFinder() {
    const card = $("finderResultCard");
    if (!card) return;
    const isFr = currentLang === "fr";
    const key = finderBiz + ":" + finderScale;

    const specs = {
      "retail:solo": {
        theme: "theme-cash",
        plan: "Solo",
        btnClass: "btn btn-emerald",
        href: "#download",
        kickerAr: "التوصية المثالية لمحلك",
        kickerFr: "Recommandation idéale",
        titleAr: "Click Cash v2.0 PRO — Solo",
        titleFr: "Click Cash v2.0 PRO — Solo",
        subAr: "رخصة دائمة لحاسوب واحد تشمل 8 وثائق رسمية، بوابة PIN للموظفين وتصريح G50.",
        subFr: "Licence perpétuelle 1 PC avec 8 documents officiels, portail PIN employés et G50.",
        price: "15 000 DA",
        noteAr: "دفعة واحدة مدى الحياة • تجربة 15 يوم مجاناً",
        noteFr: "Paiement unique à vie • Essai 15 jours offert",
        perksAr: ["100% أوفلاين بتشفير AES-256 بدون اشتراك", "طباعة A4 و80mm بتوفير 90% حبر + سكانر QR", "تثبيت وتدريب عن بُعد عبر AnyDesk (58 ولاية)"],
        perksFr: ["100% hors-ligne chiffré AES-256 sans abonnement", "Impression A4/80mm -90% d'encre + scanner QR", "Installation à distance via AnyDesk (58 wilayas)"],
        exploreAr: "تحميل النسخة التجريبية",
        exploreFr: "Télécharger l'essai"
      },
      "retail:lan": {
        theme: "theme-cash",
        plan: "Multi-Caisses",
        btnClass: "btn btn-emerald",
        href: "#pricing",
        kickerAr: "الأفضل لعدة كاشيرات LAN",
        kickerFr: "Idéal Multi-Caisses LAN",
        titleAr: "Click Cash v2.0 PRO — Multi-Caisses",
        titleFr: "Click Cash v2.0 PRO — Multi-Caisses",
        subAr: "اربط 2 إلى 3 كاشيرات على نفس الشبكة المحلية بسعر 3,000 دج فقط لكل كاشير إضافي.",
        subFr: "Reliez 2 à 3 caisses en réseau local pour seulement 3 000 DA par poste additionnel.",
        price: "18 000 – 21 000 DA",
        noteAr: "15 000 DA الرئيسي + 3 000 DA / كاشير إضافي",
        noteFr: "15 000 DA poste principal + 3 000 DA / caisse",
        perksAr: ["مزامنة لحظية بين الصناديق بدون إنترنت", "فصل صلاحيات البائعين وإخفاء الأرباح", "إعداد شبكة LAN وتجربة كاملة عبر AnyDesk"],
        perksFr: ["Synchronisation temps réel en LAN sans Internet", "Rôles caissiers sécurisés & bénéfices masqués", "Configuration LAN & formation AnyDesk offertes"],
        exploreAr: "عرض تفاصيل الباقة",
        exploreFr: "Voir le détail du pack"
      },
      "retail:vip": {
        theme: "theme-cash",
        plan: "VIP",
        btnClass: "btn btn-emerald",
        href: "#pricing",
        kickerAr: "للشركات وتجار الجملة VIP",
        kickerFr: "Entreprises & Grossistes VIP",
        titleAr: "Click Cash v2.0 PRO — الذهبية VIP",
        titleFr: "Click Cash v2.0 PRO — Pack VIP",
        subAr: "النظام الكامل + متابعة VIP لمدة سنة + نقل منتجاتك من Excel وتخصيص الفاتورة مجاناً.",
        subFr: "Logiciel complet + support prioritaire 1 an + import Excel et personnalisation facture.",
        price: "25 000 DA",
        noteAr: "15 000 تطبيق + 10 000 متابعة وتحديثات كبرى",
        noteFr: "15 000 DA logiciel + 10 000 DA VIP & mises à jour",
        perksAr: ["أولوية دعم فني فوري لمدة سنة كاملة", "وصول مجاني لكل التحديثات الكبرى v3.0", "إعداد Telegram Backup + نقل بياناتك من Excel"],
        perksFr: ["Support VIP prioritaire pendant 12 mois", "Mises à jour majeures incluses", "Configuration Telegram Backup + import Excel offert"],
        exploreAr: "استكشف باقة VIP",
        exploreFr: "Découvrir le pack VIP"
      },
      "resto:solo": {
        theme: "theme-resto",
        plan: "Resto-PRO",
        btnClass: "btn btn-amber",
        href: "resto.html",
        kickerAr: "الأكثر طلباً للمطاعم والمقاهي",
        kickerFr: "N°1 Restaurants & Cafés",
        titleAr: "Resto Click POS v1.0 — PRO مدى الحياة",
        titleFr: "Resto Click POS v1.0 — Pack PRO à vie",
        subAr: "كاشير لمسي + خريطة طاولات + شاشة مطبخ KDS وقائمة QR ونادل مجاناً عبر Wi-Fi المطعم.",
        subFr: "Caisse tactile + plan de salle + KDS cuisine, menu QR et serveur inclus gratuitement en LAN.",
        price: "22 000 DA",
        noteAr: "عرض الإطلاق مدى الحياة (أو تقسيط 12 000 × 2)",
        noteFr: "Offre lancement à vie (ou 2× 12 000 DA)",
        perksAr: ["شاشات KDS وهواتف النُدل وقائمة QR بدون رسوم إضافية", "خصم تلقائي للمكونات بالوصفات (FEFO) والرواتب", "تجربة مجانية 15 يوم أو 50 طلباً مدفوعاً"],
        perksFr: ["KDS, smartphones serveurs & menu QR illimités inclus", "Stock automatique par fiches recettes FEFO & paie", "Essai complet 15 jours ou 50 commandes offert"],
        exploreAr: "فتح صفحة Resto Click",
        exploreFr: "Ouvrir Resto Click"
      },
      "resto:lan": {
        theme: "theme-resto",
        plan: "Resto-PRO",
        btnClass: "btn btn-amber",
        href: "resto.html#lan",
        kickerAr: "شبكة مطعم كاملة بـ 0 دج إضافي",
        kickerFr: "Réseau Salle & Cuisine 0 DA en plus",
        titleAr: "Resto Click POS — PRO + شبكة KDS/QR",
        titleFr: "Resto Click POS — PRO + Écosystème LAN",
        subAr: "جهاز رئيسي واحد يشغّل شاشات المطبخ والبار وهواتف النُدل وقائمة QR للطاولات مجاناً.",
        subFr: "Un seul PC maître connecte écrans cuisine KDS, bar, serveurs et QR tables gratuitement.",
        price: "22 000 DA",
        noteAr: "0 دج رسوم إضافية على شاشات المطبخ والنُدل!",
        noteFr: "0 DA de frais par écran KDS ou serveur connecté !",
        perksAr: ["ربط WebSocket فوري 100% أوفلاين على Wi-Fi", "توجيه تلقائي لتذاكر المطبخ والمقهى والمشويات", "خيار الدفع على دفعتين 12 000 DA × 2 متاح"],
        perksFr: ["Sync WebSocket locale 100% hors-ligne en Wi-Fi", "Routage automatique cuisine / bar / grillades", "Paiement sécurisé en 2 fois (12 000 DA × 2)"],
        exploreAr: "اكتشف شبكة المطعم",
        exploreFr: "Voir l'écosystème LAN"
      },
      "resto:vip": {
        theme: "theme-resto",
        plan: "Resto-Enterprise",
        btnClass: "btn btn-amber",
        href: "resto.html#resto-pricing",
        kickerAr: "لسلاسل المطاعم والمطابخ المركزية",
        kickerFr: "Chaînes & Cuisines Centrales",
        titleAr: "Resto Click POS — Enterprise الفروع",
        titleFr: "Resto Click POS — Enterprise Multi-Branches",
        subAr: "رخصتان دائمتان لفرعين + مزامنة الفروع + إدخال قائمتك والوصفات وإعداد الطابعات مجاناً.",
        subFr: "2 licences perpétuelles + sync multi-branches + saisie menu/recettes et config offertes.",
        price: "42 000 DA",
        noteAr: "فرعان دائمان (+ 8 000 DA لكل فرع إضافي)",
        noteFr: "2 branches à vie (+ 8 000 DA / branche supp.)",
        perksAr: ["تقارير مجمّعة للأرباح وتحويل مخزون بين الفروع", "إدخال القائمة المصوّرة والوصفات مجاناً من فريقنا", "دعم VIP بأولوية قصوى وتدريب كامل للطاقم"],
        perksFr: ["Rapports consolidés & transferts inter-branches", "Saisie de votre menu illustré & fiches offerte", "Support VIP prioritaire & formation équipe"],
        exploreAr: "عرض باقة Enterprise",
        exploreFr: "Voir le pack Enterprise"
      },
      "apparel:solo": {
        theme: "theme-stockpro",
        plan: "StockPro-Solo",
        btnClass: "btn btn-gold-atelier",
        href: "stockpro.html",
        kickerAr: "مصمّم خصيصاً لبوتيكات الملابس والأحذية",
        kickerFr: "Conçu pour Mode & Chaussures",
        titleAr: "StockPro Atelier v5.3 — Solo PC",
        titleFr: "StockPro Atelier v5.3 — Solo PC",
        subAr: "مصفوفة المقاسات والألوان + تصدير طرود Yalidine/ZR Express + عدّاد النقود وتقرير واتساب.",
        subFr: "Matrice tailles/couleurs + export colis Yalidine/ZR Express + compteur billets & WhatsApp.",
        price: "15 000 DA",
        noteAr: "نفس تسعيرة Click Cash • مدى الحياة بدون اشتراك",
        noteFr: "Tarif aligné Click Cash • Paiement unique à vie",
        perksAr: ["تصدير CSV جاهز لـ Yalidine وZR Express وMaystro", "طباعة باركود المقاسات + إيصال هدايا + موارد بشرية", "حماية ECDSA P-256 + خزنة تشفير AES-256"],
        perksFr: ["Export CSV prêt pour Yalidine, ZR Express & Maystro", "Étiquettes code-barres tailles + ticket cadeau + RH", "Protection ECDSA P-256 + Coffre AES-256"],
        exploreAr: "فتح صفحة StockPro v5.3",
        exploreFr: "Ouvrir StockPro v5.3"
      },
      "apparel:lan": {
        theme: "theme-stockpro",
        plan: "StockPro-LAN",
        btnClass: "btn btn-gold-atelier",
        href: "stockpro.html#stockpro-pricing",
        kickerAr: "الأكثر طلباً لمحلات الألبسة الكبيرة",
        kickerFr: "Le plus choisi en boutique",
        titleAr: "StockPro Atelier v5.3 — LAN Multi-POS",
        titleFr: "StockPro Atelier v5.3 — LAN Multi-POS",
        subAr: "اربط كاشير المحل مع تابلت أو هاتف البائعين في الصالة لفحص المقاسات والبيع فوراً عبر Wi-Fi.",
        subFr: "Connectez caisse principale & tablettes vendeurs en Wi-Fi local pour vendre et inventorier.",
        price: "18 000 – 21 000 DA",
        noteAr: "15 000 DA الرئيسي + 3 000 DA / جهاز إضافي",
        noteFr: "15 000 DA maître + 3 000 DA / poste supp.",
        perksAr: ["جسر LAN آمن محمي برمز ربط ومنع التخمين", "تقارير ربحية العلامات التجارية والمواسم + واتساب", "جرد جزئي آمن + نسخ موديلات (Clone) بنقرة"],
        perksFr: ["Pont LAN sécurisé avec jeton & anti-brute-force", "Rentabilité marques/saisons + rapport Z WhatsApp", "Inventaire partiel sécurisé + clonage modèles"],
        exploreAr: "عرض باقة LAN",
        exploreFr: "Voir le pack LAN"
      },
      "apparel:vip": {
        theme: "theme-stockpro",
        plan: "StockPro-VIP",
        btnClass: "btn btn-gold-atelier",
        href: "stockpro.html#stockpro-pricing",
        kickerAr: "لسلاسل البوتيكات والفروع المتعددة",
        kickerFr: "Réseaux de Boutiques Multi-Sites",
        titleAr: "StockPro Atelier v5.3 — Enterprise VIP",
        titleFr: "StockPro Atelier v5.3 — Enterprise VIP",
        subAr: "مزامنة الفروع المشفّرة .spsync بدون خادم سحابي + تخصيص التذكرة وتثبيت عن بُعد.",
        subFr: "Synchronisation chiffrée .spsync entre succursales sans serveur cloud + support VIP.",
        price: "25 000 DA",
        noteAr: "15 000 التطبيق + 10 000 مزامنة الفروع وVIP",
        noteFr: "15 000 DA logiciel + 10 000 DA Sync & VIP",
        perksAr: ["تحويل بضاعة ومزامنة مبيعات بين الفروع بضغطة زر", "أولوية في التحديثات والميزات المستقبلية", "تثبيت وتصميم ملصقات الباركود والتذكرة عن بُعد"],
        perksFr: ["Transferts stock & sync inter-boutiques chiffrée", "Priorité mises à jour et nouvelles fonctionnalités", "Config étiquettes, imprimantes & ticket offerte"],
        exploreAr: "استكشف باقة VIP",
        exploreFr: "Découvrir StockPro VIP"
      }
    };

    const rec = specs[key] || specs["retail:solo"];
    card.className = "finder-result " + rec.theme;
    if ($("productFinder")) {
      $("productFinder").setAttribute("data-finder-theme", rec.theme.replace("theme-", ""));
    }
    if ($("finderKicker")) $("finderKicker").textContent = isFr ? rec.kickerFr : rec.kickerAr;
    if ($("finderTitle")) $("finderTitle").textContent = isFr ? rec.titleFr : rec.titleAr;
    if ($("finderSub")) $("finderSub").textContent = isFr ? rec.subFr : rec.subAr;
    if ($("finderPrice")) $("finderPrice").textContent = rec.price;
    if ($("finderPriceNote")) $("finderPriceNote").textContent = isFr ? rec.noteFr : rec.noteAr;
    if ($("finderPerks")) {
      const list = isFr ? rec.perksFr : rec.perksAr;
      $("finderPerks").innerHTML = list.map(function (t) { return "<li>" + t + "</li>"; }).join("");
    }
    const exploreBtn = $("finderExploreBtn");
    if (exploreBtn) {
      exploreBtn.href = rec.href;
      exploreBtn.className = rec.btnClass;
      exploreBtn.textContent = isFr ? rec.exploreFr : rec.exploreAr;
    }
    const waBtn = $("finderWaBtn");
    if (waBtn) {
      waBtn.textContent = isFr ? "Commander sur WhatsApp" : "اطلب العرض عبر واتساب";
      waBtn.setAttribute("data-finder-plan", rec.plan);
      waBtn.setAttribute("data-finder-label", isFr ? rec.titleFr : rec.titleAr);
    }
  }

  function initProductFinder() {
    if (!$("productFinder")) return;
    document.querySelectorAll("[data-finder-biz]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        finderBiz = btn.getAttribute("data-finder-biz") || "retail";
        document.querySelectorAll("[data-finder-biz]").forEach(function (b) {
          b.classList.toggle("active", b === btn);
        });
        renderProductFinder();
      });
    });
    document.querySelectorAll("[data-finder-scale]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        finderScale = btn.getAttribute("data-finder-scale") || "solo";
        document.querySelectorAll("[data-finder-scale]").forEach(function (b) {
          b.classList.toggle("active", b === btn);
        });
        renderProductFinder();
      });
    });
    if ($("finderWaBtn")) {
      $("finderWaBtn").addEventListener("click", function () {
        const plan = this.getAttribute("data-finder-plan") || "Solo";
        const label = this.getAttribute("data-finder-label") || plan;
        if ($("fPlan")) $("fPlan").value = plan;
        const msg = currentLang === "fr"
          ? "Bonjour DMS, l'assistant du site m'a recommandé : " + label + ". Je souhaite plus d'infos / activer ma licence."
          : "السلام عليكم فريق DMS، اختار لي مستشار الموقع باقة: " + label + " — أرغب في الاستفسار أو التفعيل.";
        window.open(buildWaUrl(msg), "_blank", "noopener,noreferrer");
      });
    }
    renderProductFinder();
  }

  /* ==================== AR ⇄ FR DRAG SLIDER ==================== */
  function initCompareSlider() {
    const viewport = $("compareViewport");
    const overlay = $("compareOverlay");
    const divider = $("compareDivider");
    if (!viewport || !overlay || !divider) return;

    let dragging = false;

    function updatePosition(clientX) {
      const rect = viewport.getBoundingClientRect();
      if (!rect.width) return;
      let pct = ((clientX - rect.left) / rect.width) * 100;
      pct = Math.max(4, Math.min(96, pct));
      overlay.style.clipPath = "inset(0 " + (100 - pct).toFixed(2) + "% 0 0)";
      divider.style.left = pct.toFixed(2) + "%";
    }

    viewport.addEventListener("pointerdown", function (e) {
      dragging = true;
      viewport.setPointerCapture(e.pointerId);
      updatePosition(e.clientX);
    });
    viewport.addEventListener("pointermove", function (e) {
      if (!dragging) return;
      updatePosition(e.clientX);
    });
    viewport.addEventListener("pointerup", function () { dragging = false; });
    viewport.addEventListener("pointercancel", function () { dragging = false; });
  }

  /* ==================== CLICK CASH ROI CALCULATOR ==================== */
  function updateRoiCalculator() {
    const pcsEl = $("roiPcs");
    const yearsEl = $("roiYears");
    if (!pcsEl || !yearsEl) return;

    const pcs = parseInt(pcsEl.value, 10) || 2;
    const years = parseInt(yearsEl.value, 10) || 3;
    const dict = I18N[currentLang];

    const basePrice = parseDaPrice(CFG.pricing && CFG.pricing.starter, 15000);
    const extraPrice = parseDaPrice(CFG.pricing && CFG.pricing.extraCashier, 3000);

    const subCost = pcs * years * 12 * 3500;
    const ccCost = basePrice + Math.max(0, pcs - 1) * extraPrice;
    const savings = Math.max(0, subCost - ccCost);
    const ccPct = Math.max(6, Math.min(100, Math.round((ccCost / subCost) * 100)));

    if ($("roiPcsVal")) $("roiPcsVal").textContent = pcs + " " + (pcs === 1 ? dict.roi_pc_unit : dict.roi_pcs_unit);
    if ($("roiYearsVal")) $("roiYearsVal").textContent = years + " " + (years === 1 ? dict.roi_year_unit : dict.roi_years_unit);
    if ($("roiSubCost")) $("roiSubCost").textContent = formatDa(subCost);
    if ($("roiCcCost")) $("roiCcCost").textContent = formatDa(ccCost);
    if ($("roiSavings")) $("roiSavings").textContent = formatDa(savings);
    if ($("roiCcBar")) $("roiCcBar").style.width = ccPct + "%";
    if ($("roiCcLabel")) {
      $("roiCcLabel").textContent = pcs === 1
        ? (currentLang === "fr" ? "Click Cash Solo (1 PC à vie)" : "Click Cash Solo (حاسوب واحد للأبد)")
        : "Click Cash Multi-Caisses (15 000 + " + (pcs - 1) + " × 3 000 DA)";
    }
  }

  /* ==================== RESTO CLICK ROI CALCULATOR (resto.html) ==================== */
  function updateRestoRoiCalculator() {
    const brEl = $("rcRoiBranches");
    const yrEl = $("rcRoiYears");
    if (!brEl || !yrEl) return;

    const branches = parseInt(brEl.value, 10) || 1;
    const years = parseInt(yrEl.value, 10) || 3;
    const dict = I18N[currentLang];

    const rcP = (CFG.restoClick && CFG.restoClick.pricing) || {};
    const proOnce = parseDaPrice(rcP.pro, 22000);
    const entPrice = parseDaPrice(rcP.enterprise, 42000);
    const extraBr = parseDaPrice(rcP.extraBranch, 8000);

    const subCost = branches * years * 12 * 5000;
    const rcCost = branches === 1 ? proOnce : entPrice + Math.max(0, branches - 2) * extraBr;
    const savings = Math.max(0, subCost - rcCost);
    const rcPct = Math.max(6, Math.min(100, Math.round((rcCost / subCost) * 100)));

    if ($("rcRoiBranchesVal")) $("rcRoiBranchesVal").textContent = branches + " " + (branches === 1 ? dict.rc_br_unit : dict.rc_brs_unit);
    if ($("rcRoiYearsVal")) $("rcRoiYearsVal").textContent = years + " " + (years === 1 ? dict.roi_year_unit : dict.roi_years_unit);
    if ($("rcRoiSubCost")) $("rcRoiSubCost").textContent = formatDa(subCost);
    if ($("rcRoiCost")) $("rcRoiCost").textContent = formatDa(rcCost);
    if ($("rcRoiSavings")) $("rcRoiSavings").textContent = formatDa(savings);
    if ($("rcRoiBar")) $("rcRoiBar").style.width = rcPct + "%";
    if ($("rcRoiLabel")) {
      $("rcRoiLabel").textContent = branches === 1
        ? (currentLang === "fr" ? "Resto Click PRO (paiement unique à vie)" : "Resto Click PRO (دفعة واحدة مدى الحياة)")
        : (currentLang === "fr" ? "Resto Click Enterprise (" + branches + " branches à vie)" : "Resto Click Enterprise (" + branches + " فروع مدى الحياة)");
    }
  }

  /* ==================== COPY SHA-256 ==================== */
  function copySha(key, btn) {
    const hash = CFG.downloads && CFG.downloads[key] && CFG.downloads[key].sha256;
    if (!hash) return;
    const dict = I18N[currentLang];

    function markCopied() {
      btn.textContent = dict.copied_sha;
      showToast(dict.toast_sha_copied || dict.copied_sha, "success");
      setTimeout(function () {
        btn.textContent = I18N[currentLang].copy_sha;
      }, 1800);
    }

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(hash).then(markCopied).catch(markCopied);
    } else {
      const ta = document.createElement("textarea");
      ta.value = hash;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand("copy"); } catch (_) {}
      document.body.removeChild(ta);
      markCopied();
    }
  }

  /* ==================== WHATSAPP ORDER FORM ==================== */
  function handleOrderSubmit(e) {
    e.preventDefault();
    const name = ($("fName") && $("fName").value || "").trim();
    const phone = ($("fPhone") && $("fPhone").value || "").trim();
    const wilayaSel = $("fWilaya");
    const wilayaText = wilayaSel && wilayaSel.options[wilayaSel.selectedIndex]
      ? wilayaSel.options[wilayaSel.selectedIndex].textContent
      : "16";
    const planSel = $("fPlan");
    const planText = planSel && planSel.options[planSel.selectedIndex]
      ? planSel.options[planSel.selectedIndex].textContent
      : "PRO";
    const notes = ($("fNotes") && $("fNotes").value || "").trim();

    if (!name || !phone) {
      showToast(I18N[currentLang].form_err, "error");
      if (!name && $("fName")) $("fName").focus();
      else if ($("fPhone")) $("fPhone").focus();
      return;
    }

    const planVal = planSel ? planSel.value : "";
    const isResto = IS_RESTO_PAGE || String(planVal).indexOf("Resto-") === 0;
    const isStockPro = IS_STOCKPRO_PAGE || String(planVal).indexOf("StockPro-") === 0;
    const productTitle = isStockPro
      ? "StockPro Atelier v5.3.5"
      : (isResto ? "Resto Click POS v1.0" : "Click Cash v2.0 PRO");

    const lines = currentLang === "fr"
      ? [
          "Bonjour DMS — Demande " + productTitle + " :",
          "• Nom / Établissement : " + name,
          "• Téléphone : " + phone,
          "• Wilaya : " + wilayaText,
          "• Pack choisi : " + planText,
          notes ? "• Notes : " + notes : ""
        ].filter(Boolean)
      : [
          "السلام عليكم فريق DMS — طلب رخصة " + productTitle + ":",
          "• الاسم / المحل أو المطعم: " + name,
          "• الهاتف: " + phone,
          "• الولاية: " + wilayaText,
          "• الباقة المطلوبة: " + planText,
          notes ? "• ملاحظات: " + notes : ""
        ].filter(Boolean);

    window.open(buildWaUrl(lines.join("\n")), "_blank", "noopener,noreferrer");
  }

  /* ==================== SCROLL REVEAL, PROGRESS BAR, SCROLL-SPY & COUNTERS ==================== */
  function initRevealAndScroll() {
    const nav = $("navbar");
    const prog = $("scrollProgress");
    const spyLinks = Array.from(document.querySelectorAll('.nav-links a[href^="#"]:not(.nav-product-pill)'));
    const spySections = spyLinks
      .map(function (a) {
        const id = a.getAttribute("href").slice(1);
        const sec = id ? document.getElementById(id) : null;
        return sec ? { link: a, sec: sec } : null;
      })
      .filter(Boolean);

    function revealVisibleNow() {
      const vhNow = window.innerHeight || 900;
      document.querySelectorAll(".reveal.reveal-pending").forEach(function (el) {
        const rect = el.getBoundingClientRect();
        if (rect.top <= vhNow + 140) {
          el.classList.add("visible");
          el.classList.remove("reveal-pending");
        }
      });
    }

    function onScroll() {
      const y = window.scrollY || 0;
      if (nav) nav.classList.toggle("scrolled", y > 12);
      if (prog) {
        const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
        prog.style.transform = "scaleX(" + Math.min(1, Math.max(0, y / max)).toFixed(4) + ")";
      }
      if (spySections.length) {
        let activeLink = null;
        for (let i = 0; i < spySections.length; i++) {
          if (spySections[i].sec.getBoundingClientRect().top <= 140) {
            activeLink = spySections[i].link;
          }
        }
        spyLinks.forEach(function (a) {
          a.classList.toggle("is-current", a === activeLink);
        });
      }
      revealVisibleNow();
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("hashchange", function () { setTimeout(revealVisibleNow, 60); });
    onScroll();

    // Smooth KPI number count-up (respects prefers-reduced-motion)
    const reducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const countEls = document.querySelectorAll("[data-count-to]");
    if (countEls.length && !reducedMotion && "IntersectionObserver" in window) {
      const cio = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          const el = entry.target;
          const target = parseInt(el.getAttribute("data-count-to"), 10);
          if (!Number.isFinite(target)) return;
          cio.unobserve(el);
          const start = performance.now();
          const dur = 850;
          function tick(now) {
            const p = Math.min(1, (now - start) / dur);
            const eased = 1 - Math.pow(1 - p, 3);
            el.textContent = String(Math.round(target * eased));
            if (p < 1) requestAnimationFrame(tick);
          }
          requestAnimationFrame(tick);
        });
      }, { threshold: 0.4 });
      countEls.forEach(function (el) { cio.observe(el); });
    }

    const revealEls = document.querySelectorAll(".reveal");
    if ("IntersectionObserver" in window) {
      const vh = window.innerHeight || 900;
      const io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            io.unobserve(entry.target);
          }
        });
      }, { threshold: 0.02, rootMargin: "0px 0px 40px 0px" });

      revealEls.forEach(function (el) {
        const rect = el.getBoundingClientRect();
        if (rect.top > vh + 80) {
          el.classList.add("reveal-pending");
          io.observe(el);
        } else {
          el.classList.add("visible");
        }
      });
    } else {
      revealEls.forEach(function (el) { el.classList.add("visible"); });
    }
  }

  /* ==================== INIT & EVENT BINDINGS ==================== */
  function init() {
    document.querySelectorAll(".stage-tab:not(.resto-stage-tab):not(.sp-stage-tab)").forEach(function (btn) {
      btn.addEventListener("click", function () {
        setStageScreen(btn.getAttribute("data-screen"));
      });
    });

    document.querySelectorAll(".sp-stage-tab").forEach(function (btn) {
      btn.addEventListener("click", function () {
        setStockProStageScreen(btn.getAttribute("data-sp-screen"));
      });
    });

    const openSpZoom = function () {
      const keys = Object.keys(STOCKPRO_STAGE_SCREENS);
      const idx = Math.max(0, keys.indexOf(activeStockProStageKey));
      const gallery = keys.map(function (k) {
        const it = STOCKPRO_STAGE_SCREENS[k];
        return { src: it.src, caption: currentLang === "fr" ? it.title_fr : it.title_ar };
      });
      openLightbox(null, null, gallery, idx);
    };
    if ($("spStageScreenBox")) {
      $("spStageScreenBox").addEventListener("click", openSpZoom);
      $("spStageScreenBox").addEventListener("keydown", function (e) {
        if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openSpZoom(); }
      });
    }
    if ($("spStageZoomBtn")) $("spStageZoomBtn").addEventListener("click", openSpZoom);

    document.querySelectorAll("[data-zoom-src]").forEach(function (trigger) {
      trigger.addEventListener("click", function () {
        openLightbox(
          trigger.getAttribute("data-zoom-src"),
          trigger.getAttribute("data-zoom-alt") || "StockPro Promo"
        );
      });
    });

    document.querySelectorAll(".resto-stage-tab").forEach(function (btn) {
      btn.addEventListener("click", function () {
        setRestoStageScreen(btn.getAttribute("data-resto-screen"));
      });
    });

    const openRestoZoom = function () {
      const keys = Object.keys(RESTO_STAGE_SCREENS);
      const idx = Math.max(0, keys.indexOf(activeRestoStageKey));
      const gallery = keys.map(function (k) {
        const it = RESTO_STAGE_SCREENS[k];
        return {
          src: currentLang === "fr" ? it.imgFr : it.imgAr,
          caption: currentLang === "fr" ? it.titleFr : it.titleAr
        };
      });
      openLightbox(null, null, gallery, idx);
    };
    if ($("restoStageScreenBox")) {
      $("restoStageScreenBox").addEventListener("click", openRestoZoom);
      $("restoStageScreenBox").addEventListener("keydown", function (e) {
        if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openRestoZoom(); }
      });
    }
    if ($("restoStageZoomBtn")) $("restoStageZoomBtn").addEventListener("click", openRestoZoom);

    document.querySelectorAll(".print-tab").forEach(function (btn) {
      btn.addEventListener("click", function () {
        setPrintPreview(btn.getAttribute("data-print"));
      });
    });

    const openStageZoom = function () {
      const keys = Object.keys(STAGE_SCREENS);
      const idx = Math.max(0, keys.indexOf(activeStageKey));
      const gallery = keys.map(function (k) {
        const it = STAGE_SCREENS[k];
        return {
          src: currentLang === "fr" ? it.imgFr : it.imgAr,
          caption: currentLang === "fr" ? it.titleFr : it.titleAr
        };
      });
      openLightbox(null, null, gallery, idx);
    };
    if ($("stageScreenBox")) {
      $("stageScreenBox").addEventListener("click", openStageZoom);
      $("stageScreenBox").addEventListener("keydown", function (e) {
        if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openStageZoom(); }
      });
    }
    if ($("stageZoomBtn")) $("stageZoomBtn").addEventListener("click", openStageZoom);

    const openPrintZoom = function () {
      const keys = Object.keys(PRINT_SAMPLES);
      const idx = Math.max(0, keys.indexOf(activePrintKey));
      const gallery = keys.map(function (k) {
        const it = PRINT_SAMPLES[k];
        return { src: it.img, caption: currentLang === "fr" ? it.captionFr : it.captionAr };
      });
      openLightbox(null, null, gallery, idx);
    };
    if ($("printSheetBox")) {
      $("printSheetBox").addEventListener("click", openPrintZoom);
      $("printSheetBox").addEventListener("keydown", function (e) {
        if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openPrintZoom(); }
      });
    }

    if ($("lightboxClose")) $("lightboxClose").addEventListener("click", closeLightbox);
    if ($("lightboxPrev")) $("lightboxPrev").addEventListener("click", function () { navigateLightbox(-1); });
    if ($("lightboxNext")) $("lightboxNext").addEventListener("click", function () { navigateLightbox(1); });
    if ($("lightbox")) {
      $("lightbox").addEventListener("click", function (e) {
        if (e.target === $("lightbox")) closeLightbox();
      });
    }
    document.addEventListener("keydown", function (e) {
      const lb = $("lightbox");
      if (!lb || !lb.classList.contains("open")) return;
      if (e.key === "Escape") closeLightbox();
      else if (e.key === "ArrowLeft") navigateLightbox(-1);
      else if (e.key === "ArrowRight") navigateLightbox(1);
    });

    if ($("roiPcs")) $("roiPcs").addEventListener("input", updateRoiCalculator);
    if ($("roiYears")) $("roiYears").addEventListener("input", updateRoiCalculator);
    if ($("rcRoiBranches")) $("rcRoiBranches").addEventListener("input", updateRestoRoiCalculator);
    if ($("rcRoiYears")) $("rcRoiYears").addEventListener("input", updateRestoRoiCalculator);
    if ($("spRoiPcs")) $("spRoiPcs").addEventListener("input", updateStockProRoiCalculator);
    if ($("spRoiYears")) $("spRoiYears").addEventListener("input", updateStockProRoiCalculator);

    document.querySelectorAll(".choose-plan-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        const plan = btn.getAttribute("data-plan");
        if ($("fPlan") && plan) $("fPlan").value = plan;
        showToast((I18N[currentLang] && I18N[currentLang].toast_plan_selected) || "OK", "success");
        const contact = $("contact");
        if (contact) contact.scrollIntoView({ behavior: "smooth" });
        setTimeout(function () {
          if ($("fName")) $("fName").focus();
        }, 450);
      });
    });

    document.querySelectorAll("[data-copy-sha]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        copySha(btn.getAttribute("data-copy-sha"), btn);
      });
    });

    if ($("themeToggle")) {
      $("themeToggle").addEventListener("click", function () {
        applyTheme(currentTheme === "dark" ? "light" : "dark");
      });
    }
    if ($("langToggle")) {
      $("langToggle").addEventListener("click", function () {
        applyLanguage(currentLang === "fr" ? "ar" : "fr");
      });
    }

    const menuBtn = $("mobileMenuBtn");
    const navLinks = $("navLinks");
    if (menuBtn && navLinks) {
      menuBtn.innerHTML = SVG_MENU;
      menuBtn.addEventListener("click", function () {
        const open = navLinks.classList.toggle("open");
        menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
        menuBtn.innerHTML = open ? SVG_CLOSE : SVG_MENU;
      });
      navLinks.querySelectorAll("a").forEach(function (link) {
        link.addEventListener("click", function () {
          navLinks.classList.remove("open");
          menuBtn.setAttribute("aria-expanded", "false");
          menuBtn.innerHTML = SVG_MENU;
        });
      });
    }

    if ($("orderForm")) $("orderForm").addEventListener("submit", handleOrderSubmit);

    initCompareSlider();
    initProductFinder();
    initRevealAndScroll();
    applyLanguage(currentLang);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
