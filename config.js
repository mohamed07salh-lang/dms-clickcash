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
  version: "v2.5.0",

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

  // روابط التحميل المباشر لبرنامج Click Cash v2.5.0 (مستضافة على GitHub Releases)
  downloads: {
    setup: {
      fileName: "ClickCash-Setup-v2.5.0.exe",
      sizeMb: "50.5 MB",
      url: "https://github.com/mohamed07salh-lang/dms-clickcash/releases/download/v2.5.0/ClickCash-Setup-v2.5.0.exe",
      sha256: "40C41AAC96B107A925CE23D82F639596FE428DA3A3932D8A1C88E9F314D5B6A5",
      zipUrl: "https://github.com/mohamed07salh-lang/dms-clickcash/releases/download/v2.5.0/ClickCash-Setup-v2.5.0.zip",
      zipSizeMb: "50.0 MB"
    },
    portable: {
      fileName: "ClickCash-v2.5.0-Portable.zip",
      sizeMb: "70.6 MB",
      url: "https://github.com/mohamed07salh-lang/dms-clickcash/releases/download/v2.5.0/ClickCash-v2.5.0-Portable.zip",
      sha256: "A84CACFCD9A0F565795F4F999229E4042AD58B86741DDE4DCFF829EAC8EFEF7F"
    },
    restoSetup: {
      fileName: "Resto-Click-POS-Setup-1.0.4.exe",
      sizeMb: "88.61 MB",
      url: "https://github.com/mohamed07salh-lang/dms-clickcash/releases/download/resto-v1.0.4/Resto-Click-POS-Setup-1.0.4.exe",
      sha256: "7C434D1372968CBE045AA6EF94B920A74F626E7E8E6A961E9C6E77C2DD8DFFD2",
      zipUrl: "https://github.com/mohamed07salh-lang/dms-clickcash/releases/download/resto-v1.0.4/Resto-Click-POS-Setup-1.0.4.zip",
      zipSizeMb: "88.61 MB"
    },
    stockProSetup: {
      fileName: "StockPro-Setup-5.3.2.exe",
      sizeMb: "124.89 MB",
      url: "https://github.com/mohamed07salh-lang/dms-clickcash/releases/download/stockpro-v5.3.2/StockPro-Setup-5.3.2.exe",
      sha256: "EC88DB1E4FFBCFAAB84DD359302974310ADAF675AE3DD8DE1BDD4EFA0174978F",
      zipUrl: "https://github.com/mohamed07salh-lang/dms-clickcash/releases/download/stockpro-v5.3.2/StockPro-Setup-5.3.2.zip",
      zipSizeMb: "124.90 MB",
      zipSha256: "3D7FB705BC3C32E17448C87180B0FBB1E2FAD57614E09A655B1BDCA6D4017C7C",
      portableFileName: "StockPro-v5.3.2-Portable.zip",
      portableSizeMb: "158.25 MB",
      portableUrl: "https://github.com/mohamed07salh-lang/dms-clickcash/releases/download/stockpro-v5.3.2/StockPro-v5.3.2-Portable.zip",
      portableSha256: "E7945D7768109140A6742037D5E4A0CF29C969125F7E7C04A8866126F98E0EEA"
    },
    stockProPortable: {
      fileName: "StockPro-v5.3.2-Portable.zip",
      sizeMb: "158.25 MB",
      url: "https://github.com/mohamed07salh-lang/dms-clickcash/releases/download/stockpro-v5.3.2/StockPro-v5.3.2-Portable.zip",
      sha256: "E7945D7768109140A6742037D5E4A0CF29C969125F7E7C04A8866126F98E0EEA"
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

  // إعدادات وأسعار التطبيق الثالث لشركة DMS: StockPro Atelier v5.3.2 (نفس تسعيرة Click Cash)
  stockPro: {
    productName: "StockPro Atelier",
    version: "5.3.2",
    soloPriceDzd: 15000,
    lanBaseDzd: 15000,
    lanExtraPosDzd: 3000,
    vipPriceDzd: 25000,
    trialDays: 15,
    trialMaxSales: 50,
    avgAppPerPieceDzd: 20000
  },

  // إعدادات وأسعار التطبيق الثاني لشركة DMS: Resto Click POS v1.0.4
  restoClick: {
    productName: "Resto Click POS",
    version: "v1.0.4",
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
