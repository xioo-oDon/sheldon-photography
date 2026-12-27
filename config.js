/**
 * ============================================================================
 * SITE_CONFIG — SHELDON 摄影作品集配置 (14 张高清精选作品)
 * ============================================================================
 *
 * 【使用说明 / HOW TO EDIT】
 * 1. 所有页面文字、拍摄项目、预约步骤、联系方式与 14 张高清作品均集中于此。
 * 2. 图片路径使用同级 `images/` 相对路径（如 "images/portrait/..."）。
 * 3. 可直接在网页底部点击「Edit Content / 内容管理」在线修改并一键导出 config.js。
 * ============================================================================
 */

window.SITE_CONFIG = {
  // ── 1. 品牌与导航信息 / Brand & Navigation ─────────────────────────────────
  brand: {
    name: "SHELDON",
    subtitle: "Photography",
    subtitleZh: "摄影作品集",
    heroTitle: "SHELDON",
    heroTagLeft: "SHELDON · PHOTOGRAPHY",
    heroTagRight: "KUALA LUMPUR, MY",
    heroCaptionEn: "Portrait, street, product & night photography.",
    heroCaptionZh: "人像、街景、产品与夜拍。",
    heroTicker: "PORTRAIT · STREET · PRODUCT · NIGHT & LIVE · KUALA LUMPUR, MY",
    copyright: "© 2026 SHELDON PHOTOGRAPHY."
  },

  // ── 2. 真实联系方式 / Contact Details (WhatsApp, Email, IG, Behance) ───────
  whatsapp: {
    // 马来西亚号码 011-6102 1138（国际格式去 0 加 60）
    phone: "601161021138",
    displayPhone: "+60 11-6102 1138",
    presetMessage: "Hi Sheldon, I saw your photography portfolio and would like to ask about booking a shoot. 你好 Sheldon，看了你的作品集，想咨询拍摄档期。",
    navButtonLabel: "WhatsApp",
    ctaEyebrow: "CONTACT · 预约联系",
    ctaHeadingEn: "Need a photographer? Let’s talk.",
    ctaHeadingZh: "需要拍人像、街景、产品或活动，直接发消息给我看档期。",
    ctaButtonEn: "WhatsApp",
    ctaButtonZh: "直接联系"
  },

  socials: {
    email: "xiaokweel@gmail.com",
    instagram: "https://www.instagram.com/xiao_odennn/",
    instagramHandle: "@xiao_odennn",
    behance: "https://www.behance.net/xiaokweelee"
  },

  // ── 3. 关于摄影师 + 拍摄范围 + 常用器材 / About, Services & Gear ────────────
  about: {
    eyebrow: "ABOUT · 关于我",
    headingEn: "Hi, I’m Sheldon.",
    headingZh: "你好，我是 Sheldon。",
    portraitUrl: "images/about/sheldon-about.jpg",
    portraitCaption: "SHELDON · KUALA LUMPUR, MY",
    bioEn: "I’m a photographer based in Malaysia. I shoot portraits, street scenes, product still life, and live events — keeping things direct, natural, and clean.",
    bioZh: "马来西亚摄影师，主要拍人像、街景、产品静物和现场活动。",
    services: [
      { no: "01", titleEn: "Portrait",     titleZh: "人像拍摄", desc: "Studio & outdoor portraits" },
      { no: "02", titleEn: "Street",       titleZh: "街景旅拍", desc: "Urban & candid scenes" },
      { no: "03", titleEn: "Product",      titleZh: "产品静物", desc: "Tabletop & commercial" },
      { no: "04", titleEn: "Event & Live", titleZh: "活动现场", desc: "Gigs, dinners & gatherings" }
    ],
    gear: "Sony Alpha · Fujifilm · Natural & Studio Light",
    stats: [
      { value: "50+",     labelEn: "Projects", labelZh: "拍摄项目" },
      { value: "10K+",    labelEn: "Photos",   labelZh: "成片交付" },
      { value: "KL / MY", labelEn: "Location", labelZh: "常驻地区" }
    ]
  },

  // ── 4. 极简 3 步预约流程（无价格表）/ Simple Booking Process ───────────────
  process: [
    {
      step: "01",
      titleEn: "Message",
      titleZh: "发消息聊想法",
      descEn: "Share what you want to shoot, rough date, and any references.",
      descZh: "告诉我拍摄类型、大概时间和参考风格。"
    },
    {
      step: "02",
      titleEn: "Confirm",
      titleZh: "确认时间地点",
      descEn: "We lock in the location, lighting plan, and schedule.",
      descZh: "敲定场地、拍摄安排与细节。"
    },
    {
      step: "03",
      titleEn: "Shoot & Deliver",
      titleZh: "拍摄并交付成片",
      descEn: "Relaxed session followed by clean, high-res edited photos.",
      descZh: "轻松完成拍摄，交付精修高清成片。"
    }
  ],

  // ── 5. 分类定义 / Gallery Categories ───────────────────────────────────────
  categories: [
    { id: "all",        labelEn: "All",          labelZh: "全部" },
    { id: "portrait",   labelEn: "Portrait",     labelZh: "人像" },
    { id: "street",     labelEn: "Street",       labelZh: "街景" },
    { id: "still-life", labelEn: "Product",      labelZh: "产品与静物" },
    { id: "live-night", labelEn: "Night & Live", labelZh: "夜拍与现场" }
  ],

  // ── 6. 14 张高清精选作品 (Portrait 4 · Street 4 · Product 3 · Night & Live 3)
  works: [
    // ── 首屏 5 张精选竖图 (01–05) ──────────────────────────────────────────────
    {
      id: "w-01",
      frameNo: "01",
      titleEn: "Studio Portrait 01",
      titleZh: "棚拍人像",
      category: "portrait",
      film: "PORTRAIT · STUDIO",
      location: "Studio Session",
      featured: true,
      url: "images/portrait/portrait-01-red-velvet.jpg"
    },
    {
      id: "w-02",
      frameNo: "02",
      titleEn: "Night Stall",
      titleZh: "夜市烤肉摊",
      category: "street",
      film: "STREET · NIGHT",
      location: "Malaysia",
      featured: true,
      url: "images/street/street-01-midnight-flame.jpg"
    },
    {
      id: "w-03",
      frameNo: "03",
      titleEn: "CK One",
      titleZh: "香水产品",
      category: "still-life",
      film: "PRODUCT · STUDIO",
      location: "Tabletop Shoot",
      featured: true,
      url: "images/still-life/still-life-01-ck-one-water.jpg"
    },
    {
      id: "w-04",
      frameNo: "04",
      titleEn: "Studio Portrait 02",
      titleZh: "麦穗人像",
      category: "portrait",
      film: "PORTRAIT · STUDIO",
      location: "Studio Session",
      featured: true,
      url: "images/portrait/portrait-02-golden-wheat.jpg"
    },
    {
      id: "w-05",
      frameNo: "05",
      titleEn: "Live Acoustic",
      titleZh: "街头弹唱",
      category: "live-night",
      film: "LIVE · NIGHT",
      location: "Evening Gig",
      featured: true,
      url: "images/live-night/live-night-01-acoustic-set.jpg"
    },

    // ── Portrait 人像 ──────────────────────────────────────────────────────────
    {
      id: "w-06",
      frameNo: "06",
      titleEn: "Studio Portrait 03",
      titleZh: "丹宁人像",
      category: "portrait",
      film: "PORTRAIT · STUDIO",
      location: "Lookbook Shoot",
      featured: false,
      url: "images/portrait/portrait-04-shades-editorial.jpg"
    },
    {
      id: "w-07",
      frameNo: "07",
      titleEn: "Studio Portrait 04",
      titleZh: "蓝底人像",
      category: "portrait",
      film: "PORTRAIT · STUDIO",
      location: "Studio Session",
      featured: false,
      url: "images/portrait/portrait-05-violet-stillness.jpg"
    },

    // ── Street 街景 ────────────────────────────────────────────────────────────
    {
      id: "w-08",
      frameNo: "08",
      titleEn: "Teksi Stand",
      titleZh: "街角计程车位",
      category: "street",
      film: "STREET · 35MM",
      location: "Malaysia",
      featured: false,
      url: "images/street/street-02-teksi-solitude.jpg"
    },
    {
      id: "w-09",
      frameNo: "09",
      titleEn: "Old Kopitiam",
      titleZh: "立卑老茶室",
      category: "street",
      film: "STREET · 35MM",
      location: "Kuala Lipis",
      featured: false,
      url: "images/street/street-03-old-kopitiam.jpg"
    },
    {
      id: "w-10",
      frameNo: "10",
      titleEn: "Town Pavilion",
      titleZh: "凉亭阅报",
      category: "street",
      film: "STREET · 35MM",
      location: "Kuala Lipis",
      featured: false,
      url: "images/street/street-05-pavilion-reader.jpg"
    },

    // ── Product 产品与静物 ─────────────────────────────────────────────────────
    {
      id: "w-11",
      frameNo: "11",
      titleEn: "HOOGA Perfume",
      titleZh: "水下香氛产品",
      category: "still-life",
      film: "PRODUCT · STUDIO",
      location: "Product Shoot",
      featured: false,
      url: "images/still-life/still-life-02-hooga-submerged.jpg"
    },
    {
      id: "w-12",
      frameNo: "12",
      titleEn: "Tree Sprout",
      titleZh: "树干嫩芽",
      category: "still-life",
      film: "STILL LIFE · MACRO",
      location: "Outdoor",
      featured: false,
      url: "images/still-life/still-life-05-new-leaf-bark.jpg"
    },

    // ── Night & Live 夜拍与现场 ────────────────────────────────────────────────
    {
      id: "w-13",
      frameNo: "13",
      titleEn: "Full Moon",
      titleZh: "满月",
      category: "live-night",
      film: "NIGHT · TELEPHOTO",
      location: "Night Sky",
      featured: false,
      url: "images/live-night/live-night-02-moon-bound-full.jpg"
    },
    {
      id: "w-14",
      frameNo: "14",
      titleEn: "Morning Mist",
      titleZh: "晨雾",
      category: "live-night",
      film: "OUTDOOR · DAWN",
      location: "Early Morning",
      featured: false,
      url: "images/live-night/live-night-04-silver-dawn-mist.jpg"
    }
  ]
};
