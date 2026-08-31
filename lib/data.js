// -----------------------------------------------------------------------------
// DATA COMPILER — Galderma India sun-care.
// KPIs and financials are grounded in the uploaded FY27-FY31 business-case model.
// Channel / regional / customer / map splits are illustrative and labelled as such,
// but are internally reconciled so the numbers tell one coherent story.
// Brand palette: Galderma deep blue + turquoise, Cetaphil Congress blue + green + gold.
// -----------------------------------------------------------------------------

// Brand hues reused in data
const C = {
  congress: "#004987", // Cetaphil primary
  bright: "#1E77C8",   // brighter blue
  navy: "#0B2A5B",     // Galderma deep
  teal: "#00A6B7",     // Galderma turquoise
  green: "#5E8C1E",    // Cetaphil green
  greenfill: "#A0CC3A",
  gold: "#C8922B",     // Cetaphil Sun / Biluma
  gray: "#6E82A0",
};

export const NAV = [
  { href: "/", label: "Overview", code: "01" },
  { section: "Channels" },
  { href: "/channels/general-trade", label: "General Trade", code: "GT" },
  { href: "/channels/modern-trade", label: "Modern Trade", code: "MT" },
  { href: "/channels/quick-commerce", label: "Quick Commerce", code: "QC" },
  { href: "/channels/derm-clinics", label: "Derm Clinics", code: "DC" },
  { href: "/channels/e-commerce", label: "E-commerce", code: "EC" },
  { href: "/channels/d2c", label: "D2C", code: "D2" },
  { section: "Analytics" },
  { href: "/customers", label: "Customer Base", code: "CB" },
  { href: "/attach", label: "Attach Analytics", code: "AA" },
  { href: "/regional-map", label: "Regional Map", code: "RM" },
];

// ---- Business-case model (from the uploaded workbook) -----------------------
export const MODEL = {
  years: ["FY27", "FY28", "FY29", "FY30", "FY31"],
  pool: [7.07, 7.64, 8.25, 8.91, 9.62],
  coverage: [25, 35, 45, 50, 55],
  trialTake: [20, 24, 27, 28, 30],
  trialRev: [3.5, 6.4, 9.9, 12.3, 15.7],
  attachRate: [3, 7, 12, 15, 18],
  attachedUsers: [0.05, 0.19, 0.45, 0.67, 0.95],
  unitsPerUser: [3.0, 3.25, 3.5, 3.75, 4.0],
  fullRev: [12.6, 48.3, 123.8, 198.9, 302.5],
  totalRev: [16.1, 54.6, 133.7, 211.3, 318.2],
  grossProfit: [10.0, 33.9, 82.9, 131.0, 197.3],
  contribution: [-3.2, 15.9, 55.8, 95.2, 150.7],
  cumContribution: [-3.2, 12.7, 68.6, 163.7, 314.5],
  contribMargin: [-20, 29.2, 41.8, 45.1, 47.4],
};

export const SCOREBOARD = [
  { key: "revenue", label: "Sun-care revenue", sub: "FY31 base case", value: "₹318cr", today: "Not split out today", target: "₹300cr+ FY31", tone: "green", star: true, spark: MODEL.totalRev },
  { key: "attach", label: "Attach rate", sub: "realised, on reached base", value: "18%", today: "Near 0% today", target: "18% FY31", tone: "gold", star: true, spark: MODEL.attachRate },
  { key: "units", label: "Units / attached user", sub: "annual repeat depth", value: "4.0", today: "~1 in 4 wear daily", target: "4.0 FY31", tone: "blue", star: true, spark: MODEL.unitsPerUser.map((v) => v * 25) },
  { key: "asp", label: "Blended ASP vs mass", sub: "guardrail multiple", value: "2.66x", today: "priced like an import", target: "hold premium", tone: "blue", spark: [2.1, 2.3, 2.4, 2.5, 2.66] },
  { key: "newfmt", label: "New-format revenue share", sub: "of the new sun-care line", value: "~100%", today: "Near 0", target: "every SKU new", tone: "teal", spark: [10, 40, 70, 90, 100] },
  { key: "contrib", label: "Contribution margin", sub: "FY31, before overhead", value: "47%", today: "-20% FY27 (build)", target: "47% FY31", tone: "green", spark: MODEL.contribMargin.map((v) => v + 20) },
];

export const SCENARIOS = [
  { case: "Cautious", rev: 145.9, users: 0.48 },
  { case: "Base", rev: 318.2, users: 0.95 },
  { case: "Optimistic", rev: 671.1, users: 1.81 },
];

export const UNIT_MIX = [
  { name: "Fluid hero ₹699", value: 55, color: C.congress },
  { name: "Mist ₹649", value: 20, color: C.bright },
  { name: "Stick ₹699", value: 10, color: C.navy },
  { name: "Biluma ₹1,399", value: 15, color: C.gold },
];

export const PRICE_LADDER = [
  { k: "Mass median", v: 298, band: false },
  { k: "Mist ₹649", v: 649, band: true },
  { k: "Fluid hero ₹699", v: 699, band: true },
  { k: "Derma-cosmetic median", v: 487, band: false },
  { k: "Biluma ₹1,399", v: 1399, band: false },
];
export const VW_BAND = { lo: 390, hi: 665 };

export const UNIT_ECON = [
  { k: "Cold new-user CAC", v: "₹650", note: "India D2C beauty, 2026" },
  { k: "Attach cost / user", v: "₹120", note: "offer to owned base" },
  { k: "Attach cheaper by", v: "5.4x", note: "vs cold acquisition" },
  { k: "Annual contribution / user", v: "₹1,969", note: "ASP × ~4 units × GM" },
];

export const CHANNEL_MIX = [
  { name: "E-commerce", value: 34, color: C.congress },
  { name: "Quick commerce", value: 22, color: C.bright },
  { name: "Modern trade", value: 17, color: C.navy },
  { name: "General trade", value: 12, color: C.gray },
  { name: "Derm clinics", value: 9, color: C.teal },
  { name: "D2C", value: 6, color: C.green },
];

export const FUNNEL = [
  { stage: "Trust base", note: "Cetaphil / Biluma skincare buyers", value: 100 },
  { stage: "Trial", note: "bought a sunscreen at least once", value: 34, leak: "66% never try" },
  { stage: "Attach", note: "sunscreen in the skincare basket", value: 18, leak: "16% try elsewhere / lapse" },
  { stage: "Repeat", note: "re-purchase within the ~45-day cycle", value: 7, leak: "11% one-and-done" },
];

// cross-channel comparable spine (reconciles with mix, attach ladder, regional rows)
export const CHANNEL_COMPARE = [
  { ch: "GT", attach: 12, repeat: 29 },
  { ch: "MT", attach: 16, repeat: 40 },
  { ch: "QC", attach: 21, repeat: 44 },
  { ch: "Derm", attach: 15, repeat: 47 },
  { ch: "E-com", attach: 18, repeat: 36 },
  { ch: "D2C", attach: 26, repeat: 41 },
];

// ---- Regions & market context (renamed factor framework) --------------------
export const REGIONS = [
  { key: "North",   cities: "Delhi NCR · Chandigarh · Lucknow", factors: { climate: 82, income: 74, digital: 78, beauty: 70, regulatory: 60, retail: 72 }, trait: { age: "25–30", income: "Mid–Premium", attitude: "Trend-led" } },
  { key: "West",    cities: "Mumbai · Pune · Ahmedabad",        factors: { climate: 76, income: 86, digital: 88, beauty: 82, regulatory: 66, retail: 84 }, trait: { age: "25–35", income: "Premium", attitude: "Derma-led" } },
  { key: "South-1", cities: "Bengaluru · Hyderabad",            factors: { climate: 74, income: 82, digital: 92, beauty: 80, regulatory: 62, retail: 80 }, trait: { age: "25–30", income: "Mid–Premium", attitude: "Convenience-first" } },
  { key: "South-2", cities: "Chennai · Kochi · Coimbatore",     factors: { climate: 91, income: 70, digital: 76, beauty: 76, regulatory: 64, retail: 70 }, trait: { age: "31–35", income: "Mid", attitude: "Sensitive / barrier" } },
  { key: "East",    cities: "Kolkata · Guwahati · Patna",       factors: { climate: 80, income: 62, digital: 66, beauty: 64, regulatory: 58, retail: 60 }, trait: { age: "31–45", income: "Mass–Mid", attitude: "Value-seeker" } },
];
export const FACTOR_LABELS = [
  ["climate", "Climate & UV load"], ["income", "Income & affordability"],
  ["digital", "Digital & q-comm reach"], ["beauty", "Beauty & derma consciousness"],
  ["regulatory", "Claims & regulatory scrutiny"], ["retail", "Retail & pharmacy density"],
];
export const FORMAT_LABELS = ["Fluid hero", "Mist", "Stick", "Biluma", "Trial ₹99"];
export const REGION_FORMAT = {
  North: [48, 22, 8, 14, 8], West: [44, 20, 9, 19, 8], "South-1": [46, 21, 12, 13, 8],
  "South-2": [52, 26, 6, 8, 8], East: [50, 18, 7, 15, 10],
};
export const MEDIA_LABELS = ["Derm detailing", "Quick commerce", "Creators / social", "Modern retail", "Search / e-com"];
export const REGION_MEDIA = {
  North: [18, 24, 28, 18, 12], West: [22, 22, 24, 20, 12], "South-1": [14, 34, 26, 12, 14],
  "South-2": [24, 18, 18, 28, 12], East: [20, 16, 20, 32, 12],
};
// per-channel regional sales index (aligns to REGIONS order); reconciles with region factors
export const REGION_CHANNEL_SALES = {
  "general-trade":  [112, 116, 98, 96, 90],
  "modern-trade":   [104, 124, 116, 90, 74],
  "quick-commerce": [92, 120, 140, 92, 60],
  "derm-clinics":   [104, 118, 116, 92, 78],
  "e-commerce":     [104, 118, 124, 94, 80],
  "d2c":            [100, 128, 136, 88, 66],
};

// ---- Channels (reconciled) --------------------------------------------------
export const CHANNELS = [
  {
    slug: "general-trade", name: "General Trade", role: "Reach & pharmacy conversion",
    share: 12, growth: "+9%", attach: 12, repeat: 29,
    headline: { metric: "Weighted distribution", value: "63%", delta: "+5 pt", up: true, note: "of priority hot-humid outlets stocking the hero SKU" },
    blurb: "Independent chemists, pharmacies and general stores served through distributors. The widest-reach channel, and where a dermatologist's recommendation converts into a purchase.",
    kpis: [
      { label: "Numeric reach", value: "41.2k", note: "outlets billed" },
      { label: "Attach rate", value: "12%", note: "lowest — recruits, leaks repeat" },
      { label: "Rx → pharmacy conversion", value: "12%", note: "script to nearby sale" },
      { label: "Repeat rate", value: "29%", note: "re-purchase within cycle" },
    ],
    bars: { title: "Growth by territory (indexed)", data: [ { k: "North", v: 112 }, { k: "West", v: 116 }, { k: "South-1", v: 98 }, { k: "South-2", v: 96 }, { k: "East", v: 90 } ] },
    trend: [82, 85, 88, 90, 93, 97],
    mix: [ { name: "Chemist / pharmacy", value: 58, color: C.congress }, { name: "General store", value: 30, color: C.gray }, { name: "Cosmetic store", value: 12, color: C.gold } ],
    issues: [
      { t: "Under-distribution in priority pincodes", d: "Hot-humid metros where daily-wear conversion should be highest are below target width.", sev: "high" },
      { t: "Derm-script handoff breaking", d: "Recommendations don't reliably land in a nearby pharmacy that stocks the SKU.", sev: "high" },
      { t: "Low repeat vs channels", d: "Widest reach, but repeat (29%) is the lowest — recruitment outpaces retention.", sev: "med" },
    ],
  },
  {
    slug: "modern-trade", name: "Modern Trade", role: "In-store execution & fill",
    share: 17, growth: "+12%", attach: 16, repeat: 40,
    headline: { metric: "Fill rate", value: "78%", delta: "-4 pt", up: false, note: "delivered vs ordered across organised beauty & pharmacy chains" },
    blurb: "Organised, planogram-controlled retail with a shelf you negotiate for — Nykaa, Tira, Sephora, Health & Glow and Apollo / Wellness Forever pharmacy chains.",
    kpis: [
      { label: "Like-for-like growth", value: "+8.5%", note: "same-store" },
      { label: "Attach rate", value: "16%", note: "mid — execution-led" },
      { label: "Share of shelf", value: "31%", note: "vs planogram 40%" },
      { label: "Repeat rate", value: "40%", note: "re-purchase within cycle" },
    ],
    bars: { title: "Growing vs de-growing stores (value ₹L)", data: [ { k: "Growing", v: 214 }, { k: "Flat", v: 96 }, { k: "De-growing", v: -88 } ] },
    trend: [88, 91, 94, 97, 100, 104],
    mix: [ { name: "Beauty retail (Nykaa/Tira)", value: 44, color: C.congress }, { name: "Pharmacy chains", value: 38, color: C.navy }, { name: "Health & beauty", value: 18, color: C.bright } ],
    issues: [
      { t: "Fill-rate miss capping sell-out", d: "Fill at 78% silently limits offtake even where demand exists.", sev: "high" },
      { t: "Listing gap on the hero SKU", d: "Fluid hero not listed in a set of high-footfall doors.", sev: "med" },
      { t: "Premium tier mis-merchandised", d: "Biluma corrective range not placed next to the daily-wear hero.", sev: "med" },
    ],
  },
  {
    slug: "quick-commerce", name: "Quick Commerce", role: "Dark-store OSA & impulse replenishment",
    share: 22, growth: "+34%", attach: 21, repeat: 44,
    headline: { metric: "Weighted dark-store OSA", value: "84%", delta: "+6 pt", up: true, note: "in-stock, weighted by pincode demand (Blinkit · Zepto · Instamart)" },
    blurb: "The fastest-growing channel — impulse and replenishment. A stock-out here is an immediate lost sale, so availability at the dark store is the sale.",
    kpis: [
      { label: "50ml-hero DRR", value: "1,240", note: "units / day" },
      { label: "Attach rate", value: "21%", note: "2nd highest" },
      { label: "Masstige share of basket", value: "59%", note: "vs 37% market-wide" },
      { label: "Repeat rate", value: "44%", note: "highest ex-derm" },
    ],
    bars: { title: "Dark-store availability by metro (%)", data: [ { k: "BLR", v: 88 }, { k: "DEL", v: 81 }, { k: "MUM", v: 86 }, { k: "HYD", v: 79 }, { k: "PUN", v: 90 } ] },
    trend: [70, 78, 86, 95, 104, 114],
    mix: [ { name: "Blinkit", value: 42, color: C.gold }, { name: "Zepto", value: 36, color: C.congress }, { name: "Instamart", value: 22, color: C.navy } ],
    issues: [
      { t: "Dark-store OOS in high-demand pincodes", d: "A handful of pincodes drive most of the lost-sales estimate.", sev: "high" },
      { t: "Replenishment lag", d: "Days-of-cover dipping below safety on the 50ml hero during heat spikes.", sev: "high" },
      { t: "Losing the search slot", d: "Share-of-search slipping to masstige competitors on the platform.", sev: "med" },
    ],
  },
  {
    slug: "derm-clinics", name: "Dermatology Clinics", role: "The trust engine",
    share: 9, growth: "+18%", attach: 15, repeat: 47,
    headline: { metric: "Derm-recommended share", value: "27%", delta: "+4 pt", up: true, note: "sunscreen-specific recommendation share, isolated from overall Cetaphil trust" },
    blurb: "A demand-creation channel, not a sales channel. It carries the highest repeat once converted — the moat becomes valuable when recommendation and sampling are made attributable.",
    kpis: [
      { label: "Detailing coverage", value: "68%", note: "of target panel active" },
      { label: "Samples distributed", value: "18.0k", note: "via IADVL derms" },
      { label: "Sample → purchase", value: "23%", note: "QR-traceable" },
      { label: "Repeat rate", value: "47%", note: "highest of any channel" },
    ],
    bars: { title: "Recommendation vs downstream conversion by city (%)", data: [ { k: "BLR", v: 31 }, { k: "DEL", v: 22 }, { k: "MUM", v: 29 }, { k: "CHE", v: 26 }, { k: "KOL", v: 18 } ] },
    trend: [19, 21, 23, 24, 26, 27],
    mix: [ { name: "Cosmetic derm", value: 52, color: C.congress }, { name: "Medical derm", value: 34, color: C.navy }, { name: "Aesthetic clinic", value: 14, color: C.teal } ],
    issues: [
      { t: "High recommendation, low conversion", d: "Trust is not fully monetised — the recommendation doesn't always reach a stocked point of sale.", sev: "high" },
      { t: "Sampling without traceability", d: "A share of samples carry no QR / code, so conversion can't be attributed.", sev: "med" },
      { t: "Advocacy concentration", d: "Advocacy is carried by too few derms; single-point dependency risk.", sev: "low" },
    ],
  },
  {
    slug: "e-commerce", name: "E-commerce", role: "Traffic → conversion",
    share: 34, growth: "+24%", attach: 18, repeat: 36,
    headline: { metric: "Conversion rate", value: "3.4%", delta: "+0.6 pt", up: true, note: "orders ÷ glance views (Amazon · Flipkart)" },
    blurb: "The largest revenue channel. Open marketplaces you list on but don't control — glance views are high because trust exists; the job is turning that traffic into conversion.",
    kpis: [
      { label: "Glance views", value: "2.6M", note: "trailing 30 days" },
      { label: "Attach rate", value: "18%", note: "mid — traffic-led" },
      { label: "Share of search", value: "18%", note: "branded + category" },
      { label: "Repeat rate", value: "36%", note: "re-purchase within cycle" },
    ],
    bars: { title: "Glance views vs conversion index by SKU", data: [ { k: "Fluid 50", v: 100 }, { k: "Fluid 30", v: 74 }, { k: "Mist", v: 41 }, { k: "Stick", v: 33 }, { k: "Tint", v: 58 } ] },
    trend: [90, 93, 96, 99, 102, 106],
    mix: [ { name: "Amazon", value: 58, color: C.gold }, { name: "Flipkart", value: 42, color: C.congress } ],
    issues: [
      { t: "High glance, low conversion on some listings", d: "A listing / claim / price problem, not a traffic problem.", sev: "high" },
      { t: "Out of buy-box on the hero", d: "Intermittent buy-box loss during sale events.", sev: "med" },
      { t: "Under-indexed on branded search", d: "Share-of-search below fair share for a #1-trust brand.", sev: "med" },
    ],
  },
  {
    slug: "d2c", name: "D2C", role: "First-party attach, repeat & LTV",
    share: 6, growth: "+30%", attach: 26, repeat: 41,
    headline: { metric: "Attach rate (first-party)", value: "26%", delta: "+5 pt", up: true, note: "the highest attach of any channel — measured cleanly here first, then modelled onto logged-in e-comm / qcomm" },
    blurb: "Your own store — the one place you own the customer record end-to-end and can measure attach and repeat directly. Small in share, but the highest-attach channel.",
    kpis: [
      { label: "Attach rate", value: "26%", note: "highest of any channel" },
      { label: "Subscription take-up", value: "14%", note: "auto-replenish" },
      { label: "LTV : CAC", value: "3.2x", note: "blended" },
      { label: "Repeat rate", value: "41%", note: "re-purchase within cycle" },
    ],
    bars: { title: "Cohort repeat curve (% retained)", data: [ { k: "M1", v: 100 }, { k: "M2", v: 63 }, { k: "M3", v: 48 }, { k: "M4", v: 41 }, { k: "M5", v: 38 }, { k: "M6", v: 36 } ] },
    trend: [92, 96, 100, 104, 108, 112],
    mix: [ { name: "New buyers", value: 62, color: C.bright }, { name: "Returning", value: 38, color: C.green } ],
    issues: [
      { t: "Attach happening, repeat lapsing", d: "Some attached users don't return within the replenishment cycle.", sev: "high" },
      { t: "Subscription under-adopted", d: "Auto-replenish take-up below potential for a daily-wear product.", sev: "med" },
      { t: "CAC creep on paid social", d: "Some acquisition sources drifting toward LTV parity.", sev: "low" },
    ],
  },
];
export const CHANNEL_BY_SLUG = Object.fromEntries(CHANNELS.map((c) => [c.slug, c]));
export const CHANNEL_CODE = { "general-trade": "GT", "modern-trade": "MT", "quick-commerce": "QC", "derm-clinics": "DC", "e-commerce": "EC", d2c: "D2" };

// ---- Customer base distributions (by channel) -------------------------------
export const CUST_LABELS = {
  age: ["18–24", "25–30", "31–35", "36–45", "46+"],
  gender: ["Female", "Male", "Other"],
  income: ["Mass", "Mid", "Premium"],
  tier: ["Metro", "Tier 1", "Tier 2", "Tier 3"],
  attitude: ["Derma-led", "Trend / aspirational", "Convenience-first", "Value-seeker", "Sensitive / barrier"],
  discovery: ["Dermatologist", "Quick commerce", "Creators / social", "In-store", "Search / marketplace"],
};
export const CUST_CHANNELS = ["All", "General Trade", "Modern Trade", "Quick Commerce", "Derm Clinics", "E-commerce", "D2C"];
export const CUSTOMER = {
  All:            { age: [20, 33, 25, 15, 7], gender: [63, 35, 2], income: [34, 45, 21], tier: [46, 29, 17, 8], attitude: [26, 24, 20, 18, 12], discovery: [18, 26, 24, 16, 16], repeat: 38, basket: 640, freq: 3.1 },
  "General Trade":{ age: [16, 28, 26, 20, 10], gender: [55, 43, 2], income: [52, 38, 10], tier: [22, 30, 30, 18], attitude: [22, 14, 24, 30, 10], discovery: [30, 10, 12, 40, 8], repeat: 29, basket: 410, freq: 2.4 },
  "Modern Trade": { age: [18, 32, 26, 17, 7], gender: [66, 32, 2], income: [30, 48, 22], tier: [52, 30, 13, 5], attitude: [28, 26, 22, 14, 10], discovery: [20, 14, 22, 36, 8], repeat: 40, basket: 560, freq: 3.0 },
  "Quick Commerce":{ age: [30, 38, 20, 9, 3], gender: [58, 40, 2], income: [28, 50, 22], tier: [70, 22, 6, 2], attitude: [18, 34, 30, 10, 8], discovery: [6, 44, 30, 8, 12], repeat: 44, basket: 520, freq: 3.6 },
  "Derm Clinics": { age: [14, 30, 30, 18, 8], gender: [64, 34, 2], income: [20, 46, 34], tier: [48, 32, 14, 6], attitude: [46, 14, 10, 10, 20], discovery: [68, 6, 8, 14, 4], repeat: 47, basket: 720, freq: 3.4 },
  "E-commerce":   { age: [22, 34, 24, 14, 6], gender: [60, 38, 2], income: [30, 46, 24], tier: [44, 30, 18, 8], attitude: [24, 28, 22, 14, 12], discovery: [10, 20, 30, 10, 30], repeat: 36, basket: 610, freq: 3.0 },
  "D2C":          { age: [26, 40, 22, 9, 3], gender: [68, 30, 2], income: [24, 44, 32], tier: [62, 26, 9, 3], attitude: [30, 30, 20, 8, 12], discovery: [12, 26, 34, 6, 22], repeat: 41, basket: 680, freq: 3.3 },
};

// ---- Attach analytics -------------------------------------------------------
export const COPURCHASE = [
  { anchor: "Oil-Control Wash", attach: 27, lift: 2.4, base: 64 },
  { anchor: "Biluma Corrective", attach: 33, lift: 2.8, base: 46 },
  { anchor: "Brightening Serum", attach: 24, lift: 2.1, base: 55 },
  { anchor: "Gentle Skin Cleanser", attach: 21, lift: 1.9, base: 100 },
  { anchor: "Moisturising Lotion", attach: 18, lift: 1.7, base: 82 },
  { anchor: "Baby / Mother range", attach: 9, lift: 1.2, base: 38 },
];
export const ATTACH_LADDER = [
  { ch: "D2C", color: C.green, Trial: 52, Attach: 26, Repeat: 14 },
  { ch: "Quick commerce", color: C.teal, Trial: 44, Attach: 21, Repeat: 11 },
  { ch: "E-commerce", color: C.congress, Trial: 41, Attach: 18, Repeat: 9 },
  { ch: "Modern trade", color: C.bright, Trial: 38, Attach: 16, Repeat: 7 },
  { ch: "General trade", color: C.gray, Trial: 33, Attach: 12, Repeat: 5 },
];
export const ATTACH_MATRIX = {
  channels: ["D2C", "Q-comm", "E-com", "MT", "GT"],
  rows: [
    { anchor: "Oil-Control Wash", v: [34, 30, 27, 24, 18] },
    { anchor: "Biluma Corrective", v: [39, 31, 30, 27, 22] },
    { anchor: "Brightening Serum", v: [31, 27, 24, 21, 15] },
    { anchor: "Gentle Cleanser", v: [27, 23, 20, 17, 12] },
    { anchor: "Moisturising Lotion", v: [24, 20, 18, 15, 10] },
  ],
};
export const WHITESPACE = { count: "34,200", note: "Cetaphil buyers with zero sunscreen attach, in hot-humid priority pincodes" };

// ---- Regional map (per-state choropleth) ------------------------------------
export const MAP_METRICS = [
  { key: "sun",     label: "Sun-care index",         unit: "",  domain: [70, 135], fmt: (v) => v },
  { key: "attach",  label: "Attach rate",            unit: "%", domain: [7, 25],   fmt: (v) => v },
  { key: "digital", label: "Digital & q-comm reach", unit: "",  domain: [48, 95],  fmt: (v) => v },
  { key: "asp",     label: "Avg ASP",                unit: "",  domain: [420, 720],fmt: (v) => `₹${v}` },
  { key: "derma",   label: "Derma-consciousness",    unit: "",  domain: [46, 85],  fmt: (v) => v },
];
// keyed by exact st_nm in india-states.geo.json
export const STATE_DATA = {
  "Maharashtra":      { region: "West", sun: 128, attach: 22, digital: 88, asp: 690, derma: 82 },
  "Karnataka":        { region: "South-1", sun: 134, attach: 24, digital: 92, asp: 705, derma: 84 },
  "Telangana":        { region: "South-1", sun: 120, attach: 21, digital: 86, asp: 680, derma: 80 },
  "Andhra Pradesh":   { region: "South-1", sun: 108, attach: 16, digital: 76, asp: 630, derma: 72 },
  "Tamil Nadu":       { region: "South-2", sun: 118, attach: 18, digital: 78, asp: 640, derma: 76 },
  "Kerala":           { region: "South-2", sun: 110, attach: 17, digital: 80, asp: 660, derma: 78 },
  "Puducherry":       { region: "South-2", sun: 112, attach: 17, digital: 76, asp: 640, derma: 74 },
  "Delhi":            { region: "North", sun: 130, attach: 21, digital: 84, asp: 700, derma: 78 },
  "Haryana":          { region: "North", sun: 104, attach: 15, digital: 74, asp: 620, derma: 66 },
  "Punjab":           { region: "North", sun: 100, attach: 14, digital: 72, asp: 610, derma: 64 },
  "Chandigarh":       { region: "North", sun: 118, attach: 18, digital: 80, asp: 680, derma: 76 },
  "Uttar Pradesh":    { region: "North", sun: 88, attach: 11, digital: 62, asp: 520, derma: 58 },
  "Uttarakhand":      { region: "North", sun: 90, attach: 12, digital: 64, asp: 540, derma: 60 },
  "Himachal Pradesh": { region: "North", sun: 86, attach: 11, digital: 60, asp: 520, derma: 58 },
  "Jammu and Kashmir":{ region: "North", sun: 72, attach: 8, digital: 52, asp: 430, derma: 48 },
  "Rajasthan":        { region: "North", sun: 84, attach: 10, digital: 60, asp: 500, derma: 56 },
  "Gujarat":          { region: "West", sun: 116, attach: 19, digital: 84, asp: 660, derma: 74 },
  "Goa":              { region: "West", sun: 122, attach: 20, digital: 82, asp: 700, derma: 80 },
  "Madhya Pradesh":   { region: "North", sun: 82, attach: 10, digital: 58, asp: 490, derma: 54 },
  "Chhattisgarh":     { region: "East", sun: 78, attach: 9, digital: 56, asp: 460, derma: 52 },
  "West Bengal":      { region: "East", sun: 96, attach: 13, digital: 66, asp: 560, derma: 64 },
  "Bihar":            { region: "East", sun: 74, attach: 8, digital: 54, asp: 440, derma: 48 },
  "Jharkhand":        { region: "East", sun: 76, attach: 9, digital: 55, asp: 450, derma: 50 },
  "Odisha":           { region: "East", sun: 80, attach: 9, digital: 58, asp: 470, derma: 52 },
  "Assam":            { region: "East", sun: 78, attach: 9, digital: 56, asp: 460, derma: 50 },
  "Manipur":          { region: "East", sun: 70, attach: 7, digital: 50, asp: 420, derma: 46 },
  "Meghalaya":        { region: "East", sun: 71, attach: 7, digital: 50, asp: 420, derma: 46 },
  "Mizoram":          { region: "East", sun: 70, attach: 7, digital: 50, asp: 420, derma: 46 },
  "Nagaland":         { region: "East", sun: 70, attach: 7, digital: 50, asp: 420, derma: 46 },
  "Tripura":          { region: "East", sun: 72, attach: 8, digital: 52, asp: 430, derma: 48 },
  "Arunachal Pradesh":{ region: "East", sun: 70, attach: 7, digital: 48, asp: 420, derma: 46 },
  "Sikkim":           { region: "East", sun: 74, attach: 8, digital: 54, asp: 450, derma: 50 },
  "Ladakh":           { region: "North", sun: 72, attach: 8, digital: 52, asp: 440, derma: 48 },
  "Andaman and Nicobar Islands": { region: "East", sun: 76, attach: 8, digital: 54, asp: 450, derma: 50 },
  "Lakshadweep":      { region: "South-2", sun: 78, attach: 9, digital: 56, asp: 460, derma: 52 },
  "Dadra and Nagar Haveli and Daman and Diu": { region: "West", sun: 100, attach: 14, digital: 72, asp: 600, derma: 66 },
};
