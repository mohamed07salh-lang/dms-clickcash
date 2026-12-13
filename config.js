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
  version: "v2.1.0",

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

  // روابط التحميل المباشر لبرنامج Click Cash v2.1.0 (مستضافة على GitHub Releases)
  downloads: {
    setup: {
      fileName: "ClickCash-Setup-v2.1.0.exe",
      sizeMb: "50.5 MB",
      url: "https://github.com/mohamed07salh-lang/dms-clickcash/releases/download/v2.1.0/ClickCash-Setup-v2.1.0.exe",
      sha256: "4B721E2960D2D804971EF3A7C59A3F33D45BEB9E33AF25D921F6977C18FC7008",
      zipUrl: "https://github.com/mohamed07salh-lang/dms-clickcash/releases/download/v2.1.0/ClickCash-Setup-v2.1.0.zip",
      zipSizeMb: "50.0 MB"
    },
    portable: {
      fileName: "ClickCash-v2.1.0-Portable.zip",
      sizeMb: "70.6 MB",
      url: "https://github.com/mohamed07salh-lang/dms-clickcash/releases/download/v2.1.0/ClickCash-v2.1.0-Portable.zip",
      sha256: "7239EEDC4D931842F8F0D36E9B2F051420136F4278885318836E9DE4A3F7597B"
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
      fileName: "StockPro-Setup-5.3.0.exe",
      sizeMb: "124.89 MB",
      url: "https://github.com/mohamed07salh-lang/dms-clickcash/releases/download/stockpro-v5.3.0/StockPro-Setup-5.3.0.exe",
      sha256: "3651608DD2B899DCB60DBF94D7749E9BD4DB492356F95CE5F55E1C6C6BC65B9D",
      zipUrl: "https://github.com/mohamed07salh-lang/dms-clickcash/releases/download/stockpro-v5.3.0/StockPro-Setup-5.3.0.zip",
      zipSizeMb: "124.89 MB",
      zipSha256: "F0A269FA27901893E1E8537F56D44C77CDC328108E24145B9D49CE90899C5257",
      portableFileName: "StockPro-v5.3.0-Portable.zip",
      portableSizeMb: "158.24 MB",
      portableUrl: "https://github.com/mohamed07salh-lang/dms-clickcash/releases/download/stockpro-v5.3.0/StockPro-v5.3.0-Portable.zip",
      portableSha256: "BE4846F1B44F441773620582F35C7621857CD3FB7B741DB5D3DA478B94B2CD8B"
    },
    stockProPortable: {
      fileName: "StockPro-v5.3.0-Portable.zip",
      sizeMb: "158.24 MB",
      url: "https://github.com/mohamed07salh-lang/dms-clickcash/releases/download/stockpro-v5.3.0/StockPro-v5.3.0-Portable.zip",
      sha256: "BE4846F1B44F441773620582F35C7621857CD3FB7B741DB5D3DA478B94B2CD8B"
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

  // إعدادات وأسعار التطبيق الثالث لشركة DMS: StockPro Atelier v5.3.0 (نفس تسعيرة Click Cash)
  stockPro: {
    productName: "StockPro Atelier",
    version: "5.3.0",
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
