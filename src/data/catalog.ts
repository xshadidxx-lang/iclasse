export type Lang = 'en' | 'ar';
export type ViewMode = 'home' | 'shop' | 'staff';

export const IMAGES = {
  heroSuit: '/src/assets/images/hero_boutique_suit_1797672628776.jpg',
  chalkStripe: '/src/assets/images/scabal_chalk_stripe_1797672628169.jpg',
  groomTuxedo: '/src/assets/images/groom_tuxedo_editorial_1797672628812.jpg',
  whiteShirt: '/src/assets/images/menswear_white_shirt_1797672630237.jpg',
  leatherShoes: '/src/assets/images/menswear_leather_shoes_1797672629951.jpg',
  storefront: '/src/assets/images/storefront_al_baraka_1797672630933.jpg',
} as const;

export type SwatchClass =
  | 'swatch-chalk'
  | 'swatch-glen'
  | 'swatch-flannel'
  | 'swatch-herringbone'
  | 'swatch-evening'
  | 'swatch-midnight'
  | 'swatch-windowpane';

export interface Product {
  id: string;
  category: 'mtm' | 'rtw';
  house: string;
  name: Record<Lang, string>;
  price: number;
  pricePrefix?: Record<Lang, string>;
  sizes: string[];
  defaultSize: string;
  image?: string;
  swatchClass?: SwatchClass;
  fabric: Record<Lang, string>;
  description: Record<Lang, string>;
  leadTime: Record<Lang, string>;
  featured?: boolean;
}

export const PRODUCTS: Product[] = [
  {
    id: 'mtm-chalk',
    category: 'mtm',
    house: 'Scabal',
    name: {
      en: 'Made-to-measure suit, navy chalk stripe',
      ar: 'بدلة تفصيل حسب المقاس، كحلي مقلّم بالطباشير',
    },
    price: 1150,
    pricePrefix: { en: 'from', ar: 'ابتداءً من' },
    sizes: ['EU 46', 'EU 48', 'EU 50', 'EU 52', 'EU 54', 'EU 56'],
    defaultSize: 'EU 50',
    image: IMAGES.chalkStripe,
    swatchClass: 'swatch-chalk',
    fabric: {
      en: 'Super 130s pure virgin wool · 280 g/m',
      ar: 'صوف بكر نقي سوبر 130 · 280 جم/م',
    },
    description: {
      en: 'Cut individually to your measurements from Scabal Brussels cloth. Choose lapel width, button stance, canvas structure, horn buttons, and Bemberg lining during your consultation.',
      ar: 'تُفصّل بدقة وفق مقاساتك من أقمشة Scabal بروكسل. اختر عرض الياقة، الأزرار الطبيعية، البطانة الداخلية، والتفاصيل خلال جلسة القياس.',
    },
    leadTime: {
      en: 'Measurements in store · two or three fittings',
      ar: 'أخذ المقاسات في المتجر · جلستا قياس أو ثلاث',
    },
    featured: true,
  },
  {
    id: 'rtw-midnight',
    category: 'rtw',
    house: 'Strellson',
    name: {
      en: 'Two-piece suit, midnight navy',
      ar: 'بدلة من قطعتين، كحلي منتصف الليل',
    },
    price: 520,
    sizes: ['EU 46', 'EU 48', 'EU 50', 'EU 52', 'EU 54', 'EU 56'],
    defaultSize: 'EU 50',
    swatchClass: 'swatch-midnight',
    fabric: {
      en: 'Virgin wool twill · year-round weight',
      ar: 'صوف بكر ناعم · مناسب لجميع الفصول',
    },
    description: {
      en: 'Clean Swiss tailoring with a natural shoulder line and crisp drape. Ready for immediate wear or complimentary sleeve and hem adjustments in Amman.',
      ar: 'تصميم سويسري أنيق بكتف طبيعي وقصّة متوازنة. جاهز للارتداء أو للتعديل السريع في البوتيك بعمّان.',
    },
    leadTime: {
      en: 'In stock · Amman delivery in 2 working days',
      ar: 'متوفر · التوصيل في عمّان خلال يومي عمل',
    },
    featured: true,
  },
  {
    id: 'mtm-glen',
    category: 'mtm',
    house: 'Scabal',
    name: {
      en: 'Made-to-measure suit, Prince of Wales check',
      ar: 'بدلة تفصيل حسب المقاس، كاروهات برنس أوف ويلز',
    },
    price: 1150,
    pricePrefix: { en: 'from', ar: 'ابتداءً من' },
    sizes: ['EU 46', 'EU 48', 'EU 50', 'EU 52', 'EU 54', 'EU 56'],
    defaultSize: 'EU 50',
    swatchClass: 'swatch-glen',
    fabric: {
      en: 'Super 120s worsted wool · subtle overcheck',
      ar: 'صوف ممشط سوبر 120 · كاروهات كلاسيكية',
    },
    description: {
      en: 'An understated heritage check built for daylight boardrooms and winter receptions alike. Pattern-matched carefully across shoulder, pocket, and sleeve.',
      ar: 'نقشة تراثية هادئة تناسب اجتماعات العمل والمناسبات النهارية والشتوية، مع مطابقة دقيقة للخطوط عند الكتف والجيوب.',
    },
    leadTime: {
      en: 'Measurements in store · two or three fittings',
      ar: 'أخذ المقاسات في المتجر · جلستا قياس أو ثلاث',
    },
    featured: true,
  },
  {
    id: 'rtw-shirt',
    category: 'rtw',
    house: 'Stenströms',
    name: {
      en: 'White formal shirt',
      ar: 'قميص رسمي أبيض',
    },
    price: 145,
    sizes: ['38', '39', '40', '41', '42', '43', '44'],
    defaultSize: '41',
    image: IMAGES.whiteShirt,
    fabric: {
      en: 'Two-fold Egyptian cotton twill · mother-of-pearl buttons',
      ar: 'قطن مصري مزدوج الغزل · أزرار عرق اللؤلؤ',
    },
    description: {
      en: 'From Helsingborg since 1899. Cut with a structured spread collar that holds cleanly under a silk tie or worn open beneath tailoring.',
      ar: 'من دار Stenströms السويدية منذ 1899. ياقة متماسكة تحافظ على شكلها تحت ربطة العنق أو مفتوحة أسفل الجاكيت.',
    },
    leadTime: {
      en: 'In stock · Amman delivery in 2 working days',
      ar: 'متوفر · التوصيل في عمّان خلال يومي عمل',
    },
    featured: true,
  },
  {
    id: 'mtm-flannel',
    category: 'mtm',
    house: 'Scabal',
    name: {
      en: 'Made-to-measure suit, grey flannel',
      ar: 'بدلة تفصيل حسب المقاس، فلانيل رمادي',
    },
    price: 1090,
    pricePrefix: { en: 'from', ar: 'ابتداءً من' },
    sizes: ['EU 46', 'EU 48', 'EU 50', 'EU 52', 'EU 54', 'EU 56'],
    defaultSize: 'EU 50',
    swatchClass: 'swatch-flannel',
    fabric: {
      en: 'Brushed wool flannel · 340 g/m',
      ar: 'صوف فلانيل ناعم · 340 جم/م',
    },
    description: {
      en: 'Soft, matte charcoal-grey flannel tailored for crisp drape during Amman’s cooler months. Effortless paired with white cotton or fine merino.',
      ar: 'صوف فلانيل رمادي مطفأ بلمسة دافئة وقصّة انسيابية مثالية لأشهر الشتاء في عمّان.',
    },
    leadTime: {
      en: 'Measurements in store · two or three fittings',
      ar: 'أخذ المقاسات في المتجر · جلستا قياس أو ثلاث',
    },
  },
  {
    id: 'mtm-dinner',
    category: 'mtm',
    house: 'Scabal',
    name: {
      en: 'Made-to-measure dinner suit, black',
      ar: 'بدلة سهرة وتكسيدو تفصيل حسب المقاس، أسود',
    },
    price: 1290,
    pricePrefix: { en: 'from', ar: 'ابتداءً من' },
    sizes: ['EU 46', 'EU 48', 'EU 50', 'EU 52', 'EU 54', 'EU 56'],
    defaultSize: 'EU 50',
    image: IMAGES.groomTuxedo,
    swatchClass: 'swatch-evening',
    fabric: {
      en: 'Evening barathea wool · silk grosgrain lapel',
      ar: 'صوف باراثيا للمناسبات · ياقة حرير طبيعي',
    },
    description: {
      en: 'Our flagship black-tie commission for grooms and evening galas. Peak or shawl silk lapel with braided side stripe trousers tailored to your stance.',
      ar: 'الخيار الأول للعريس والسهرات الرسمية. ياقة حريرية مدببة أو شال مع بنطال بقصّة متقنة.',
    },
    leadTime: {
      en: 'Book 6 weeks before the wedding',
      ar: 'يُنصح بالحجز قبل الزفاف بستة أسابيع',
    },
  },
  {
    id: 'mtm-herringbone',
    category: 'mtm',
    house: 'Scabal',
    name: {
      en: 'Made-to-measure jacket, charcoal herringbone',
      ar: 'جاكيت تفصيل حسب المقاس، هيرينغبون فحمي',
    },
    price: 690,
    pricePrefix: { en: 'from', ar: 'ابتداءً من' },
    sizes: ['EU 46', 'EU 48', 'EU 50', 'EU 52', 'EU 54', 'EU 56'],
    defaultSize: 'EU 50',
    swatchClass: 'swatch-herringbone',
    fabric: {
      en: 'Classic herringbone wool weave · half-lined',
      ar: 'نسيج صوف هيرينغبون كلاسيكي · نصف مبطّن',
    },
    description: {
      en: 'A versatile single-breasted jacket that anchors both flannel trousers from Hiltl and evening denim.',
      ar: 'جاكيت عملي متعدد الاستخدامات يتكامل مع بناطيل Hiltl أو الإطلالات المسائية الأنيقة.',
    },
    leadTime: {
      en: 'Measurements in store · two fittings',
      ar: 'أخذ المقاسات في المتجر · جلستا قياس',
    },
  },
  {
    id: 'rtw-windowpane',
    category: 'rtw',
    house: 'Strellson',
    name: {
      en: 'Windowpane suit, navy',
      ar: 'بدلة بنقشة ويندوبين، كحلي',
    },
    price: 560,
    sizes: ['EU 46', 'EU 48', 'EU 50', 'EU 52', 'EU 54'],
    defaultSize: 'EU 50',
    swatchClass: 'swatch-windowpane',
    fabric: {
      en: 'Fine wool weave · sharp tonal check',
      ar: 'صوف فاخر بنقشة مربعات ناعمة',
    },
    description: {
      en: 'Deep navy tailoring overlaid with a delicate pale blue windowpane check for quiet architectural definition.',
      ar: 'لون كحلي عميق مع مربعات دقيقة تمنح البدلة حضوراً واضحاً دون مبالغة.',
    },
    leadTime: {
      en: 'In stock · Amman delivery in 2 working days',
      ar: 'متوفر · التوصيل في عمّان خلال يومي عمل',
    },
  },
  {
    id: 'rtw-milestone',
    category: 'rtw',
    house: 'Milestone',
    name: {
      en: 'Black jacket',
      ar: 'جاكيت خارجي أسود',
    },
    price: 340,
    sizes: ['EU 48', 'EU 50', 'EU 52', 'EU 54', 'EU 56'],
    defaultSize: 'EU 50',
    swatchClass: 'swatch-evening',
    fabric: {
      en: 'Weather-resistant matte shell · Bavarian tailoring',
      ar: 'نسيج مطفأ مقاوم للعوامل الجوية · تصميم بافاري',
    },
    description: {
      en: 'Designed in Bavaria to layer cleanly over a suit jacket or merino knit during crisp Amman evenings.',
      ar: 'مصمم في بافاريا للارتداء بانسيابية فوق البدلة أو التريكو خلال أمسيات عمّان الباردة.',
    },
    leadTime: {
      en: 'In stock · Amman delivery in 2 working days',
      ar: 'متوفر · التوصيل في عمّان خلال يومي عمل',
    },
  },
];

export interface ClothSwatch {
  id: string;
  name: Record<Lang, string>;
  code: string;
  weight: string;
  swatchClass: SwatchClass;
  image?: string;
  note: Record<Lang, string>;
}

export const CLOTH_SWATCHES: ClothSwatch[] = [
  {
    id: 'chalk',
    name: { en: 'Navy chalk stripe', ar: 'كحلي مقلّم بالطباشير' },
    code: 'SC-130 · 70412',
    weight: '280 g/m · Super 130s',
    swatchClass: 'swatch-chalk',
    image: IMAGES.chalkStripe,
    note: {
      en: 'Crisp authority for business tailoring with a softly diffused chalk stripe.',
      ar: 'حضور كلاسيكي رفيع لبدلات العمل بخط طباشير ناعم.',
    },
  },
  {
    id: 'glen',
    name: { en: 'Glen check', ar: 'كاروهات غلين تشيك' },
    code: 'SC-120 · 60288',
    weight: '270 g/m · Super 120s',
    swatchClass: 'swatch-glen',
    note: {
      en: 'Heritage Prince of Wales check woven for effortless drape from morning to dinner.',
      ar: 'نقشة برنس أوف ويلز العريقة بانسيابية تناسب النهار والمساء.',
    },
  },
  {
    id: 'flannel',
    name: { en: 'Grey flannel', ar: 'فلانيل رمادي' },
    code: 'SC-FLN · 50819',
    weight: '340 g/m · Virgin Wool',
    swatchClass: 'swatch-flannel',
    note: {
      en: 'Matte brushed surface tailored specifically for Amman winters.',
      ar: 'ملمس فلانيل مطفأ ودافئ مثالي لأجواء عمّان الشتوية.',
    },
  },
  {
    id: 'herringbone',
    name: { en: 'Herringbone', ar: 'هيرينغبون فحمي' },
    code: 'SC-HRB · 40921',
    weight: '300 g/m · Pure Wool',
    swatchClass: 'swatch-herringbone',
    note: {
      en: 'Subtle chevron texture giving solid charcoal jackets quiet depth.',
      ar: 'نسيج متعرّج هادئ يضفي عمقاً فاخراً على الجاكيت الفحمي.',
    },
  },
  {
    id: 'evening',
    name: { en: 'Evening barathea', ar: 'باراثيا للمناسبات' },
    code: 'SC-BLK · 90105',
    weight: '310 g/m · Barathea',
    swatchClass: 'swatch-evening',
    note: {
      en: 'Dense, low-sheen ceremonial black built for dinner suits and weddings.',
      ar: 'قماش أسود كثيف وراقٍ مصمم خصيصاً لبدلات السهرة والأعراس.',
    },
  },
];

export interface BrandHouse {
  num: string;
  name: string;
  origin: Record<Lang, string>;
  specialty: Record<Lang, string>;
  detail: Record<Lang, string>;
}

export const BRAND_HOUSES: BrandHouse[] = [
  {
    num: '01',
    name: 'Scabal',
    origin: { en: 'Brussels, Belgium · since 1938', ar: 'بروكسل، بلجيكا · منذ 1938' },
    specialty: { en: 'Cloth and tailoring', ar: 'الأقمشة والتفصيل' },
    detail: {
      en: 'Up to 5,000 luxury cloths available in store for full made-to-measure commissions, tuxedos, and jackets.',
      ar: 'ما يصل إلى 5,000 قماش فاخر متاح في المتجر لبدلات التفصيل والتكسيدو والجاكيتات.',
    },
  },
  {
    num: '02',
    name: 'Stenströms',
    origin: { en: 'Helsingborg, Sweden · since 1899', ar: 'هلسينغبورغ، السويد · منذ 1899' },
    specialty: { en: 'Shirts', ar: 'القمصان' },
    detail: {
      en: 'Long-staple two-fold cotton shirting known for collars that stay poised from morning through evening.',
      ar: 'قمصان قطن مصري مزدوج الغزل بياقات تحافظ على استقامتها وأناقتها طوال اليوم.',
    },
  },
  {
    num: '03',
    name: 'Hiltl',
    origin: { en: 'Bavaria, Germany · since 1955', ar: 'بافاريا، ألمانيا · منذ 1955' },
    specialty: { en: 'Trousers', ar: 'البناطيل' },
    detail: {
      en: 'Specialist trouser makers offering regular, slim, and comfort cuts fitted with precision in store.',
      ar: 'متخصصو البناطيل الأوروبية بقصّات ريجولار وسليم وكومفورت تُضبط بدقة داخل المتجر.',
    },
  },
  {
    num: '04',
    name: 'Strellson',
    origin: { en: 'Kreuzlingen, Switzerland · since 1984', ar: 'كرويتسلينغن، سويسرا · منذ 1984' },
    specialty: { en: 'Tailoring', ar: 'البدلات الجاهزة' },
    detail: {
      en: 'Sharp ready-to-wear suits built for modern movement and clean architectural lines.',
      ar: 'بدلات جاهزة بخطوط معمارية نظيفة وقصّات عملية للحركة اليومية.',
    },
  },
  {
    num: '05',
    name: 'Fynch-Hatton',
    origin: { en: 'Mönchengladbach, Germany · since 1998', ar: 'مونشنغلادباخ، ألمانيا · منذ 1998' },
    specialty: { en: 'Knitwear and casual', ar: 'التريكو والإطلالات اليومية' },
    detail: {
      en: 'Fine merino knitwear, polos, and relaxed weekend layers crafted with natural fibers.',
      ar: 'قطع تريكو ناعمة وبولو وملابس يومية راقية من ألياف طبيعية.',
    },
  },
  {
    num: '06',
    name: 'Milestone',
    origin: { en: 'Bavaria, Germany · since 1994', ar: 'بافاريا، ألمانيا · منذ 1994' },
    specialty: { en: 'Jackets and outerwear', ar: 'الجاكيتات والمعاطف' },
    detail: {
      en: 'Structured leather and weather-ready jackets designed to sit effortlessly over tailoring.',
      ar: 'جاكيتات جلدية وخارجية مصممة للارتداء بأناقة فوق البدلة أو التريكو.',
    },
  },
  {
    num: '07',
    name: 'Brühl',
    origin: { en: 'Germany · since 1923', ar: 'ألمانيا · منذ 1923' },
    specialty: { en: 'Trousers', ar: 'البناطيل' },
    detail: {
      en: 'A century of dedicated trouser engineering delivering refined waistbands and durable drape.',
      ar: 'قرن من الخبرة في هندسة البناطيل بتفاصيل خصر مريحة وثبات ممتاز للقماش.',
    },
  },
  {
    num: '08',
    name: 'Alessandro Gherardi',
    origin: { en: 'Tuscany, Italy', ar: 'توسكانا، إيطاليا' },
    specialty: { en: 'Shirts', ar: 'القمصان' },
    detail: {
      en: 'Tuscan shirtmaking celebrating hand-finished seams and lightweight Italian poplins.',
      ar: 'صناعة قمصان توسكانية بخياطة متقنة وأقمشة إيطالية خفيفة وفاخرة.',
    },
  },
  {
    num: '09',
    name: 'Emanuel Berg',
    origin: { en: 'Europe', ar: 'أوروبا' },
    specialty: { en: 'Shirts', ar: 'القمصان' },
    detail: {
      en: 'Distinctive dress shirts crafted from select European mills with elevated collar architecture.',
      ar: 'قمصان رسمية مميزة من أرقى معامل الأقمشة الأوروبية.',
    },
  },
  {
    num: '10',
    name: 'Fratelli Rossetti',
    origin: { en: 'Parabiago, Italy', ar: 'بارابياغو، إيطاليا' },
    specialty: { en: 'Leather shoes', ar: 'الأحذية الجلدية' },
    detail: {
      en: 'Iconic Italian calfskin oxfords, derbies, and loafers hand-burnished for formal and groom looks.',
      ar: 'أحذية أوكسفورد ولوفر إيطالية مصنوعة يدوياً من أفخر الجلود الطبيعية.',
    },
  },
  {
    num: '11',
    name: 'JOOP!',
    origin: { en: 'Hamburg, Germany', ar: 'هامبورغ، ألمانيا' },
    specialty: { en: 'Underwear in store', ar: 'الملابس الداخلية في المتجر' },
    detail: {
      en: 'Essential cotton basics and refined everyday accessories curated inside the boutique.',
      ar: 'أساسيات قطنية فاخرة وإكسسوارات يومية مختارة داخل البوتيك.',
    },
  },
  {
    num: '12',
    name: 'PGM',
    origin: { en: 'In store', ar: 'في المتجر' },
    specialty: { en: 'Golf bags and equipment in store', ar: 'حقائب ومعدات الغولف' },
    detail: {
      en: 'Dedicated golf bags, accessories, and equipment for clients who carry the same standard onto the course.',
      ar: 'حقائب ومعدات غولف مختارة لعملاء البوتيك.',
    },
  },
];

export interface WardrobeCategory {
  num: string;
  title: Record<Lang, string>;
  houses: string;
  image?: string;
  swatchClass?: SwatchClass;
}

export const WARDROBE_CATEGORIES: WardrobeCategory[] = [
  {
    num: '01 / 08',
    title: { en: 'Tailoring and suits', ar: 'البدلات والتفصيل' },
    houses: 'Scabal · Strellson',
    image: IMAGES.chalkStripe,
  },
  {
    num: '02 / 08',
    title: { en: 'Shirts', ar: 'القمصان' },
    houses: 'Stenströms · Emanuel Berg · Alessandro Gherardi',
    image: IMAGES.whiteShirt,
  },
  {
    num: '03 / 08',
    title: { en: 'Trousers', ar: 'البناطيل' },
    houses: 'Hiltl · Brühl',
    swatchClass: 'swatch-flannel',
  },
  {
    num: '04 / 08',
    title: { en: 'Knitwear', ar: 'التريكو' },
    houses: 'Fynch-Hatton',
    swatchClass: 'swatch-herringbone',
  },
  {
    num: '05 / 08',
    title: { en: 'Outerwear', ar: 'المعاطف والجاكيتات' },
    houses: 'Milestone',
    swatchClass: 'swatch-evening',
  },
  {
    num: '06 / 08',
    title: { en: 'Footwear', ar: 'الأحذية' },
    houses: 'Fratelli Rossetti',
    image: IMAGES.leatherShoes,
  },
  {
    num: '07 / 08',
    title: { en: 'Accessories and underwear', ar: 'الإكسسوارات والأساسيات' },
    houses: 'JOOP!',
    swatchClass: 'swatch-glen',
  },
  {
    num: '08 / 08',
    title: { en: 'Golf', ar: 'الغولف' },
    houses: 'PGM',
    swatchClass: 'swatch-windowpane',
  },
];

export interface JournalArticle {
  id: string;
  tag: Record<Lang, string>;
  readTime: string;
  title: Record<Lang, string>;
  image?: string;
  swatchClass?: SwatchClass;
  paragraphs: Record<Lang, string[]>;
}

export const JOURNAL_ARTICLES: JournalArticle[] = [
  {
    id: 'mtm-guide',
    tag: { en: 'Made to measure', ar: 'التفصيل حسب المقاس' },
    readTime: '6 min',
    title: {
      en: 'How a made-to-measure suit comes together, first measurement to delivery',
      ar: 'كيف تُصنع بدلتك حسب المقاس من أول قياس حتى التسليم',
    },
    image: IMAGES.chalkStripe,
    paragraphs: {
      en: [
        'Every made-to-measure commission at iCLASSÈ begins without a swatch book in hand. First, we ask where the suit will live: long boardroom days in Abdoun, a winter wedding reception, or frequent travel between Amman and Europe.',
        'Next come over thirty structural measurements—shoulder slope, chest pitch, posture, and wrist stance—recorded onto your personal client file so future shirts, jackets, and trousers are effortless.',
        'Choosing from Scabal cloth books narrows thousands of swatches down to three or four weights and weaves that match your climate and complexion. Lapel width, horn buttons, lining tone, and monogram follow.',
        'Two or three unhurried fittings refine every millimeter of the silhouette before the suit is hand-pressed, hung under your name, and readied for collection at Al Baraka Mall.',
      ],
      ar: [
        'تبدأ كل بدلة تفصيل في iCLASSÈ بسؤال بسيط قبل فتح كتب الأقمشة: أين ومتى سترتدي البدلة؟ لاجتماعات العمل اليومية، أم لحفل زفاف شتوي، أم للسفر المتكرر؟',
        'بعد ذلك نأخذ أكثر من ثلاثين قياساً دقيقاً لطبيعة الكتف والقامة والكمين وتُحفظ في ملفك الشخصي لتسهيل طلباتك المستقبلية.',
        'ننتقل معاً إلى كتب أقمشة Scabal لاختيار الوزن والملمس الأنسب للمناخ والألوان، ثم نحدد عرض الياقة والأزرار والبطانة الداخلية.',
        'من خلال جلستي قياس أو ثلاث نُتقن كل تفصيلة قبل الكي النهائي وتسليم البدلة معلّقة باسمك في البركة مول.',
      ],
    },
  },
  {
    id: 'winter-wedding',
    tag: { en: 'Groom', ar: 'العريس' },
    readTime: '4 min',
    title: {
      en: 'What to wear to a winter wedding in Amman',
      ar: 'ماذا ترتدي لحفل زفاف شتوي في عمّان',
    },
    image: IMAGES.groomTuxedo,
    paragraphs: {
      en: [
        'Winter evenings in Amman reward rich matte textures and disciplined contrast. For the groom, an evening barathea dinner suit in pure black or deep midnight blue absorbs camera flash gracefully while keeping a commanding line.',
        'Pair a crisp white spread-collar shirt from Stenströms with satin or grosgrain silk lapels and hand-burnished black calfskin oxfords from Fratelli Rossetti. Keep accessories quiet: white linen pocket square, black silk bow tie, and minimal cufflinks.',
        'For fathers, brothers, and groomsmen, tonal cohesion always looks more considered than identical uniforms. Book the wedding party approximately six weeks before the ceremony so every alteration settles comfortably.',
      ],
      ar: [
        'تليق أمسيات الشتاء في عمّان بالأقمشة الكثيفة الهادئة والتباين المتوازن. للعريس، يبقى التكسيدو الأسود أو الكحلي الداكن من قماش الباراثيا الخيار الأرقى في الصور والحفل.',
        'ننسّقه مع قميص أبيض من Stenströms وحذاء جلد إيطالي مصقول يدوياً من Fratelli Rossetti، مع لمسات بسيطة من الحرير الأسود ومنديل جيب أبيض.',
        'للعائلة ورفاق العريس، نفضّل التناغم في الدرجات اللونية بدلاً من التطابق التام. يُنصح بالحجز قبل ستة أسابيع من الموعد.',
      ],
    },
  },
  {
    id: 'choosing-cloth',
    tag: { en: 'Cloth', ar: 'الأقمشة' },
    readTime: '5 min',
    title: {
      en: 'Flannel, chalk stripe or check? Choosing your cloth',
      ar: 'فلانيل، مقلّم بالطباشير أم كاروهات؟ كيف تختار قماشك',
    },
    swatchClass: 'swatch-glen',
    paragraphs: {
      en: [
        'A navy chalk stripe commands a room without raising its voice. Its vertical rhythm elongates the torso, making it an essential first or second made-to-measure suit for executives and formal occasions.',
        'Glen check sits comfortably between formality and character. Because the pattern weaves charcoal, slate, and cream together at fine scale, it reads almost solid from across a room while revealing craft up close.',
        'Grey flannel is the quiet triumph of winter tailoring. Softly brushed and matte, its trousers also work effortlessly as separates under a navy blazer or fine knitwear.',
      ],
      ar: [
        'الكحلي المقلّم بالطباشير يمنحك حضوراً واثقاً وهادئاً بفضل خطوطه العمودية المتناسقة، وهو من أهم الخيارات الأساسية في خزانة الرجل الأنيق.',
        'أما كاروهات غلين تشيك فيجمع بين الرسمية والشخصية المميزة؛ يبدو متماسكاً عن بُعد ويكشف دقة النسيج عن قرب.',
        'ويبقى الفلانيل الرمادي خيار الشتاء الأول بفضل ملمسه الدافئ وإمكانية تنسيق بنطاله منفرداً مع جاكيت كحلي أو تريكو ناعم.',
      ],
    },
  },
];

export interface StaffOrder {
  id: string;
  item: string;
  meta: string;
  fulfillment: string;
  paid: string;
  status: 'To pack' | 'Ready for pickup' | 'Fitting booked' | 'Dispatched';
}

export interface StaffAppointment {
  id: string;
  time: string;
  client: string;
  service: string;
  status: 'Done' | 'Arrived' | 'Confirmed';
  sizes: string;
  note: string;
}

export const INITIAL_ORDERS: StaffOrder[] = [
  {
    id: '#1042',
    item: 'Two-piece suit, midnight navy',
    meta: 'Strellson · Size 52',
    fulfillment: 'Delivery to Abdoun',
    paid: 'Paid by card · 523 JOD',
    status: 'To pack',
  },
  {
    id: '#1041',
    item: 'White formal shirt × 2',
    meta: 'Stenströms · Size 41',
    fulfillment: 'Pickup at the boutique',
    paid: 'Paid by card · 290 JOD',
    status: 'Ready for pickup',
  },
  {
    id: '#1040',
    item: 'Made-to-measure suit, navy chalk stripe',
    meta: 'Scabal · Made to measure',
    fulfillment: 'First fitting: Saturday 16:00',
    paid: 'Deposit paid by card',
    status: 'Fitting booked',
  },
];

export const INITIAL_APPOINTMENTS: StaffAppointment[] = [
  {
    id: 'a1',
    time: '11:00',
    client: 'Omar K.',
    service: 'Suit fitting',
    status: 'Done',
    sizes: 'Jacket 50 · Collar 41 · Trousers 50 Slim · Shoe 43',
    note: 'Second fitting, Scabal suit.',
  },
  {
    id: 'a2',
    time: '12:30',
    client: 'Faris A.',
    service: 'Private styling',
    status: 'Arrived',
    sizes: 'Jacket 48 · Collar 39 · Trousers 48 Slim · Shoe 42',
    note: 'Total Look for a wedding, 45 minutes.',
  },
  {
    id: 'a3',
    time: '14:00',
    client: 'Laith S.',
    service: 'Private styling',
    status: 'Confirmed',
    sizes: 'Jacket 54 · Collar 43 · Trousers 52 Comfort · Shoe 44',
    note: 'Golf wear and a winter jacket.',
  },
  {
    id: 'a4',
    time: '16:00',
    client: 'Yazan M.',
    service: 'Alterations pickup',
    status: 'Confirmed',
    sizes: 'Jacket 52 · Collar 42 · Trousers 52 Regular · Shoe 44',
    note: 'Two Brühl trousers, hemmed.',
  },
  {
    id: 'a5',
    time: '18:30',
    client: 'Zaid H.',
    service: 'Suit fitting',
    status: 'Confirmed',
    sizes: 'Jacket 52 · Collar 41 · Trousers 50 Slim · Shoe 43',
    note: 'First fitting, Strellson suit.',
  },
];

export const INITIAL_STOCK = [
  { label: 'Strellson navy 52', qty: 1 },
  { label: 'Stenströms white 41', qty: 4 },
  { label: 'Milestone black 50', qty: 2 },
];

export const AMMAN_AREAS = [
  'Sweifieh',
  'Abdoun',
  'Dabouq',
  'Khalda',
  'Jabal Amman',
  'Shmeisani',
  'Deir Ghbar',
  'Elsewhere in Amman',
];

export const BOOKING_SERVICES = [
  {
    id: 'mtm',
    duration: '60 min',
    name: { en: 'Made-to-measure', ar: 'تفصيل حسب المقاس' },
    desc: {
      en: 'Consultation, measurements and Scabal cloth.',
      ar: 'استشارة، أخذ مقاسات واختيار قماش Scabal.',
    },
  },
  {
    id: 'styling',
    duration: '45 min',
    name: { en: 'Private styling', ar: 'تنسيق إطلالة خاصة' },
    desc: {
      en: 'The whole collection, built into a Total Look.',
      ar: 'اختيار متكامل من المجموعة لإطلالة واحدة.',
    },
  },
  {
    id: 'alterations',
    duration: '15 min',
    name: { en: 'Alterations', ar: 'التعديلات والاستلام' },
    desc: {
      en: 'Fitting or pickup of altered pieces.',
      ar: 'قياس أو استلام القطع المعدّلة.',
    },
  },
  {
    id: 'groom',
    duration: '60 min',
    name: { en: 'Groom consultation', ar: 'استشارة العريس' },
    desc: {
      en: 'Groom and groomsmen, suit to shoes.',
      ar: 'العريس ورفاقه، من البدلة إلى الحذاء.',
    },
  },
];

export const BOOKING_TIMES = ['11:00', '12:30', '14:00', '16:00', '18:00', '19:30'];

export const GROOM_PACKAGES = [
  {
    roman: 'I',
    title: { en: 'The groom', ar: 'العريس' },
    items: {
      en: [
        'Made-to-measure suit or tuxedo',
        'Shirt, tie or bow tie',
        'Fratelli Rossetti shoes',
        'Two fittings',
      ],
      ar: [
        'بدلة تفصيل أو تكسيدو حسب المقاس',
        'قميص وربطة عنق أو بابيون',
        'حذاء Fratelli Rossetti',
        'جلستا قياس',
      ],
    },
  },
  {
    roman: 'II',
    title: { en: 'Groom and family', ar: 'العريس والعائلة' },
    items: {
      en: [
        'Everything in the groom package',
        'Matched looks for father and brothers',
        'Up to four people',
        'A private styling session',
      ],
      ar: [
        'كل ما في باقة العريس',
        'إطلالات متناسقة للأب والإخوة',
        'حتى أربعة أشخاص',
        'جلسة تنسيق خاصة',
      ],
    },
  },
  {
    roman: 'III',
    title: { en: 'The wedding party', ar: 'موكب العرس' },
    items: {
      en: [
        'Everything in the family package',
        'Groomsmen, five or more',
        'One fitting day for everyone at the boutique',
        'Delivered pressed, hung by name',
      ],
      ar: [
        'كل ما في باقة العائلة',
        'رفاق العريس، خمسة فأكثر',
        'يوم قياس واحد للجميع في البوتيك',
        'تسليم مكوي ومعلّق بالاسم',
      ],
    },
  },
];
