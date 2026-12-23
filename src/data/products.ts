/**
 * بيانات تجريبية بالكامل لمتجر وهمي اسمه «متجر نور».
 * كل المنتجات والأسعار والمواصفات هنا خيالية ومكتوبة لغرض العرض في
 * البورتفوليو فقط — لا يوجد منتج حقيقي ولا عملية شراء حقيقية.
 *
 * Fully fictional demo data for an imaginary store ("Noor Store").
 * Every product, price and spec below is invented for portfolio
 * demonstration only.
 */

export type CategoryId =
  | "electronics"
  | "home"
  | "beauty"
  | "sports"
  | "fashion";

export interface Category {
  id: CategoryId;
  name: string;
  tagline: string;
  /** Gradient stops used by the CSS/SVG category visual. */
  gradient: [string, string];
}

export const categories: Category[] = [
  {
    id: "electronics",
    name: "إلكترونيات",
    tagline: "سماعات وساعات وملحقات ذكية",
    gradient: ["#0f766e", "#134e4a"],
  },
  {
    id: "home",
    name: "المنزل والمطبخ",
    tagline: "أدوات عملية لبيت أرتب",
    gradient: ["#b45309", "#78350f"],
  },
  {
    id: "beauty",
    name: "العناية والجمال",
    tagline: "روتين عناية بسيط وفعّال",
    gradient: ["#be185d", "#831843"],
  },
  {
    id: "sports",
    name: "رياضة ولياقة",
    tagline: "معدات خفيفة لتمرينك اليومي",
    gradient: ["#1d4ed8", "#1e3a8a"],
  },
  {
    id: "fashion",
    name: "أزياء وإكسسوارات",
    tagline: "قطع يومية مريحة",
    gradient: ["#6d28d9", "#4c1d95"],
  },
];

/** Icon keys rendered as inline SVG in `ProductVisual` — no image files. */
export type VisualIcon =
  | "headphones"
  | "watch"
  | "speaker"
  | "keyboard"
  | "lamp"
  | "kettle"
  | "chair"
  | "bottle"
  | "cream"
  | "perfume"
  | "mat"
  | "dumbbell"
  | "bag"
  | "shoes"
  | "sunglasses"
  | "wallet";

export interface ProductOptions {
  /** Label shown above the selector, e.g. «المقاس» or «السعة». */
  label: string;
  values: string[];
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  category: CategoryId;
  /** Price in Saudi Riyal (fictional demo price). */
  price: number;
  /** Optional "before" price shown struck-through. Also fictional. */
  compareAtPrice?: number;
  shortDescription: string;
  description: string;
  specs: string[];
  options?: ProductOptions;
  colors?: string[];
  featured?: boolean;
  visual: {
    icon: VisualIcon;
    gradient: [string, string];
  };
}

export const products: Product[] = [
  {
    id: "p01",
    slug: "wireless-headphones",
    name: "سماعات لاسلكية بعزل ضوضاء",
    category: "electronics",
    price: 349,
    compareAtPrice: 449,
    shortDescription: "صوت واضح وبطارية تدوم طوال اليوم.",
    description:
      "سماعات فوق الأذن بتصميم مريح للاستخدام الطويل، مع عزل ضوضاء نشط وبلوتوث سريع الاقتران. منتج تجريبي لعرض واجهة المتجر فقط.",
    specs: ["بلوتوث 5.3", "بطارية حتى 40 ساعة (مواصفة تجريبية)", "شحن USB-C", "وزن خفيف 248 غرام"],
    colors: ["أسود", "أبيض", "كحلي"],
    featured: true,
    visual: { icon: "headphones", gradient: ["#0f766e", "#042f2e"] },
  },
  {
    id: "p02",
    slug: "smart-watch",
    name: "ساعة ذكية للياقة",
    category: "electronics",
    price: 599,
    shortDescription: "تتبّع النشاط والنوم من معصمك.",
    description:
      "ساعة ذكية بشاشة واضحة تحت الشمس وحساسات لقياس نبض القلب والخطوات. منتج تجريبي لعرض واجهة المتجر فقط.",
    specs: ["شاشة AMOLED", "مقاومة للماء IP68 (مواصفة تجريبية)", "تتبع نوم ونشاط", "أحزمة قابلة للتبديل"],
    options: { label: "مقاس الشاشة", values: ["41 مم", "45 مم"] },
    colors: ["أسود", "فضي"],
    featured: true,
    visual: { icon: "watch", gradient: ["#155e75", "#082f49"] },
  },
  {
    id: "p03",
    slug: "portable-speaker",
    name: "مكبر صوت محمول",
    category: "electronics",
    price: 199,
    compareAtPrice: 259,
    shortDescription: "حجم صغير وصوت يملأ الغرفة.",
    description:
      "مكبر صوت محمول بتصميم متين مناسب للبيت والرحلات القصيرة. منتج تجريبي لعرض واجهة المتجر فقط.",
    specs: ["بلوتوث 5.1", "بطارية حتى 12 ساعة (مواصفة تجريبية)", "مقاومة رذاذ الماء", "ميكروفون مدمج"],
    colors: ["رمادي", "أخضر"],
    visual: { icon: "speaker", gradient: ["#0369a1", "#0c4a6e"] },
  },
  {
    id: "p04",
    slug: "mechanical-keyboard",
    name: "لوحة مفاتيح ميكانيكية عربية",
    category: "electronics",
    price: 279,
    shortDescription: "حروف عربية وإنجليزية وإضاءة هادئة.",
    description:
      "لوحة مفاتيح ميكانيكية بحروف عربية واضحة ومفاتيح هادئة مناسبة للكتابة الطويلة والعمل من البيت. منتج تجريبي لعرض واجهة المتجر فقط.",
    specs: ["حروف عربية وإنجليزية", "اتصال سلكي ولاسلكي", "إضاءة خلفية قابلة للتعديل", "هيكل ألمنيوم"],
    options: { label: "نوع المفاتيح", values: ["هادئة", "ملموسة"] },
    visual: { icon: "keyboard", gradient: ["#334155", "#0f172a"] },
  },
  {
    id: "p05",
    slug: "desk-lamp",
    name: "مصباح مكتب قابل للتعديل",
    category: "home",
    price: 129,
    shortDescription: "إضاءة دافئة تريح العين أثناء المذاكرة والعمل.",
    description:
      "مصباح مكتب بذراع قابلة للتعديل ودرجات إضاءة متعددة تناسب القراءة والعمل الليلي. منتج تجريبي لعرض واجهة المتجر فقط.",
    specs: ["3 درجات حرارة لون", "ذراع قابلة للطي", "شحن USB", "قاعدة ثابتة"],
    colors: ["أبيض", "أسود"],
    featured: true,
    visual: { icon: "lamp", gradient: ["#d97706", "#92400e"] },
  },
  {
    id: "p06",
    slug: "electric-kettle",
    name: "غلاية كهربائية سريعة",
    category: "home",
    price: 159,
    compareAtPrice: 199,
    shortDescription: "ماء ساخن في دقائق للشاي والقهوة.",
    description:
      "غلاية كهربائية بجسم ستانلس وخاصية إيقاف تلقائي عند الغليان. منتج تجريبي لعرض واجهة المتجر فقط.",
    specs: ["سعة 1.7 لتر", "إيقاف تلقائي", "قاعدة دوّارة 360 درجة", "فلتر قابل للفك"],
    options: { label: "السعة", values: ["1.2 لتر", "1.7 لتر"] },
    visual: { icon: "kettle", gradient: ["#b45309", "#451a03"] },
  },
  {
    id: "p07",
    slug: "reading-chair",
    name: "كرسي قراءة مريح",
    category: "home",
    price: 749,
    shortDescription: "ركن هادئ للقراءة والقهوة.",
    description:
      "كرسي قراءة بقماش سهل التنظيف ومسند ظهر داعم، مناسب لغرفة المعيشة أو ركن المكتب. منتج تجريبي لعرض واجهة المتجر فقط.",
    specs: ["قماش مقاوم للبقع (مواصفة تجريبية)", "أرجل خشب طبيعي", "وسادة ظهر إضافية", "تركيب بسيط"],
    colors: ["بيج", "رمادي", "زيتي"],
    visual: { icon: "chair", gradient: ["#a16207", "#713f12"] },
  },
  {
    id: "p08",
    slug: "insulated-bottle",
    name: "قارورة ماء معزولة",
    category: "home",
    price: 69,
    shortDescription: "تحافظ على برودة الماء طوال الدوام.",
    description:
      "قارورة ستانلس معزولة بغطاء محكم لا يسرّب، مناسبة للدوام والجامعة والسيارة. منتج تجريبي لعرض واجهة المتجر فقط.",
    specs: ["ستانلس 304", "عزل مزدوج الجدار", "غطاء محكم الإغلاق", "تناسب حامل أكواب السيارة"],
    options: { label: "السعة", values: ["500 مل", "750 مل", "1 لتر"] },
    colors: ["أزرق", "أسود", "وردي"],
    visual: { icon: "bottle", gradient: ["#0e7490", "#164e63"] },
  },
  {
    id: "p09",
    slug: "moisturizing-cream",
    name: "كريم ترطيب يومي",
    category: "beauty",
    price: 89,
    shortDescription: "ترطيب خفيف بدون إحساس دهني.",
    description:
      "كريم ترطيب يومي بتركيبة خفيفة سريعة الامتصاص للبشرة العادية والمختلطة. منتج تجريبي لعرض واجهة المتجر فقط، وليس منتجًا طبيًا.",
    specs: ["حجم 100 مل", "خالٍ من العطور القوية", "مناسب للاستخدام اليومي", "عبوة بمضخة"],
    featured: true,
    visual: { icon: "cream", gradient: ["#db2777", "#831843"] },
  },
  {
    id: "p10",
    slug: "oud-perfume",
    name: "عطر عود شرقي",
    category: "beauty",
    price: 229,
    compareAtPrice: 289,
    shortDescription: "نفحات عود وعنبر للمساء.",
    description:
      "عطر شرقي بنفحات العود والعنبر والمسك، بثبات مناسب للسهرات والمناسبات. منتج تجريبي لعرض واجهة المتجر فقط.",
    specs: ["حجم 50 مل", "تركيز أو دو بارفان", "زجاجة زجاجية ثقيلة", "علبة إهداء بسيطة"],
    options: { label: "الحجم", values: ["50 مل", "100 مل"] },
    visual: { icon: "perfume", gradient: ["#9d174d", "#500724"] },
  },
  {
    id: "p11",
    slug: "yoga-mat",
    name: "سجادة تمرين سميكة",
    category: "sports",
    price: 119,
    shortDescription: "راحة للركب وثبات أثناء التمرين.",
    description:
      "سجادة تمرين بسماكة مريحة وسطح مانع للانزلاق، خفيفة وسهلة الحمل بحزام مرفق. منتج تجريبي لعرض واجهة المتجر فقط.",
    specs: ["سماكة 8 مم", "سطح مانع للانزلاق", "حزام حمل مرفق", "سهلة المسح والتنظيف"],
    colors: ["بنفسجي", "أزرق", "رمادي"],
    featured: true,
    visual: { icon: "mat", gradient: ["#2563eb", "#172554"] },
  },
  {
    id: "p12",
    slug: "adjustable-dumbbell",
    name: "دمبل قابل للتعديل",
    category: "sports",
    price: 399,
    shortDescription: "أوزان متعددة في قطعة واحدة توفّر المساحة.",
    description:
      "دمبل واحد بأوزان قابلة للتعديل بضغطة زر، مناسب للتمرين المنزلي في مساحة صغيرة. منتج تجريبي لعرض واجهة المتجر فقط.",
    specs: ["من 2.5 إلى 24 كجم (مواصفة تجريبية)", "تعديل سريع للوزن", "قبضة مريحة", "قاعدة تخزين"],
    visual: { icon: "dumbbell", gradient: ["#1e40af", "#111827"] },
  },
  {
    id: "p13",
    slug: "canvas-backpack",
    name: "حقيبة ظهر قماشية",
    category: "fashion",
    price: 179,
    compareAtPrice: 219,
    shortDescription: "جيب مبطّن للابتوب ومساحة ليومك كله.",
    description:
      "حقيبة ظهر قماشية متينة بجيب مبطّن للابتوب حتى 15.6 بوصة وجيوب داخلية منظمة. منتج تجريبي لعرض واجهة المتجر فقط.",
    specs: ["جيب لابتوب مبطّن", "قماش مقاوم لرذاذ الماء", "جيب خلفي مخفي", "أحزمة كتف مبطّنة"],
    colors: ["أسود", "كحلي", "بيج"],
    featured: true,
    visual: { icon: "bag", gradient: ["#7c3aed", "#2e1065"] },
  },
  {
    id: "p14",
    slug: "running-shoes",
    name: "حذاء جري خفيف",
    category: "sports",
    price: 329,
    shortDescription: "نعل مرن وخامة تسمح بالتهوية.",
    description:
      "حذاء جري يومي بنعل إسفنجي مرن وخامة علوية خفيفة تسمح بمرور الهواء. منتج تجريبي لعرض واجهة المتجر فقط.",
    specs: ["نعل إسفنجي مرن", "خامة علوية شبكية", "وزن خفيف", "مناسب للجري اليومي"],
    options: { label: "المقاس", values: ["40", "41", "42", "43", "44", "45"] },
    colors: ["أبيض", "أسود", "أحمر"],
    visual: { icon: "shoes", gradient: ["#0284c7", "#082f49"] },
  },
  {
    id: "p15",
    slug: "sunglasses",
    name: "نظارة شمسية كلاسيكية",
    category: "fashion",
    price: 149,
    shortDescription: "إطار خفيف وعدسات مستقطبة.",
    description:
      "نظارة شمسية بإطار كلاسيكي خفيف وعدسات مستقطبة تقلل الوهج أثناء القيادة. منتج تجريبي لعرض واجهة المتجر فقط.",
    specs: ["عدسات مستقطبة", "حماية UV400 (مواصفة تجريبية)", "علبة صلبة مرفقة", "قطعة قماش للتنظيف"],
    colors: ["أسود", "بني"],
    visual: { icon: "sunglasses", gradient: ["#9333ea", "#3b0764"] },
  },
  {
    id: "p16",
    slug: "leather-wallet",
    name: "محفظة جلدية نحيفة",
    category: "fashion",
    price: 99,
    compareAtPrice: 139,
    shortDescription: "بطاقاتك ونقودك بدون انتفاخ في الجيب.",
    description:
      "محفظة نحيفة بجلد طبيعي الملمس وجيوب منظمة للبطاقات والنقود الورقية. منتج تجريبي لعرض واجهة المتجر فقط.",
    specs: ["6 جيوب بطاقات", "جيب نقود ورقية", "خياطة متينة", "تصميم نحيف"],
    colors: ["بني", "أسود"],
    visual: { icon: "wallet", gradient: ["#6d28d9", "#1e1b4b"] },
  },
];

export function getCategory(id: CategoryId): Category {
  // Categories are a closed union, so the lookup always succeeds.
  return categories.find((c) => c.id === id) ?? categories[0];
}

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getProductById(id: string): Product | undefined {
  return products.find((p) => p.id === id);
}

export const featuredProducts = products.filter((p) => p.featured);
