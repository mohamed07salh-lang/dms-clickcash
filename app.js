/* =========================================================================
   DMS & Click Cash v2.0 PRO — Interactive Application Controller
   100% Static • Zero Dependencies • Full AR (RTL) ⇄ FR (LTR) & Dark Mode
   ========================================================================= */
(function () {
  "use strict";

  const CFG = window.DMS_CONFIG || {
    brandName: "DMS",
    productName: "Click Cash",
    version: "v2.0.0",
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
        fileName: "ClickCash-Setup-v2.0.0.exe",
        sizeMb: "50.4 MB",
        url: "https://github.com/mohamed07salh-lang/dms-clickcash/releases/download/v2.0.0/ClickCash-Setup-v2.0.0.exe",
        sha256: "BDBA393D4CBBF0B147679F34BBEAAEBE8ABB3ADB1F24CBAA7C0B9BE3CE8E2E6C"
      },
      portable: {
        fileName: "ClickCash-v2.0.0-Portable.zip",
        sizeMb: "70.4 MB",
        url: "https://github.com/mohamed07salh-lang/dms-clickcash/releases/download/v2.0.0/ClickCash-v2.0.0-Portable.zip",
        sha256: "9BE8CD47D38FDDCC3249CA97D256071F6B74AE0238628C1B12E58EC101FB0746"
      }
    },
    pricing: {
      starter: "15 000 DA",
      pro: "15 000 DA",
      extraCashier: "3 000 DA",
      enterprise: "25 000 DA",
      vipAddon: "10 000 DA"
    }
  };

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

  /* ==================== STAGE SCREENS & PRINT SAMPLES ==================== */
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

  /* ==================== RESTO CLICK POS v1.0 REAL 6-SCREEN SHOWCASE ==================== */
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

  /* ==================== FULL BILINGUAL I18N DICTIONARY ==================== */
  const I18N = {
    ar: {
      page_title: "DMS — Click Cash v2.0 PRO & Resto Click POS v1.0 | أنظمة نقاط البيع والمطاعم الجزائرية",
      brand_sub: "Click Cash v2.0 • Resto Click POS",
      nav_preview: "Click Cash",
      nav_resto: "🍽️ Resto Click",
      nav_features: "المزايا",
      nav_printing: "الفواتير",
      nav_pricing: "الأسعار",
      nav_services: "خدمات DMS",
      nav_download: "التحميل",
      nav_contact: "التواصل",
      nav_cta: "تحميل النسخة",

      suite_cc_sub: "للمحلات، السوبرماركت وتجار الجملة • 15 000 DA",
      suite_rc_sub: "للمطاعم، المقاهي والفاست فود • 18 000 DA",
      suite_new: "جديد ✨",

      hero_pill: "جديد v2.0 PRO • بوابة موظفين آمنة + 8 وثائق رسمية + طباعة اقتصادية",
      hero_h1: 'النظام الجزائري <span class="accent-word">الأذكى</span> لنقاط البيع والمحاسبة',
      hero_lead: "صُمم خصيصاً للمحلات، تجار الجملة والشركات في الجزائر. يعمل 100% أوفلاين بتشفير AES-256، يحمي أرباحك عن العمال ببوابة دخول آمنة، ويطبع 8 وثائق تجارية رسمية بتوفير 90% من الحبر — برخصة مدى الحياة بدون أي اشتراك شهري.",
      hero_cta_dl: "⬇ تحميل Click Cash v2.0 PRO",
      hero_cta_order: "💬 اطلب نسختك عبر واتساب",
      trust_1: "دفع لمرة واحدة للأبد",
      trust_2: "100% أوفلاين وآمن AES-256",
      trust_3: "عربي / فرنسي بنقرة واحدة",
      trust_4: "تثبيت ودعم عبر 58 ولاية",

      tab_portal: "🔐 بوابة الدخول الآمنة",
      tab_pos: "🛒 نقطة البيع السريعة",
      tab_stats: "📊 الحصيلة والأرباح",
      tab_clients: "👥 العملاء والديون",
      tab_suppliers: "🚚 الموردون والمشتريات",
      stage_zoom: "🔍 تكبير بدقة كاملة",

      metric_1: "ولاية جزائرية — دعم وتنصيب",
      metric_2: "أوفلاين بدون انقطاع إنترنت",
      metric_3: "اشتراك شهري — ملكية للأبد",
      metric_4: "توفير في حبر الطباعة A4 / 80mm",

      feat_eyebrow: "⚡ صُمم لسرعة الكاشير وأمان صاحب المحل",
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

      print_eyebrow: "🖨️ محرك طباعة سويسري موفّر للحبر",
      print_h2: "8 وثائق رسمية للبيع والشراء بتوفير 90% من الحبر",
      print_sub: "تصميم أبيض وأسود نقي بخطوط هندسية متطابقة للطباعة الليزرية والحرارية، يدعم الشعار التلقائي بتدرج الرمادي، كود QR للتحقق، البيانات الجبائية (RC / NIF / NIS / AI)، TVA 19%، الطابع الجبائي والتفقيط بالحروف.",
      docs_sales_h: "📤 4 وثائق مبيعات رسمية",
      doc_s1: "فاتورة بيع رسمية",
      doc_s2: "وصل تسليم",
      doc_s3: "عرض سعر",
      doc_s4: "فاتورة شكلية",
      docs_purch_h: "📥 4 وثائق مشتريات رسمية",
      doc_p1: "فاتورة شراء رسمية",
      doc_p2: "وصل استلام",
      doc_p3: "طلب شراء",
      doc_p4: "طلب عرض أسعار",
      ptab_sale_a4: "📄 فاتورة بيع A4",
      ptab_purch_a4: "📑 فاتورة شراء A4",
      ptab_sale_80mm: "🧾 وصل حراري 80mm",
      print_zoom_hint: "🔍 اضغط على الوثيقة لتكبيرها وملاحظة دقة الطباعة الحقيقية",

      cmp_eyebrow: "🌍 ثنائي اللغة بالكامل",
      cmp_h2: "اسحب المؤشر وشاهد التحوّل الفوري بين العربية والفرنسية",
      cmp_sub: "لا حاجة لإعادة تشغيل البرنامج — بدّل بين الواجهة العربية (RTL) والفرنسية (LTR) في جزء من الثانية حسب لغة كل موظف أو عميل.",

      price_eyebrow: "💎 شفافية كاملة — بدون رسوم خفية",
      price_h2: "ادفع مرة واحدة للأبد ووفّر ميزانية محلك",
      price_sub: "جرّب حاسبة التوفير أدناه وقارن تكلفة Click Cash مع أنظمة الاشتراك الشهري السحابية.",
      roi_title: "🧮 حاسبة التوفير الحقيقي",
      roi_desc: "بافتراض متوسط اشتراك البرامج الشهرية في السوق (3 500 DA شهرياً لكل نقطة بيع):",
      roi_pcs_lbl: "عدد نقاط البيع / الحواسيب",
      roi_years_lbl: "مدة الاستخدام (بالسنوات)",
      roi_bar_sub: "تكلفة برامج الاشتراك الشهري",
      roi_bar_cc_pro: "Click Cash PRO (دفعة واحدة للأبد)",
      roi_bar_cc_ent: "Click Cash Multi-Caisses (دفعة واحدة للأبد)",
      roi_save_lbl: "💰 المبلغ الذي توفّره في جيبك",
      roi_pc_unit: "حاسوب",
      roi_pcs_unit: "حواسيب",
      roi_year_unit: "سنة",
      roi_years_unit: "سنوات",

      tier1_tag: "لحاسوب واحد — كامل المزايا",
      tier1_name: "الباقة الكاملة — Solo",
      tier1_desc: "جميع مزايا Click Cash v2.0 PRO كاملة بدون أي تقييد لنقطة بيع واحدة.",
      tier2_badge: "★ الأكثر طلباً للمحلات والسوبرماركت",
      tier2_tag: "للمحلات بأكثر من نقطة بيع (LAN)",
      tier2_name: "تعدد الكاشيرات — LAN",
      tier2_desc: "اربط عدة حواسيب في محلك بسعر عادل جداً لكل كاشير إضافي.",
      tier3_tag: "للشركات — التطبيق + المتابعة + التحديثات",
      tier3_name: "الباقة الذهبية — VIP",
      tier3_desc: "راحة بال كاملة: التطبيق + متابعة وأولوية دعم + وصول لكل التحديثات الكبرى الجديدة.",
      price_once: "دفعة واحدة مدى الحياة • بدون اشتراك",
      price_extra_cashier: "+ 3 000 DA فقط لكل كاشير إضافي • مدى الحياة",
      price_vip_sub: "15 000 تطبيق + 10 000 متابعة وتحديثات (+ 3 000 / كاشير)",
      t1_f1: "رخصة أصلية دائمة لحاسوب واحد (1 PC)",
      t1_f2: "كامل مزايا الكاشير، المخزون، العملاء والموردين",
      t1_f3: "بوابة الموظفين الآمنة (PIN) + 8 وثائق رسمية للبيع والشراء",
      t1_f4: "لوحة القيادة التنفيذية + تقارير G50 و État 104",
      t1_f5: "سكانر الباركود بالهاتف (QR) + نسخ Telegram + تثبيت أولي",
      t2_f1: "الحاسوب الرئيسي بـ 15 000 DA + كل كاشير إضافي بـ 3 000 DA فقط",
      t2_f2: "كل مزايا الباقة الكاملة بدون استثناء على جميع الأجهزة",
      t2_f3: "مزامنة فورية بين الصناديق عبر الشبكة المحلية LAN بدون إنترنت",
      t2_f4: "تعدد الصناديق (كونطوار، بنك، CCP) وسجل تدقيق كامل لكل بائع",
      t2_f5: "إعداد الشبكة المحلية وتدريب الموظفين عن بُعد عبر AnyDesk",
      t3_f1: "التطبيق الكامل (15 000 DA) + كل كاشير إضافي بـ 3 000 DA",
      t3_f2: "متابعة مستمرة ودعم فني VIP بأولوية قصوى لمدة سنة كاملة",
      t3_f3: "وصول مجاني لكل التحديثات الكبرى الجديدة (بما فيها الإصدار v3.0)",
      t3_f4: "استيراد ونقل منتجاتك وأسعارك من Excel وتخصيص الفاتورة مجاناً",
      t3_f5: "مرافقة في إعداد الطابعات والنسخ السحابي Telegram",
      btn_order_plan: "اطلب هذه الباقة",
      btn_order_pro: "اطلب باقة تعدد الكاشيرات",

      srv_eyebrow: "🏢 شركة DMS للحلول البرمجية",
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

      dl_eyebrow: "⬇ مركز التحميل الرسمي والموثّق",
      dl_h2: "حمّل تطبيقات DMS الرسمية وجرّبها مجاناً",
      dl_sub: "نسخ نظيفة ومستقلة بالكامل لنظام Windows 10/11 (64-bit) — لا تتطلب تثبيت أي برامج إضافية، مع بصمة تحقق SHA-256.",
      dl_rec: "★ موصى به • محلات",
      dl_port_badge: "بدون تثبيت",
      dl_setup_t: "Click Cash v2.0 PRO — مثبّت Windows",
      dl_setup_p: "تثبيت تلقائي سريع في 30 ثانية مع اختصار على سطح المكتب وتهيئة تلقائية لقواعد البيانات المشفّرة.",
      dl_rc_badge: "🍽️ جديد • مطاعم ومقاهي",
      dl_rc_t: "Resto Click POS v1.0 — مثبّت Windows",
      dl_rc_p: "مثبّت رسمي محصّن بـ Electron Fuses + Ed25519 + فتح تلقائي لمنفذ الشبكة 3456 + تجربة مجانية 15 يوماً أو 50 طلباً.",
      dl_rc_zip: "📦 بديل سريع لمتصفح Edge (المثبّت مضغوطاً .zip — 89.36 MB)",
      dl_port_t: "Click Cash — النسخة المحمولة ZIP",

      rc_eyebrow: "🍽️ التطبيق الثاني لشركة DMS — جديد v1.0 PRO",
      rc_h2: "Resto Click POS — النظام المتكامل للمطاعم، المقاهي والفاست فود",
      rc_sub: "مصمّم خصيصاً للمطاعم، البيتزيريا، المقاهي ومحلات الوجبات السريعة في الجزائر. يعمل 100% أوفلاين على شبكتك المحلية مع شاشة المطبخ (KDS)، قائمة QR للطاولات، تطبيق النادل وسائق التوصيل، الوصفات والمخزون والرواتب — بنفس قوة حماية Click Cash (Ed25519 + DPAPI).",
      rc_cta_dl: "⬇ تحميل Resto Click POS (تجربة مجانية)",
      rc_cta_price: "💎 عرض خطة الدفع والباقات",
      rc_t1: "تجربة مجانية: 15 يوماً أو 50 طلباً",
      rc_t2: "عربي / فرنسي / إنجليزي (دج ⇄ DA تلقائياً)",
      rc_t3: "مظهر داكن فاخر + أبيض نقي",
      rc_t4: "شاشة مطبخ KDS + QR + نادل + توصيل",
      rc_tab_pos_dark: "🍔 الكاشير اللمسي (داكن)",
      rc_tab_pos_light: "☀️ الوضع النهاري",
      rc_tab_tables: "🗺️ خريطة الصالة والطاولات",
      rc_tab_kds: "👨‍🍳 شاشة المطبخ (KDS)",
      rc_tab_qr: "📱 قائمة QR للزبائن",
      rc_tab_reports: "📊 الأرباح والتقارير",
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
      rc_price_eyebrow: "💳 خطة الدفع وباقات Resto Click POS",
      rc_price_h2: "اختر الباقة الأنسب لمطعمك أو مقهاك — بتفعيل فوري",
      rc_price_sub: "جرّب التطبيق مجاناً لمدة 15 يوماً أو 50 طلباً مدفوعاً أولاً، ثم فعّله فوراً عبر BaridiMob أو CCP أو كاش بدون أي انقطاع في بياناتك.",
      rc_t1_tag: "اشتراك سنوي مرن (أو شهري)",
      rc_t1_name: "الباقة السنوية — Flexible",
      rc_t1_desc: "مثالية للمقاهي ومحلات الفاست فود الجديدة التي تفضّل بداية بميزانية خفيفة.",
      rc_t1_sub: "سنوياً (أو ‎1 500 DA‎ شهرياً) • مفتاح مؤقت RC1T",
      rc_t1_f1: "كامل مزايا Resto Click POS بدون أي تقييد خلال مدة الاشتراك",
      rc_t1_f2: "شاشة المطبخ KDS + قائمة QR + تطبيق النادل والسائق على LAN",
      rc_t1_f3: "المخزون بالوصفات، الورديات X/Z، الرواتب وتقارير PDF / Excel",
      rc_t1_f4: "دعم فني وتحديثات طوال مدة الاشتراك",
      rc_t1_f5: "إمكانية الترقية للباقة الدائمة في أي وقت بدفع الفارق فقط",
      rc_t2_badge: "★ الأكثر مبيعاً — عرض الإطلاق",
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
      rc_t3_sub: "ترخيصان دائمان مدى الحياة (+ ‎6 000 DA‎ لكل فرع إضافي)",
      rc_t3_f1: "رخصتان دائمتان (RC1E) لفرعين + ‎6 000 DA‎ فقط لكل فرع إضافي",
      rc_t3_f2: "تفعيل وحدة مزامنة الفروع ونقل المخزون والتقارير المجمّعة",
      rc_t3_f3: "إدخال قائمة الطعام والوصفات والأسعار وضبط الطابعات مجاناً",
      rc_t3_f4: "دعم فني VIP ذو أولوية قصوى + تدريب كامل للفريق عن بُعد",
      rc_t3_f5: "سعر تفضيلي خاص عند الترقية المستقبلية للإصدار v2.0",
      rc_inst_title: "💡 تسهيل الدفع على دفعتين (لباقة PRO الدائمة)",
      rc_inst_desc: "يمكنك البدء بـ ‎10 000 DA‎ الآن (تستلم مفتاحاً مؤقتاً RC1T لمدة 30 يوماً)، وعند دفع ‎10 000 DA‎ المتبقية تستلم المفتاح الدائم مدى الحياة RC1E فوراً بدون توقف عمل المطعم.",
      rc_inst_btn: "اطلب الدفع على دفعتين",
      pay_baridi: "💳 BaridiMob (تحويل فوري)",
      pay_ccp: "🏦 CCP (بريد الجزائر)",
      pay_cash: "💵 الدفع كاش عند التثبيت",
      pay_fast: "⚡ تفعيل خلال 5 دقائق عبر واتساب 0772566016",
      opt_rc_pro: "Resto Click PRO مدى الحياة — 18 000 DA (عرض الإطلاق)",
      opt_rc_inst: "Resto Click PRO بالتقسيط الآمن — 10 000 DA × 2",
      opt_rc_annual: "Resto Click السنوية — 12 000 DA / سنة (أو 1 500 DA / شهر)",
      opt_rc_ent: "Resto Click الفروع Enterprise — 35 000 DA (فرعان + 6 000 DA / فرع)",
      dl_port_p: "فك الضغط وشغّل البرنامج مباشرة من أي مجلد أو مفتاح USB — مثالية للتجربة الفورية أو النقل بين الأجهزة.",
      copy_sha: "نسخ SHA",
      copied_sha: "✓ تم النسخ",
      dl_setup_zip: "📦 بديل سريع لمتصفح Edge (المثبّت مضغوطاً .zip — 49.9 MB)",
      dl_guide_title: "دليل التحميل والتثبيت الآمن (إذا ظهر تنبيه Edge أو Windows SmartScreen)",
      dl_guide_sub: "لأن إصدارات Click Cash v2.0 PRO و Resto Click POS v1.0 جديدة ومستقلة، قد يعرض المتصفح أو Windows رسالة تحقق احترازية — اتبع هذه الخطوات البسيطة:",
      dl_s1_t: "في متصفح Edge / Chrome",
      dl_s1_p: "إذا ظهرت رسالة «ليس شائع التحميل / n'est pas fréquemment téléchargé»: اضغط على النقاط الثلاث (•••) بجانب الملف ← «Conserver / احتفاظ» ← «Afficher plus / عرض المزيد» ← «Conserver quand même»، أو حمّل رابط (.zip) أعلاه مباشرة.",
      dl_s2_t: "عند تشغيل المثبّت (SmartScreen)",
      dl_s2_p: "إذا ظهرت نافذة Windows الزرقاء «حماية جهازك»: اضغط فقط على «معلومات إضافية / Informations complémentaires» ثم «التشغيل على أي حال / Exécuter quand même».",
      dl_s3_t: "ملف نظيف + تجربة مجانية فورية",
      dl_s3_p: "التطبيق 100% نظيف وموثّق ببصمة SHA-256 أعلاه، ويمنحك تجربة مجانية 15 يوماً أو 50 فاتورة بيع بقاعدة بيانات نظيفة جاهزة بـ 20 صنفاً مصوّراً.",

      faq_eyebrow: "❓ أسئلة شائعة",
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
      faq6_a: "نعم 100%! كل الشاشات المتصلة (المطبخ KDS، شاشة الاستلام، هواتف النُدل والسائقين، وقائمة QR للطاولات) تعمل محلياً عبر راوتر Wi-Fi داخل المطعم بدون إنترنت خارجي، وبدون أي رسوم إضافية لكل جهاز متصل، مع تجربة مجانية 15 يوماً أو 50 طلباً مدفوعاً وخيار الدفع عبر BaridiMob أو CCP أو التقسيط الآمن (10 000 DA × 2).",

      cnt_eyebrow: "📞 طلب الرخصة والاستشارة المجانية",
      cnt_h2: "تواصل مع فريق DMS عبر 58 ولاية",
      cnt_sub: "املأ النموذج في 15 ثانية وسيتم فتح محادثة واتساب مباشرة مع فريقنا لتفعيل نسختك أو حجز عرض مباشر.",
      cnt_card_h: "دعم مباشر وسريع في خدمتك",
      cnt_card_p: "فريقنا جاهز للإجابة على استفساراتك، تثبيت البرنامج عن بُعد عبر AnyDesk، وتدريبك خطوة بخطوة.",
      cnt_lbl_phone: "الهاتف وواتساب",
      cnt_lbl_email: "البريد الإلكتروني",
      cnt_lbl_area: "التغطية الجغرافية",

      f_name: "الاسم الكامل أو اسم المحل *",
      f_name_ph: "مثال: محلات النور / أمين",
      f_phone: "رقم الهاتف *",
      f_wilaya: "الولاية (58 ولاية)",
      f_plan: "الباقة أو الخدمة المطلوبة",
      opt_pro: "باقة تعدد الكاشيرات — 15 000 DA + 3 000 DA / كاشير",
      opt_starter: "الباقة الكاملة Solo — 15 000 DA (حاسوب واحد)",
      opt_ent: "الباقة الذهبية VIP — 25 000 DA (التطبيق + المتابعة والتحديثات)",
      opt_custom: "تطوير نظام خاص / موقع إلكتروني (DMS)",
      f_notes: "ملاحظات إضافية (اختياري)",
      f_notes_ph: "نوع النشاط التجاري، عدد الحواسيب أو أي سؤال...",
      f_submit: "💬 إرسال الطلب مباشرة عبر واتساب",
      form_err: "يرجى إدخال الاسم ورقم الهاتف قبل الإرسال.",
      footer_copy: "© 2026 DMS — Digital Management Solutions • Click Cash v2.0 PRO & Resto Click POS v1.0. جميع الحقوق محفوظة."
    },

    fr: {
      page_title: "DMS — Click Cash v2.0 PRO & Resto Click POS v1.0 | Solutions de Caisse & Restaurants en Algérie",
      brand_sub: "Click Cash v2.0 • Resto Click POS",
      nav_preview: "Click Cash",
      nav_resto: "🍽️ Resto Click",
      nav_features: "Fonctions",
      nav_printing: "Factures",
      nav_pricing: "Tarifs",
      nav_services: "Services",
      nav_download: "Télécharger",
      nav_contact: "Contact",
      nav_cta: "Télécharger",

      suite_cc_sub: "Commerces, supérettes & grossistes • 15 000 DA",
      suite_rc_sub: "Restaurants, cafés & fast-food • 18 000 DA",
      suite_new: "NOUVEAU ✨",

      hero_pill: "Nouveau v2.0 PRO • Portail Employés PIN + 8 Docs Officiels + Impression Éco",
      hero_h1: 'Le logiciel algérien le plus <span class="accent-word">intelligent</span> de caisse &amp; gestion',
      hero_lead: "Conçu sur mesure pour les commerces, grossistes et entreprises en Algérie. 100% hors-ligne avec chiffrement AES-256, portail de connexion sécurisé masquant vos bénéfices aux employés, et 8 documents officiels économisant 90% d'encre — licence à vie sans abonnement.",
      hero_cta_dl: "⬇ Télécharger Click Cash v2.0 PRO",
      hero_cta_order: "💬 Commander via WhatsApp",
      trust_1: "Paiement unique à vie",
      trust_2: "100% Hors-ligne & AES-256",
      trust_3: "Arabe / Français instantané",
      trust_4: "Installation sur 58 wilayas",

      tab_portal: "🔐 Portail Sécurisé PIN",
      tab_pos: "🛒 Point de Vente POS",
      tab_stats: "📊 Bilan & Bénéfices",
      tab_clients: "👥 Clients & Créances",
      tab_suppliers: "🚚 Fournisseurs & Achats",
      stage_zoom: "🔍 Agrandir en HD",

      metric_1: "Wilayas couvertes — Installation",
      metric_2: "Hors-ligne sans coupure",
      metric_3: "Abonnement mensuel — À vie",
      metric_4: "Économie d'encre A4 / 80mm",

      feat_eyebrow: "⚡ Pensé pour la vitesse en caisse et la sécurité du gérant",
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

      print_eyebrow: "🖨️ Moteur d'impression suisse économiseur d'encre",
      print_h2: "8 documents officiels Vente & Achat avec 90% d'encre en moins",
      print_sub: "Mise en page noir et blanc ultra-nette optimisée laser et thermique, logo automatique en niveaux de gris, QR code de vérification, mentions fiscales (RC / NIF / NIS / AI), TVA 19%, timbre fiscal et montant en lettres.",
      docs_sales_h: "📤 4 Documents de Vente Officiels",
      doc_s1: "Facture de vente",
      doc_s2: "Bon de livraison",
      doc_s3: "Devis commercial",
      doc_s4: "Facture proforma",
      docs_purch_h: "📥 4 Documents d'Achat Officiels",
      doc_p1: "Facture d'achat",
      doc_p2: "Bon de réception",
      doc_p3: "Bon de commande",
      doc_p4: "Demande de prix",
      ptab_sale_a4: "📄 Facture Vente A4",
      ptab_purch_a4: "📑 Facture Achat A4",
      ptab_sale_80mm: "🧾 Ticket Thermique 80mm",
      print_zoom_hint: "🔍 Cliquez sur le document pour l'inspecter en résolution réelle",

      cmp_eyebrow: "🌍 100% Bilingue instantané",
      cmp_h2: "Glissez le curseur pour comparer Arabe et Français en direct",
      cmp_sub: "Aucun redémarrage requis — basculez entre l'interface Arabe (RTL) et Française (LTR) en une fraction de seconde selon l'employé ou le client.",

      price_eyebrow: "💎 Transparence totale — Zéro frais cachés",
      price_h2: "Payez une seule fois à vie et préservez votre trésorerie",
      price_sub: "Testez notre simulateur ci-dessous et comparez Click Cash aux logiciels à abonnement mensuel.",
      roi_title: "🧮 Simulateur d'Économies Réelles",
      roi_desc: "Sur la base d'un abonnement mensuel moyen du marché (3 500 DA / mois par poste de caisse) :",
      roi_pcs_lbl: "Nombre de caisses / PC",
      roi_years_lbl: "Durée d'utilisation (années)",
      roi_bar_sub: "Coût des logiciels par abonnement",
      roi_bar_cc_pro: "Click Cash PRO (paiement unique à vie)",
      roi_bar_cc_ent: "Click Cash Multi-Caisses (paiement unique)",
      roi_save_lbl: "💰 Économie nette dans votre poche",
      roi_pc_unit: "PC",
      roi_pcs_unit: "PCs",
      roi_year_unit: "an",
      roi_years_unit: "ans",

      tier1_tag: "1 Poste — Toutes les fonctionnalités",
      tier1_name: "Pack Complet — Solo",
      tier1_desc: "Toutes les fonctions de Click Cash v2.0 PRO sans aucune restriction pour 1 PC.",
      tier2_badge: "★ Le plus populaire pour commerces & supérettes",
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

      srv_eyebrow: "🏢 Agence DMS — Digital Management Solutions",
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

      dl_eyebrow: "⬇ Centre de Téléchargement Officiel Vérifié",
      dl_h2: "Téléchargez les logiciels DMS officiels gratuitement",
      dl_sub: "Binaires autonomes pour Windows 10/11 (64-bit) — aucune dépendance externe requise, vérifiables par empreinte SHA-256.",
      dl_rec: "★ Recommandé • Retail",
      dl_port_badge: "Sans installation",
      dl_setup_t: "Click Cash v2.0 PRO — Setup Windows",
      dl_setup_p: "Installation guidée en 30 secondes avec raccourci bureau et configuration automatique de la base chiffrée.",
      dl_port_t: "Click Cash Portable — Archive ZIP",
      dl_port_p: "Décompressez et lancez depuis n'importe quel dossier ou clé USB — idéal pour un test immédiat.",
      copy_sha: "Copier SHA",
      copied_sha: "✓ Copié",
      dl_setup_zip: "📦 Alternative rapide Edge (Installateur .zip — 49.9 MB)",
      dl_guide_title: "Guide de téléchargement & installation sécurisée (Edge & Windows SmartScreen)",
      dl_rc_badge: "🍽️ Nouveau • Restos",
      dl_rc_t: "Resto Click POS v1.0 — Setup Windows",
      dl_rc_p: "Installateur officiel sécurisé (Electron Fuses + Ed25519 + pare-feu LAN 3456 auto) avec essai gratuit 15 jours ou 50 commandes.",
      dl_rc_zip: "📦 Alternative rapide Edge (Installateur .zip — 89.36 MB)",

      rc_eyebrow: "🍽️ 2ème Application DMS — Nouveau v1.0 PRO",
      rc_h2: "Resto Click POS — Le logiciel complet pour Restaurants, Cafés & Fast-Food",
      rc_sub: "Conçu sur mesure pour les restaurants, pizzerias, cafés et fast-foods en Algérie. 100% hors-ligne sur votre réseau local avec écran cuisine (KDS), menu QR sur table, apps serveur & livreur, recettes/stock et paie — protégé par Ed25519 + DPAPI.",
      rc_cta_dl: "⬇ Télécharger Resto Click POS (Essai gratuit)",
      rc_cta_price: "💎 Voir les tarifs & modalités",
      rc_t1: "Essai gratuit : 15 jours ou 50 commandes",
      rc_t2: "AR / FR / EN (دج ⇄ DA automatique)",
      rc_t3: "Mode Sombre Luxe + Clair Épuré",
      rc_t4: "KDS Cuisine + QR + Serveur + Livraison",
      rc_tab_pos_dark: "🍔 Caisse Tactile (Sombre)",
      rc_tab_pos_light: "☀️ Thème Clair",
      rc_tab_tables: "🗺️ Plan de Salle & Tables",
      rc_tab_kds: "👨‍🍳 Écran Cuisine (KDS)",
      rc_tab_qr: "📱 Menu QR Clients",
      rc_tab_reports: "📊 Bénéfices & Rapports",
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
      rc_price_eyebrow: "💳 Plan de paiement & Packs Resto Click POS",
      rc_price_h2: "Choisissez le pack idéal pour votre restaurant — activation immédiate",
      rc_price_sub: "Testez gratuitement pendant 15 jours ou 50 commandes payées, puis activez instantanément par BaridiMob, CCP ou espèces sans aucune perte de données.",
      rc_t1_tag: "Abonnement flexible annuel (ou mensuel)",
      rc_t1_name: "Pack Annuel — Flexible",
      rc_t1_desc: "Idéal pour les nouveaux cafés et fast-foods souhaitant démarrer avec un budget léger.",
      rc_t1_sub: "Par an (ou 1 500 DA / mois) • Clé temporaire RC1T",
      rc_t1_f1: "Toutes les fonctions Resto Click POS sans aucune limite pendant l'abonnement",
      rc_t1_f2: "Écran cuisine KDS + Menu QR + Serveur & Livreur sur LAN",
      rc_t1_f3: "Stock par recettes, caisses X/Z, paie et exports PDF / Excel",
      rc_t1_f4: "Support technique et mises à jour inclus pendant toute la période",
      rc_t1_f5: "Passage vers la licence à vie possible à tout moment en réglant la différence",
      rc_t2_badge: "★ Le plus populaire — Offre de lancement",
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
      rc_t3_sub: "2 licences perpétuelles à vie (+ 6 000 DA par branche supplémentaire)",
      rc_t3_f1: "2 licences perpétuelles (RC1E) incluses + 6 000 DA / branche en plus",
      rc_t3_f2: "Module synchronisation multi-branches, transferts stock & rapports consolidés",
      rc_t3_f3: "Saisie de votre menu, fiches recettes et configuration imprimantes offertes",
      rc_t3_f4: "Support VIP prioritaire + formation complète de votre équipe à distance",
      rc_t3_f5: "Tarif préférentiel garanti lors des futures mises à niveau majeures v2.0",
      rc_inst_title: "💡 Facilité de paiement en 2 fois (Pack PRO à vie)",
      rc_inst_desc: "Démarrez avec 10 000 DA aujourd'hui (clé temporaire RC1T de 30 jours), puis réglez les 10 000 DA restants pour recevoir votre clé définitive à vie RC1E sans interruption.",
      rc_inst_btn: "Demander le paiement en 2 fois",
      pay_baridi: "💳 BaridiMob (Virement instantané)",
      pay_ccp: "🏦 CCP (Algérie Poste)",
      pay_cash: "💵 Espèces à l'installation",
      pay_fast: "⚡ Activation en 5 min sur WhatsApp 0772566016",
      opt_rc_pro: "Resto Click PRO à vie — 18 000 DA (Offre lancement)",
      opt_rc_inst: "Resto Click PRO en 2 fois — 10 000 DA × 2",
      opt_rc_annual: "Resto Click Annuel — 12 000 DA / an (ou 1 500 DA / mois)",
      opt_rc_ent: "Resto Click Multi-Branches Enterprise — 35 000 DA",
      dl_guide_sub: "Nos versions Click Cash v2.0 PRO & Resto Click POS v1.0 étant récentes et indépendantes, votre navigateur ou Windows peut afficher un contrôle préventif :",
      dl_s1_t: "Dans Microsoft Edge / Chrome",
      dl_s1_p: "Si le message « n'est pas fréquemment téléchargé » apparaît : cliquez sur (•••) à côté du fichier → « Conserver » → « Afficher plus » → « Conserver quand même », ou utilisez le lien (.zip) ci-dessus.",
      dl_s2_t: "Au 1er lancement (SmartScreen)",
      dl_s2_p: "Si l'écran bleu « Windows a protégé votre ordinateur » apparaît : cliquez simplement sur « Informations complémentaires » puis « Exécuter quand même ».",
      dl_s3_t: "100% sain + Essai gratuit immédiat",
      dl_s3_p: "Binaire vérifiable par empreinte SHA-256 ci-dessus. Inclut 15 jours ou 50 ventes gratuites avec base propre et 20 catégories illustrées.",

      faq_eyebrow: "❓ Questions Fréquentes",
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
      faq6_a: "Oui à 100% ! Tous les écrans connectés (cuisine KDS, écran retrait client, smartphones serveurs/livreurs et menu QR sur table) fonctionnent sur votre Wi-Fi local sans Internet et sans frais par appareil, avec essai gratuit 15 jours ou 50 commandes et paiement BaridiMob, CCP ou 2 tranches (10 000 DA × 2).",

      cnt_eyebrow: "📞 Commander votre licence ou démo gratuite",
      cnt_h2: "Contactez l'équipe DMS partout sur les 58 wilayas",
      cnt_sub: "Remplissez ce formulaire en 15 secondes pour lancer directement une discussion WhatsApp avec notre équipe.",
      cnt_card_h: "Support direct et réactif",
      cnt_card_p: "Notre équipe vous accompagne pour choisir votre pack, installer à distance via AnyDesk et former vos vendeurs.",
      cnt_lbl_phone: "Téléphone & WhatsApp",
      cnt_lbl_email: "Email professionnel",
      cnt_lbl_area: "Couverture",

      f_name: "Nom complet ou nom du commerce *",
      f_name_ph: "Ex : Cosmétique El Nour / Amine",
      f_phone: "Numéro de téléphone *",
      f_wilaya: "Wilaya (58 wilayas)",
      f_plan: "Pack ou service souhaité",
      opt_pro: "Pack Multi-Caisses — 15 000 DA + 3 000 DA / caisse",
      opt_starter: "Pack Complet Solo — 15 000 DA (1 PC)",
      opt_ent: "Pack Gold VIP — 25 000 DA (App + Suivi & Mises à jour)",
      opt_custom: "Logiciel sur mesure / Site Web (DMS)",
      f_notes: "Notes complémentaires (optionnel)",
      f_notes_ph: "Secteur d'activité, nombre de postes ou question...",
      f_submit: "💬 Envoyer la demande sur WhatsApp",
      form_err: "Veuillez renseigner votre nom et votre numéro de téléphone.",
      footer_copy: "© 2026 DMS — Digital Management Solutions • Click Cash v2.0 PRO & Resto Click POS v1.0. Tous droits réservés."
    }
  };

  /* ==================== STATE ==================== */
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
        $("dlSetupBtn").textContent = currentLang === "fr" ? "⬇ Télécharger Click Cash (.exe)" : "⬇ تحميل Click Cash (.exe)";
      }
      if ($("dlSetupFile")) $("dlSetupFile").textContent = dl.setup.fileName || "ClickCash-Setup-v2.0.0.exe";
      if ($("dlSetupZipBtn") && dl.setup.zipUrl) {
        $("dlSetupZipBtn").href = dl.setup.zipUrl;
      }
      if ($("dlSetupSha")) $("dlSetupSha").textContent = "SHA-256: " + (dl.setup.sha256 || "—");
    }
    if (dl.portable) {
      if ($("dlPortableSize")) $("dlPortableSize").textContent = dl.portable.sizeMb || "70.4 MB";
      if ($("dlPortableBtn")) {
        $("dlPortableBtn").href = dl.portable.url || "#";
        $("dlPortableBtn").title = dl.portable.fileName || "ClickCash-v2.0.0-Portable.zip";
        $("dlPortableBtn").textContent = currentLang === "fr" ? "📦 Télécharger Portable (.zip)" : "📦 تحميل النسخة المحمولة (.zip)";
      }
      if ($("dlPortableFile")) $("dlPortableFile").textContent = dl.portable.fileName || "ClickCash-v2.0.0-Portable.zip";
      if ($("dlPortableSha")) $("dlPortableSha").textContent = "SHA-256: " + (dl.portable.sha256 || "—");
    }
    if (dl.restoSetup) {
      if ($("dlRestoSize")) $("dlRestoSize").textContent = dl.restoSetup.sizeMb || "89.36 MB";
      if ($("dlRestoBtn")) {
        $("dlRestoBtn").href = dl.restoSetup.url || "#";
        $("dlRestoBtn").title = dl.restoSetup.fileName || "Resto-Click-POS-Setup-1.0.0.exe";
        $("dlRestoBtn").textContent = currentLang === "fr" ? "⬇ Télécharger Resto Click (.exe)" : "⬇ تحميل Resto Click (.exe)";
      }
      if ($("dlRestoFile")) $("dlRestoFile").textContent = dl.restoSetup.fileName || "Resto-Click-POS-Setup-1.0.0.exe";
      if ($("dlRestoZipBtn") && dl.restoSetup.zipUrl) {
        $("dlRestoZipBtn").href = dl.restoSetup.zipUrl;
      }
      if ($("dlRestoSha")) $("dlRestoSha").textContent = "SHA-256: " + (dl.restoSetup.sha256 || "—");
    }

    const rcPrice = CFG.restoClick && CFG.restoClick.pricing ? CFG.restoClick.pricing : {};
    if ($("rcPriceAnnual") && rcPrice.annual) $("rcPriceAnnual").textContent = rcPrice.annual;
    if ($("rcPricePro") && rcPrice.pro) $("rcPricePro").textContent = rcPrice.pro;
    if ($("rcPriceProOld") && rcPrice.proOriginal) $("rcPriceProOld").textContent = rcPrice.proOriginal;
    if ($("rcPriceEnterprise") && rcPrice.enterprise) $("rcPriceEnterprise").textContent = rcPrice.enterprise;

    if ($("optGrpResto")) {
      $("optGrpResto").label = currentLang === "fr"
        ? "🍽️ Resto Click POS v1.0 (Restaurants & Cafés)"
        : "🍽️ Resto Click POS v1.0 (المطاعم والمقاهي)";
    }
    if ($("optGrpCash")) {
      $("optGrpCash").label = currentLang === "fr"
        ? "🛒 Click Cash v2.0 PRO (Commerces & Grossistes)"
        : "🛒 Click Cash v2.0 PRO (المحلات والتجارة)";
    }

    if ($("contactPhone")) $("contactPhone").textContent = CFG.phoneDisplay || "0772566016";
    if ($("contactEmail")) $("contactEmail").textContent = CFG.email || "mdergham64@gmail.com";
    if ($("contactCity")) {
      $("contactCity").textContent = currentLang === "fr"
        ? (CFG.cityFr || "Algérie — 58 wilayas")
        : (CFG.cityAr || "الجزائر — 58 ولاية");
    }

    const defaultWaText = currentLang === "fr"
      ? "Bonjour DMS, je souhaite en savoir plus sur Click Cash v2.0 PRO et Resto Click POS v1.0."
      : "السلام عليكم فريق DMS، أريد الاستفسار عن برامج DMS (Click Cash v2.0 PRO و Resto Click POS v1.0).";
    const waHref = buildWaUrl(defaultWaText);
    if ($("waFab")) $("waFab").href = waHref;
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

  /* ==================== THEME CONTROLLER ==================== */
  function applyTheme(theme) {
    currentTheme = theme === "dark" ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", currentTheme);
    localStorage.setItem("dms_theme", currentTheme);
    const btn = $("themeToggle");
    if (btn) {
      btn.textContent = currentTheme === "dark" ? "☀️" : "🌙";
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
    document.title = dict.page_title;

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      const key = el.getAttribute("data-i18n");
      if (!dict[key]) return;
      if (key === "hero_h1") {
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
    if (langBtn) langBtn.textContent = currentLang === "fr" ? "🌐 العربية" : "🌐 FR";

    hydrateConfig();
    populateWilayas();
    setStageScreen(activeStageKey);
    setRestoStageScreen(activeRestoStageKey);
    setPrintPreview(activePrintKey);
    updateRoiCalculator();
    applyTheme(currentTheme);
  }

  /* ==================== RESTO CLICK 6-SCREEN STAGE SWITCHER ==================== */
  function setRestoStageScreen(key) {
    const item = RESTO_STAGE_SCREENS[key] || RESTO_STAGE_SCREENS.posDark;
    activeRestoStageKey = RESTO_STAGE_SCREENS[key] ? key : "posDark";

    const img = $("restoStageImg");
    const chrome = $("restoStageChromeTitle");
    const title = $("restoStageTitle");
    const desc = $("restoStageDesc");

    if (img) {
      const src = currentLang === "fr" ? item.imgFr : item.imgAr;
      if (img.getAttribute("src") !== src) {
        img.style.opacity = "0.35";
        img.src = src;
        img.onload = function () { img.style.opacity = "1"; };
      }
      img.alt = currentLang === "fr" ? item.titleFr : item.titleAr;
    }
    if (chrome) chrome.textContent = currentLang === "fr" ? item.chromeFr : item.chromeAr;
    if (title) title.textContent = currentLang === "fr" ? item.titleFr : item.titleAr;
    if (desc) desc.textContent = currentLang === "fr" ? item.descFr : item.descAr;

    document.querySelectorAll(".resto-stage-tab").forEach(function (btn) {
      const active = btn.getAttribute("data-resto-screen") === activeRestoStageKey;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-selected", active ? "true" : "false");
    });
  }

  /* ==================== HERO 5-SCREEN STAGE SWITCHER ==================== */
  function setStageScreen(key) {
    const item = STAGE_SCREENS[key] || STAGE_SCREENS.portal;
    activeStageKey = STAGE_SCREENS[key] ? key : "portal";

    const img = $("stageImg");
    const chrome = $("stageChromeTitle");
    const title = $("stageTitle");
    const desc = $("stageDesc");

    if (img) {
      const src = currentLang === "fr" ? item.imgFr : item.imgAr;
      img.classList.toggle("contain-mode", Boolean(item.contain));
      if (img.getAttribute("src") !== src) {
        img.style.opacity = "0.35";
        img.src = src;
        img.onload = function () { img.style.opacity = "1"; };
      }
      img.alt = currentLang === "fr" ? item.titleFr : item.titleAr;
    }
    if (chrome) chrome.textContent = currentLang === "fr" ? item.chromeFr : item.chromeAr;
    if (title) title.textContent = currentLang === "fr" ? item.titleFr : item.titleAr;
    if (desc) desc.textContent = currentLang === "fr" ? item.descFr : item.descAr;

    document.querySelectorAll(".stage-tab").forEach(function (btn) {
      const active = btn.getAttribute("data-screen") === activeStageKey;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-selected", active ? "true" : "false");
    });
  }

  /* ==================== REAL PRINT QUALITY INSPECTOR ==================== */
  function setPrintPreview(key) {
    const sample = PRINT_SAMPLES[key] || PRINT_SAMPLES["sale-a4"];
    activePrintKey = PRINT_SAMPLES[key] ? key : "sale-a4";

    const img = $("printImg");
    const cap = $("printCaption");

    if (img) {
      if (img.getAttribute("src") !== sample.img) {
        img.style.opacity = "0.4";
        img.src = sample.img;
        img.onload = function () { img.style.opacity = "1"; };
      }
      img.alt = currentLang === "fr" ? sample.captionFr : sample.captionAr;
    }
    if (cap) cap.textContent = currentLang === "fr" ? sample.captionFr : sample.captionAr;

    document.querySelectorAll(".print-tab").forEach(function (btn) {
      const active = btn.getAttribute("data-print") === activePrintKey;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-selected", active ? "true" : "false");
    });
  }

  /* ==================== LIGHTBOX MODAL ==================== */
  function openLightbox(src, alt) {
    const lb = $("lightbox");
    const img = $("lightboxImg");
    if (!lb || !img || !src) return;
    img.src = src;
    img.alt = alt || "Preview";
    lb.classList.add("open");
    document.body.style.overflow = "hidden";
  }

  function closeLightbox() {
    const lb = $("lightbox");
    if (!lb) return;
    lb.classList.remove("open");
    document.body.style.overflow = "";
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

  /* ==================== INTERACTIVE DINARS ROI CALCULATOR ==================== */
  function updateRoiCalculator() {
    const pcsEl = $("roiPcs");
    const yearsEl = $("roiYears");
    if (!pcsEl || !yearsEl) return;

    const pcs = parseInt(pcsEl.value, 10) || 2;
    const years = parseInt(yearsEl.value, 10) || 3;
    const dict = I18N[currentLang];

    const basePrice = parseDaPrice(CFG.pricing && CFG.pricing.starter, 15000);
    const extraPrice = parseDaPrice(CFG.pricing && CFG.pricing.extraCashier, 3000);

    const monthlyPerPc = 3500;
    const subCost = pcs * years * 12 * monthlyPerPc;
    const ccCost = basePrice + Math.max(0, pcs - 1) * extraPrice;
    const savings = Math.max(0, subCost - ccCost);
    const ccPct = Math.max(6, Math.min(100, Math.round((ccCost / subCost) * 100)));

    if ($("roiPcsVal")) {
      $("roiPcsVal").textContent = pcs + " " + (pcs === 1 ? dict.roi_pc_unit : dict.roi_pcs_unit);
    }
    if ($("roiYearsVal")) {
      $("roiYearsVal").textContent = years + " " + (years === 1 ? dict.roi_year_unit : dict.roi_years_unit);
    }
    if ($("roiSubCost")) $("roiSubCost").textContent = formatDa(subCost);
    if ($("roiCcCost")) $("roiCcCost").textContent = formatDa(ccCost);
    if ($("roiSavings")) $("roiSavings").textContent = formatDa(savings);
    if ($("roiCcBar")) $("roiCcBar").style.width = ccPct + "%";
    if ($("roiCcLabel")) {
      $("roiCcLabel").textContent = pcs === 1
        ? (currentLang === "fr" ? "Click Cash Solo (1 PC à vie)" : "Click Cash Solo (حاسوب واحد للأبد)")
        : (currentLang === "fr"
          ? "Click Cash Multi-Caisses (15 000 + " + (pcs - 1) + " × 3 000 DA)"
          : "Click Cash Multi-Caisses (15 000 + " + (pcs - 1) + " × 3 000 DA)");
    }
  }

  /* ==================== COPY SHA-256 ==================== */
  function copySha(key, btn) {
    const hash = CFG.downloads && CFG.downloads[key] && CFG.downloads[key].sha256;
    if (!hash) return;
    const dict = I18N[currentLang];

    function markCopied() {
      btn.textContent = dict.copied_sha;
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
      try { document.execCommand("copy"); } catch (_) { }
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
      alert(I18N[currentLang].form_err);
      if (!name && $("fName")) $("fName").focus();
      else if ($("fPhone")) $("fPhone").focus();
      return;
    }

    const planVal = planSel ? planSel.value : "";
    const isResto = String(planVal).indexOf("Resto-") === 0;
    const productTitle = isResto ? "Resto Click POS v1.0" : "Click Cash v2.0 PRO";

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

  /* ==================== SCROLL REVEAL & NAVBAR ==================== */
  function initRevealAndScroll() {
    const nav = $("navbar");
    window.addEventListener("scroll", function () {
      if (nav) nav.classList.toggle("scrolled", window.scrollY > 12);
    }, { passive: true });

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
    // Stage switcher (Click Cash)
    document.querySelectorAll(".stage-tab:not(.resto-stage-tab)").forEach(function (btn) {
      btn.addEventListener("click", function () {
        setStageScreen(btn.getAttribute("data-screen"));
      });
    });

    // Stage switcher (Resto Click POS)
    document.querySelectorAll(".resto-stage-tab").forEach(function (btn) {
      btn.addEventListener("click", function () {
        setRestoStageScreen(btn.getAttribute("data-resto-screen"));
      });
    });

    const openRestoZoom = function () {
      const img = $("restoStageImg");
      if (img) openLightbox(img.src, img.alt);
    };
    if ($("restoStageScreenBox")) {
      $("restoStageScreenBox").addEventListener("click", openRestoZoom);
      $("restoStageScreenBox").addEventListener("keydown", function (e) {
        if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openRestoZoom(); }
      });
    }
    if ($("restoStageZoomBtn")) $("restoStageZoomBtn").addEventListener("click", openRestoZoom);

    // Print sample switcher
    document.querySelectorAll(".print-tab").forEach(function (btn) {
      btn.addEventListener("click", function () {
        setPrintPreview(btn.getAttribute("data-print"));
      });
    });

    // Lightbox triggers
    const openStageZoom = function () {
      const img = $("stageImg");
      if (img) openLightbox(img.src, img.alt);
    };
    if ($("stageScreenBox")) {
      $("stageScreenBox").addEventListener("click", openStageZoom);
      $("stageScreenBox").addEventListener("keydown", function (e) {
        if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openStageZoom(); }
      });
    }
    if ($("stageZoomBtn")) $("stageZoomBtn").addEventListener("click", openStageZoom);

    const openPrintZoom = function () {
      const img = $("printImg");
      if (img) openLightbox(img.src, img.alt);
    };
    if ($("printSheetBox")) {
      $("printSheetBox").addEventListener("click", openPrintZoom);
      $("printSheetBox").addEventListener("keydown", function (e) {
        if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openPrintZoom(); }
      });
    }

    if ($("lightboxClose")) $("lightboxClose").addEventListener("click", closeLightbox);
    if ($("lightbox")) {
      $("lightbox").addEventListener("click", function (e) {
        if (e.target === $("lightbox")) closeLightbox();
      });
    }
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") closeLightbox();
    });

    // ROI sliders
    if ($("roiPcs")) $("roiPcs").addEventListener("input", updateRoiCalculator);
    if ($("roiYears")) $("roiYears").addEventListener("input", updateRoiCalculator);

    // Choose pricing plan buttons
    document.querySelectorAll(".choose-plan-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        const plan = btn.getAttribute("data-plan");
        if ($("fPlan") && plan) $("fPlan").value = plan;
        const contact = $("contact");
        if (contact) contact.scrollIntoView({ behavior: "smooth" });
        setTimeout(function () {
          if ($("fName")) $("fName").focus();
        }, 450);
      });
    });

    // Copy SHA buttons
    document.querySelectorAll("[data-copy-sha]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        copySha(btn.getAttribute("data-copy-sha"), btn);
      });
    });

    // Theme & Language toggles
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

    // Mobile nav toggle
    const menuBtn = $("mobileMenuBtn");
    const navLinks = $("navLinks");
    if (menuBtn && navLinks) {
      menuBtn.addEventListener("click", function () {
        const open = navLinks.classList.toggle("open");
        menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
        menuBtn.textContent = open ? "✕" : "☰";
      });
      navLinks.querySelectorAll("a").forEach(function (link) {
        link.addEventListener("click", function () {
          navLinks.classList.remove("open");
          menuBtn.setAttribute("aria-expanded", "false");
          menuBtn.textContent = "☰";
        });
      });
    }

    // Order form
    if ($("orderForm")) $("orderForm").addEventListener("submit", handleOrderSubmit);

    initCompareSlider();
    initRevealAndScroll();
    applyLanguage(currentLang);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
