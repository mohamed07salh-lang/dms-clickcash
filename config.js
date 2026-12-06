/**
 * =========================================================================
 *  إعدادات موقع شركة DMS وتطبيقاتها (Click Cash + Resto Click POS)
 *  DMS Multi-Product Site Configuration — Edit your contact info & prices here
 * =========================================================================
 */
window.DMS_CONFIG = {
  // اسم الشركة والعلامة
  brandName: "DMS",
  brandFullAr: "DMS للحلول البرمجية والأنظمة الذكية",
  brandFullFr: "DMS — Digital Management Solutions",
  productName: "Click Cash",
  version: "v2.0.0",

  // بيانات التواصل (عدّل رقم الهاتف وواتساب الخاص بك هنا بالصيغة الدولية بدون +)
  whatsappNumber: "213772566016",
  phoneDisplay: "0772566016",
  email: "mdergham64@gmail.com",
  cityAr: "الجزائر — خدمة وتوصيل وتثبيت عبر 58 ولاية",
  cityFr: "Algérie — Déploiement & support sur les 58 wilayas",

  // روابط حساباتك على مواقع التواصل
  facebookUrl: "https://www.facebook.com/share/p/1DpbZUqY8h/",
  instagramUrl: "https://www.instagram.com/derzrc?dmpr=MTdtYTVmdzV3MHcwaw==",
  telegramUrl: "https://t.me/+213772566016",

  // روابط التحميل المباشر لبرنامج Click Cash v2.0.0 (مستضافة على GitHub Releases)
  downloads: {
    setup: {
      fileName: "ClickCash-Setup-v2.0.0.exe",
      sizeMb: "50.4 MB",
      url: "https://github.com/mohamed07salh-lang/dms-clickcash/releases/download/v2.0.0/ClickCash-Setup-v2.0.0.exe",
      sha256: "BDBA393D4CBBF0B147679F34BBEAAEBE8ABB3ADB1F24CBAA7C0B9BE3CE8E2E6C",
      zipUrl: "https://github.com/mohamed07salh-lang/dms-clickcash/releases/download/v2.0.0/ClickCash-Setup-v2.0.0.zip",
      zipSizeMb: "49.9 MB"
    },
    portable: {
      fileName: "ClickCash-v2.0.0-Portable.zip",
      sizeMb: "70.4 MB",
      url: "https://github.com/mohamed07salh-lang/dms-clickcash/releases/download/v2.0.0/ClickCash-v2.0.0-Portable.zip",
      sha256: "9BE8CD47D38FDDCC3249CA97D256071F6B74AE0238628C1B12E58EC101FB0746"
    },
    restoSetup: {
      fileName: "Resto-Click-POS-Setup-1.0.1.exe",
      sizeMb: "88.61 MB",
      url: "https://github.com/mohamed07salh-lang/dms-clickcash/releases/download/resto-v1.0.1/Resto-Click-POS-Setup-1.0.1.exe",
      sha256: "AF60666E55A891096FC00B7C85061ECA89DB162E5E74F870E34A902A12B9741A",
      zipUrl: "https://github.com/mohamed07salh-lang/dms-clickcash/releases/download/resto-v1.0.1/Resto-Click-POS-Setup-1.0.1.zip",
      zipSizeMb: "88.61 MB"
    }
  },

  // أسعار باقات Click Cash (دفع لمرة واحدة للأبد)
  pricing: {
    starter: "15 000 DA",
    pro: "15 000 DA",
    extraCashier: "3 000 DA",
    enterprise: "25 000 DA",
    vipAddon: "10 000 DA"
  },

  // إعدادات وأسعار التطبيق الثاني لشركة DMS: Resto Click POS v1.0.1
  restoClick: {
    productName: "Resto Click POS",
    version: "v1.0.1",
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
