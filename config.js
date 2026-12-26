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
  version: "v2.6.0",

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

  // روابط التحميل المباشر لبرنامج Click Cash v2.6.0 (مستضافة على GitHub Releases)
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
    },
    stockProSetup: {
      fileName: "StockPro-Setup-5.3.5.exe",
      sizeMb: "124.89 MB",
      url: "https://github.com/mohamed07salh-lang/dms-clickcash/releases/download/stockpro-v5.3.5/StockPro-Setup-5.3.5.exe",
      sha256: "69B8BFBB35262DCBB68889B517DD028A4648A53B3DBFCB540E14D03C28249706",
      zipUrl: "https://github.com/mohamed07salh-lang/dms-clickcash/releases/download/stockpro-v5.3.5/StockPro-Setup-5.3.5.zip",
      zipSizeMb: "124.90 MB",
      zipSha256: "B30CDC87AA63F05DD2AE5976C2A15E26E3DCD758CEA4214F5861F9739853AE1E",
      portableFileName: "StockPro-v5.3.5-Portable.zip",
      portableSizeMb: "158.26 MB",
      portableUrl: "https://github.com/mohamed07salh-lang/dms-clickcash/releases/download/stockpro-v5.3.5/StockPro-v5.3.5-Portable.zip",
      portableSha256: "EEA71B7D716650E525A823062E09501CFCEA26C7E03E680235419565AC5496A7"
    },
    stockProPortable: {
      fileName: "StockPro-v5.3.5-Portable.zip",
      sizeMb: "158.26 MB",
      url: "https://github.com/mohamed07salh-lang/dms-clickcash/releases/download/stockpro-v5.3.5/StockPro-v5.3.5-Portable.zip",
      sha256: "EEA71B7D716650E525A823062E09501CFCEA26C7E03E680235419565AC5496A7"
    },
    bfPrintSetup: {
      fileName: "BFPrintPro-v5.0.1-Setup.exe",
      sizeMb: "71.89 MB",
      url: "https://github.com/mohamed07salh-lang/dms-clickcash/releases/download/bfprint-v5.0.1/BFPrintPro-v5.0.1-Setup.exe",
      sha256: "5B67B00719AEAC63CBA426960AEAF149D0F8525EF1DC3A1251E5845535AB64AF"
    }
  },

  // إعدادات التطبيق الرابع لشركة DMS: BF Print PRO v5.0.1 (إدارة المطابع الدوائية والأوفست)
  bfPrint: {
    productName: "BF Print PRO",
    version: "5.0.1",
    pricingAr: "عرض مؤسسي خاص",
    pricingFr: "Sur devis"
  },

  // أسعار باقات Click Cash (دفع لمرة واحدة للأبد)
  pricing: {
    starter: "15 000 DA",
    pro: "15 000 DA",
    extraCashier: "3 000 DA",
    enterprise: "25 000 DA",
    vipAddon: "10 000 DA"
  },

  // إعدادات وأسعار التطبيق الثالث لشركة DMS: StockPro Atelier v5.3.5 (نفس تسعيرة Click Cash)
  stockPro: {
    productName: "StockPro Atelier",
    version: "5.3.5",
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
