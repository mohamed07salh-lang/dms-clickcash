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
  version: "v2.4.0",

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

  // روابط التحميل المباشر لبرنامج Click Cash v2.4.0 (مستضافة على GitHub Releases)
  downloads: {
    setup: {
      fileName: "ClickCash-Setup-v2.4.0.exe",
      sizeMb: "50.5 MB",
      url: "https://github.com/mohamed07salh-lang/dms-clickcash/releases/download/v2.4.0/ClickCash-Setup-v2.4.0.exe",
      sha256: "37888C7AFAA6594131679976F0309BCE9CE529C9EF963A48F67C096597621471",
      zipUrl: "https://github.com/mohamed07salh-lang/dms-clickcash/releases/download/v2.4.0/ClickCash-Setup-v2.4.0.zip",
      zipSizeMb: "50.0 MB"
    },
    portable: {
      fileName: "ClickCash-v2.4.0-Portable.zip",
      sizeMb: "70.6 MB",
      url: "https://github.com/mohamed07salh-lang/dms-clickcash/releases/download/v2.4.0/ClickCash-v2.4.0-Portable.zip",
      sha256: "B737CC2F36F663CDED0C679E3AAFC4FC5D3C337D70CA043AA49F677357ACB4B5"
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
      fileName: "StockPro-Setup-5.3.1.exe",
      sizeMb: "124.89 MB",
      url: "https://github.com/mohamed07salh-lang/dms-clickcash/releases/download/stockpro-v5.3.1/StockPro-Setup-5.3.1.exe",
      sha256: "4417D3ED75ADF9E120AAD013672A1E3697DC27D407D279D71FF07079651157AA",
      zipUrl: "https://github.com/mohamed07salh-lang/dms-clickcash/releases/download/stockpro-v5.3.1/StockPro-Setup-5.3.1.zip",
      zipSizeMb: "124.90 MB",
      zipSha256: "3693163D86AA696E5806011C73DEB0AB5A3084F7E912B74832CD3E2F800914C3",
      portableFileName: "StockPro-v5.3.1-Portable.zip",
      portableSizeMb: "158.24 MB",
      portableUrl: "https://github.com/mohamed07salh-lang/dms-clickcash/releases/download/stockpro-v5.3.1/StockPro-v5.3.1-Portable.zip",
      portableSha256: "E564920FDF7A99F50E610FE8291973A01D2CCBE179D98AEC723F66938107B8DC"
    },
    stockProPortable: {
      fileName: "StockPro-v5.3.1-Portable.zip",
      sizeMb: "158.24 MB",
      url: "https://github.com/mohamed07salh-lang/dms-clickcash/releases/download/stockpro-v5.3.1/StockPro-v5.3.1-Portable.zip",
      sha256: "E564920FDF7A99F50E610FE8291973A01D2CCBE179D98AEC723F66938107B8DC"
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

  // إعدادات وأسعار التطبيق الثالث لشركة DMS: StockPro Atelier v5.3.1 (نفس تسعيرة Click Cash)
  stockPro: {
    productName: "StockPro Atelier",
    version: "5.3.1",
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
