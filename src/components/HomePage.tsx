import { useState } from 'react';
import { ArrowRight, Check, Instagram, Loader2, MapPin, MessageCircle, Plus, Star } from 'lucide-react';
import {
  BOOKING_SERVICES,
  BOOKING_TIMES,
  BRAND_HOUSES,
  CLOTH_SWATCHES,
  GROOM_PACKAGES,
  IMAGES,
  JOURNAL_ARTICLES,
  JournalArticle,
  Lang,
  Product,
  PRODUCTS,
  ViewMode,
  WARDROBE_CATEGORIES,
} from '../data/catalog';
import { ClothVisual } from './ClothVisual';
import { ScabalSection } from './ScabalSection';

interface HomePageProps {
  lang: Lang;
  onNavigateView: (view: ViewMode, hash?: string) => void;
  onSelectProduct: (product: Product) => void;
  onOpenWhatsApp: (subject: string, defaultSize?: string) => void;
  onOpenArticle: (article: JournalArticle) => void;
  onCreateBooking: (booking: {
    service: string;
    day: string;
    time: string;
    name: string;
    phone: string;
  }) => void;
}

const getUpcomingDays = (lang: Lang) => {
  const days: Array<{ iso: string; label: string; sub: string }> = [];
  const base = new Date();
  for (let i = 1; i <= 7; i++) {
    const d = new Date(base);
    d.setDate(base.getDate() + i);
    const weekday = d.toLocaleDateString(lang === 'ar' ? 'ar-JO' : 'en-GB', { weekday: 'short' });
    const dayMonth = d.toLocaleDateString(lang === 'ar' ? 'ar-JO' : 'en-GB', {
      day: 'numeric',
      month: 'short',
    });
    days.push({ iso: d.toISOString().slice(0, 10), label: weekday, sub: dayMonth });
  }
  return days;
};

export function HomePage({
  lang,
  onNavigateView,
  onSelectProduct,
  onOpenWhatsApp,
  onOpenArticle,
  onCreateBooking,
}: HomePageProps) {
  const [activeSwatchId, setActiveSwatchId] = useState(CLOTH_SWATCHES[0].id);
  const [openBrand, setOpenBrand] = useState<string | null>('01');
  const [fitTab, setFitTab] = useState<'suits' | 'shirts' | 'trousers'>('suits');

  // Booking form state
  const upcomingDays = getUpcomingDays(lang);
  const [serviceId, setServiceId] = useState(BOOKING_SERVICES[0].id);
  const [selectedDay, setSelectedDay] = useState(upcomingDays[0].iso);
  const [selectedTime, setSelectedTime] = useState(BOOKING_TIMES[3]);
  const [guestName, setGuestName] = useState('');
  const [guestPhone, setGuestPhone] = useState('');
  const [bookingError, setBookingError] = useState('');
  const [bookingSubmitting, setBookingSubmitting] = useState(false);
  const [bookingConfirmed, setBookingConfirmed] = useState<null | {
    service: string;
    day: string;
    time: string;
    name: string;
    phone: string;
  }>(null);

  const activeSwatch = CLOTH_SWATCHES.find((s) => s.id === activeSwatchId) ?? CLOTH_SWATCHES[0];
  const featuredProducts = PRODUCTS.filter((p) => p.featured);
  const isAr = lang === 'ar';

  const selectServiceAndScroll = (id: string) => {
    setServiceId(id);
    setBookingConfirmed(null);
    document.getElementById('book')?.scrollIntoView({ behavior: 'smooth' });
  };

  const FORMSPREE_URL = 'https://formspree.io/f/xrpkadjz';

  const handleBookSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!guestName.trim() || guestPhone.trim().length < 6) {
      setBookingError(
        isAr
          ? 'يرجى إدخال الاسم ورقم الهاتف لتأكيد الموعد.'
          : 'Please enter your name and phone number to confirm.',
      );
      return;
    }

    const svc = BOOKING_SERVICES.find((s) => s.id === serviceId) ?? BOOKING_SERVICES[0];
    const dayObj = upcomingDays.find((d) => d.iso === selectedDay) ?? upcomingDays[0];
    const formattedDay = `${dayObj.label} ${dayObj.sub} (${dayObj.iso})`;

    setBookingError('');
    setBookingConfirmed(null);
    setBookingSubmitting(true);

    try {
      const response = await fetch(FORMSPREE_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          _subject: `iCLASSÈ Fitting Booking — ${svc.name.en}`,
          service: svc.name.en,
          day: formattedDay,
          time: selectedTime,
          name: guestName.trim(),
          phone: guestPhone.trim(),
        }),
      });

      const data = await response.json().catch(() => null);

      if (!response.ok || data?.ok === false) {
        const apiMessage =
          data?.errors?.map((err: { message?: string }) => err.message).filter(Boolean).join(', ') ||
          data?.error ||
          `Request failed (${response.status})`;
        throw new Error(apiMessage);
      }

      onCreateBooking({
        service: svc.name.en,
        day: `${dayObj.label} ${dayObj.sub}`,
        time: selectedTime,
        name: guestName.trim(),
        phone: guestPhone.trim(),
      });
      setBookingConfirmed({
        service: svc.name[lang],
        day: `${dayObj.label} · ${dayObj.sub}`,
        time: selectedTime,
        name: guestName.trim(),
        phone: guestPhone.trim(),
      });
      setGuestName('');
      setGuestPhone('');
    } catch (err) {
      const detail = err instanceof Error ? err.message : '';
      setBookingError(
        isAr
          ? `تعذّر إرسال الطلب حالياً${detail ? ` (${detail})` : ''}. يرجى المحاولة مرة أخرى أو التواصل عبر واتساب.`
          : `Could not send your booking${detail ? `: ${detail}` : ''}. Please try again or reach us on WhatsApp.`,
      );
    } finally {
      setBookingSubmitting(false);
    }
  };

  return (
    <main className="bg-[#0a0a0a] text-[#f3f3f1]">
      {/* 1. HERO */}
      <section className="relative flex min-h-[100svh] items-end overflow-hidden bg-[#0a0a0a]">
        <img
          src={IMAGES.heroSuit}
          alt={isAr ? 'بدلة أوروبية مفصّلة في بوتيك iCLASSÈ' : 'Tailored wool suit at iCLASSÈ atelier'}
          referrerPolicy="no-referrer"
          className="absolute inset-0 h-full w-full object-cover object-[70%_center] opacity-85"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0a0a0a]/92 via-[#0a0a0a]/55 to-transparent rtl:bg-gradient-to-l" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-[#0a0a0a]/45" />

        <div className="relative z-10 mx-auto w-full max-w-[82rem] px-5 pb-14 pt-28 md:px-10 md:pb-20">
          <p className="font-mark chrome-text mb-4 text-[clamp(3.2rem,8vw,6.8rem)] font-extrabold leading-[0.88] tracking-[0.05em]">
            iCLASSÈ
          </p>
          <p className="text-xs tracking-[0.22em] text-[#c9c9c7]">
            {isAr ? 'البركة مول · الصويفية · عمّان' : 'Al Baraka Mall · Sweifieh · Amman'}
          </p>
          <h1 className="font-serif-display mt-3 max-w-[14ch] text-[clamp(2.5rem,5.4vw,4.5rem)] leading-[1.03] text-[#f3f3f1]">
            {isAr ? 'أزياء رجالية أوروبية، مختارة بعناية.' : 'European menswear, curated.'}
          </h1>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <button
              type="button"
              onClick={() => onNavigateView('shop')}
              className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[#f3f3f1] px-6 text-[0.94rem] font-medium text-[#0a0a0a] transition-colors hover:bg-white cursor-pointer"
            >
              <span>{isAr ? 'تسوّق أونلاين' : 'Shop online'}</span>
              <ArrowRight className="h-4 w-4 rtl:rotate-180" strokeWidth={1.5} />
            </button>
            <button
              type="button"
              onClick={() => selectServiceAndScroll('mtm')}
              className="inline-flex min-h-[48px] items-center gap-2 rounded-full border border-white/35 bg-[#0a0a0a]/40 px-6 text-[0.94rem] text-[#f3f3f1] backdrop-blur-sm transition-colors hover:border-white hover:bg-white/10 cursor-pointer"
            >
              {isAr ? 'احجز جلسة قياس' : 'Book a fitting'}
            </button>
          </div>

          <a
            href="#story"
            className="mt-10 inline-flex items-center gap-3 text-[0.82rem] text-[#8d8d8d] transition-colors hover:text-[#f3f3f1]"
          >
            <span className="animate-scroll-drip block h-8 w-px bg-gradient-to-b from-[#f3f3f1] to-transparent" />
            <span>{isAr ? 'مرّر للدخول' : 'Scroll to enter'}</span>
          </a>
        </div>
      </section>

      {/* 2. STORY */}
      <section id="story" className="border-t border-white/10 bg-[#0a0a0a] py-20 md:py-28">
        <div className="mx-auto max-w-[82rem] px-5 md:px-10">
          <p className="text-xs tracking-[0.22em] text-[#8d8d8d]">
            {isAr ? 'عمّان · منذ 2012' : 'Amman · since 2012'}
          </p>
          <h2 className="font-serif-display mt-3 max-w-3xl text-[clamp(2.2rem,5vw,4.3rem)] leading-[1.04] text-[#f3f3f1]">
            {isAr ? 'وجهة واحدة. متخصّص لكل قطعة.' : 'One destination. A specialist for every piece.'}
          </h2>
          <p className="mt-6 max-w-2xl text-[1.08rem] leading-[1.75] text-[#c9c9c7]">
            {isAr ? (
              <>
                افتُتح <span className="font-serif-display text-white">iCLASSÈ</span> في عمّان عام 2012، استناداً إلى عقود من الخبرة في الأزياء الرجالية. لكل فئة نختار الدار الأمهر فيها: القمصان من{' '}
                <span className="font-serif-display text-white">Stenströms</span>، والبناطيل من{' '}
                <span className="font-serif-display text-white">Hiltl</span>، والأقمشة من{' '}
                <span className="font-serif-display text-white">Scabal</span>، والأحذية من{' '}
                <span className="font-serif-display text-white">Fratelli Rossetti</span>.
              </>
            ) : (
              <>
                <span className="font-serif-display text-white">iCLASSÈ</span> opened in Amman in 2012, built on decades in menswear. For every category we carry the house that does it best: shirts from{' '}
                <span className="font-serif-display text-white">Stenströms</span>, trousers from{' '}
                <span className="font-serif-display text-white">Hiltl</span>, cloth from{' '}
                <span className="font-serif-display text-white">Scabal</span>, shoes from{' '}
                <span className="font-serif-display text-white">Fratelli Rossetti</span>.
              </>
            )}
          </p>

          <div className="mt-10 flex flex-wrap items-baseline gap-x-5 gap-y-2">
            <span className="font-serif-display chrome-text text-[clamp(2rem,4vw,3.4rem)] italic leading-none">
              {isAr ? 'إطلالة متكاملة' : 'Total Look'}
            </span>
            <span className="text-[0.98rem] text-[#c9c9c7]">
              {isAr ? 'قطعة قطعة، حتى تكتمل الإطلالة.' : 'Piece by piece, until the look is complete.'}
            </span>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-8 border-t border-white/12 pt-10 sm:grid-cols-3">
            <div>
              <p className="font-serif-display chrome-text tabular-nums text-[clamp(2.4rem,4vw,3.6rem)] leading-none">
                2012
              </p>
              <p className="mt-2 text-sm text-[#8d8d8d]">
                {isAr ? 'افتُتح في عمّان' : 'Opened in Amman'}
              </p>
            </div>
            <div>
              <p className="font-serif-display chrome-text tabular-nums text-[clamp(2.4rem,4vw,3.6rem)] leading-none">
                12
              </p>
              <p className="mt-2 text-sm text-[#8d8d8d]">
                {isAr ? 'داراً أوروبية' : 'European houses'}
              </p>
            </div>
            <div>
              <p className="font-serif-display chrome-text tabular-nums text-[clamp(2.4rem,4vw,3.6rem)] leading-none">
                2F
              </p>
              <p className="mt-2 text-sm text-[#8d8d8d]">
                {isAr ? 'البركة مول، بجانب Rolex' : 'Al Baraka Mall, by Rolex'}
              </p>
            </div>
          </div>

          <blockquote className="mt-12 max-w-xl border-t border-white/10 pt-6">
            <p className="font-serif-display text-lg italic text-[#e6e6e4]">
              {isAr
                ? '«إرثٌ إيطالي وألماني في التميّز الصناعي.»'
                : '“An Italian & German heritage of manufacturing excellence.”'}
            </p>
            <cite className="mt-1.5 block text-xs not-italic tracking-[0.12em] text-[#8d8d8d]">
              iCLASSÈ
            </cite>
          </blockquote>
        </div>
      </section>

      {/* 3. SCABAL SCROLL PEEL */}
      <ScabalSection lang={lang} />

      {/* 4. ONLINE BOUTIQUE TEASER */}
      <section id="shop" className="border-t border-white/10 bg-[#0a0a0a] py-20 md:py-28">
        <div className="mx-auto max-w-[82rem] px-5 md:px-10">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-xs tracking-[0.22em] text-[#8d8d8d]">
                {isAr ? 'المتجر الإلكتروني' : 'The online boutique'}
              </p>
              <h2 className="font-serif-display mt-3 text-[clamp(2rem,4.4vw,3.6rem)] leading-[1.06]">
                {isAr
                  ? 'اطلب من البوتيك من أي مكان في عمّان.'
                  : 'Order from the boutique, anywhere in Amman.'}
              </h2>
              <p className="mt-4 text-[0.98rem] text-[#c9c9c7]">
                {isAr
                  ? 'ادفع بالبطاقة، ثم استلم من المتجر في البركة مول أو اطلب التوصيل داخل عمّان.'
                  : 'Pay by card, then collect in store or have it delivered across Amman.'}
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigateView('shop')}
              className="inline-flex min-h-[48px] shrink-0 items-center gap-2 self-start rounded-full bg-[#f3f3f1] px-6 text-sm font-medium text-[#0a0a0a] transition-colors hover:bg-white md:self-auto cursor-pointer"
            >
              <span>{isAr ? 'دخول المتجر' : 'Enter the shop'}</span>
              <ArrowRight className="h-4 w-4 rtl:rotate-180" strokeWidth={1.5} />
            </button>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {featuredProducts.map((product) => (
              <button
                key={product.id}
                type="button"
                onClick={() => onSelectProduct(product)}
                className="group flex flex-col text-start cursor-pointer"
              >
                <ClothVisual
                  image={product.image}
                  swatchClass={product.swatchClass}
                  alt={product.name[lang]}
                  className="aspect-[4/5] w-full transition-transform duration-300 group-hover:-translate-y-0.5"
                  imgClassName="transition-transform duration-500 group-hover:scale-[1.04]"
                  label={product.image ? undefined : product.house}
                />
                <div className="mt-3.5 space-y-1">
                  <p className="text-xs text-[#8d8d8d]">
                    {product.category === 'mtm'
                      ? isAr
                        ? 'تفصيل حسب المقاس'
                        : 'Made to measure'
                      : isAr
                        ? 'جاهز للارتداء'
                        : 'Ready to wear'}
                    {' · '}
                    <span className="font-serif-display text-[#c9c9c7]">{product.house}</span>
                  </p>
                  <h3 className="text-[0.98rem] font-normal leading-snug text-[#f3f3f1] group-hover:underline group-hover:decoration-white/40 group-hover:underline-offset-4">
                    {product.name[lang]}
                  </h3>
                  <p className="tabular-nums text-[0.92rem] text-[#c9c9c7]">
                    {product.pricePrefix ? `${product.pricePrefix[lang]} ` : ''}
                    {product.price.toLocaleString()} JOD
                  </p>
                </div>
              </button>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap gap-x-6 gap-y-2 border-t border-white/10 pt-6 text-xs text-[#8d8d8d]">
            <span>{isAr ? 'التوصيل داخل عمّان' : 'Delivery across Amman'}</span>
            <span aria-hidden="true">·</span>
            <span>{isAr ? 'الاستلام من البركة مول' : 'Collect at Al Baraka Mall'}</span>
            <span aria-hidden="true">·</span>
            <span>{isAr ? 'الدفع بالبطاقة' : 'Card payment'}</span>
            <span aria-hidden="true">·</span>
            <span>{isAr ? 'العربية والإنجليزية' : 'Arabic and English'}</span>
          </div>
        </div>
      </section>

      {/* 5. MADE TO MEASURE + CLOTH BOOK */}
      <section id="mtm" className="border-t border-white/10 bg-[#0e0e0e] py-20 md:py-28">
        <div className="mx-auto max-w-[82rem] px-5 md:px-10">
          <div className="max-w-2xl">
            <p className="text-xs tracking-[0.22em] text-[#8d8d8d]">
              {isAr ? 'التفصيل حسب المقاس' : 'Made to measure'}
            </p>
            <h2 className="font-serif-display mt-3 text-[clamp(2rem,4.4vw,3.6rem)] leading-[1.06]">
              {isAr ? 'من القماش إلى البدلة، في خمس خطوات.' : 'From cloth to suit, in five steps.'}
            </h2>
          </div>

          <ol className="mt-12 divide-y divide-white/12 border-y border-white/12">
            {[
              {
                n: '01',
                t: isAr ? 'الاستشارة' : 'Consultation',
                d: isAr
                  ? 'نبدأ بالمناسبة وأسلوبك وما تريد أن تعبّر عنه البدلة.'
                  : 'We start with the occasion, your style and what the suit should say.',
              },
              {
                n: '02',
                t: isAr ? 'القياسات' : 'Measurements',
                d: isAr
                  ? 'مجموعة كاملة من القياسات الدقيقة، محفوظة في ملفك.'
                  : 'A full set of measurements, kept on your file.',
              },
              {
                n: '03',
                t: isAr ? 'القماش والتفاصيل' : 'Cloth and details',
                d: isAr
                  ? 'اختر من كتب Scabal التي تضم حتى 5,000 قماش، ثم الياقة والأزرار والبطانة.'
                  : 'Choose from Scabal books of up to 5,000 cloths, then lapel, buttons and lining.',
              },
              {
                n: '04',
                t: isAr ? 'جلستا قياس أو ثلاث' : 'Two or three fittings',
                d: isAr
                  ? 'نضبط القصّة عليك حتى تستقر تماماً.'
                  : 'We refine the cut on you until it sits right.',
              },
              {
                n: '05',
                t: isAr ? 'التسليم' : 'Delivery',
                d: isAr
                  ? 'بدلتك مكويّة ومعلّقة باسمك في البوتيك.'
                  : 'Your suit, pressed and hung with your name on it.',
              },
            ].map((step) => (
              <li
                key={step.n}
                className="grid grid-cols-1 gap-3 py-6 md:grid-cols-[5rem_18rem_1fr] md:items-baseline md:gap-8"
              >
                <span className="tabular-nums text-xs tracking-[0.14em] text-[#8d8d8d]">{step.n}</span>
                <h3 className="font-serif-display text-2xl text-[#f3f3f1]">{step.t}</h3>
                <p className="text-[0.96rem] text-[#c9c9c7]">{step.d}</p>
              </li>
            ))}
          </ol>

          {/* Interactive Cloth Book */}
          <div className="mt-16 grid grid-cols-1 gap-10 lg:grid-cols-[1fr_1.15fr] lg:items-stretch">
            <ClothVisual
              image={activeSwatch.image}
              swatchClass={activeSwatch.swatchClass}
              alt={activeSwatch.name[lang]}
              className="aspect-[4/3] w-full lg:h-full"
            />
            <div className="flex flex-col justify-between gap-8">
              <div>
                <p className="text-xs tracking-[0.22em] text-[#8d8d8d]">
                  {isAr ? 'كتاب الأقمشة' : 'The cloth book'}
                </p>
                <h3 className="font-serif-display mt-2 text-3xl text-[#f3f3f1]">
                  {isAr
                    ? 'خمسة أقمشة من بين المئات. المسها في المتجر.'
                    : 'Five cloths out of hundreds. Feel them in store.'}
                </h3>
                <div className="mt-6 flex flex-wrap gap-2">
                  {CLOTH_SWATCHES.map((swatch) => {
                    const active = swatch.id === activeSwatch.id;
                    return (
                      <button
                        key={swatch.id}
                        type="button"
                        onClick={() => setActiveSwatchId(swatch.id)}
                        className={`flex items-center gap-2.5 rounded-full border px-3.5 py-2 text-xs transition-colors cursor-pointer ${
                          active
                            ? 'border-[#f3f3f1] bg-[#f3f3f1] text-[#0a0a0a] font-medium'
                            : 'border-white/20 text-[#c9c9c7] hover:border-white/50 hover:text-white'
                        }`}
                      >
                        <span
                          className={`h-3.5 w-3.5 rounded-full border border-white/25 ${swatch.swatchClass}`}
                        />
                        <span>{swatch.name[lang]}</span>
                      </button>
                    );
                  })}
                </div>

                <div className="mt-8 border-t border-white/12 pt-6">
                  <p className="tabular-nums text-xs text-[#8d8d8d]">
                    {activeSwatch.code} · {activeSwatch.weight}
                  </p>
                  <p className="mt-2 font-serif-display text-2xl text-[#f3f3f1]">
                    {activeSwatch.name[lang]}
                  </p>
                  <p className="mt-2 max-w-md text-[0.95rem] text-[#c9c9c7]">
                    {activeSwatch.note[lang]}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() =>
                    onOpenWhatsApp(
                      isAr
                        ? `استفسار عن قماش Scabal: ${activeSwatch.name.ar} (${activeSwatch.code})`
                        : `Scabal cloth enquiry: ${activeSwatch.name.en} (${activeSwatch.code})`,
                    )
                  }
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-full border border-white/30 px-5 text-sm text-[#f3f3f1] transition-colors hover:border-white hover:bg-white/10 cursor-pointer"
                >
                  <MessageCircle className="h-4 w-4" strokeWidth={1.5} />
                  <span>{isAr ? 'اسأل عن هذا القماش' : 'Ask about this cloth'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => selectServiceAndScroll('mtm')}
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-[#f3f3f1] px-5 text-sm font-medium text-[#0a0a0a] transition-colors hover:bg-white cursor-pointer"
                >
                  {isAr ? 'احجز استشارة تفصيل' : 'Book a made-to-measure consultation'}
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. FOR THE GROOM & PACKAGES */}
      <section id="groom" className="border-t border-white/10 bg-[#0a0a0a] py-20 md:py-28">
        <div className="mx-auto max-w-[82rem] px-5 md:px-10">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-stretch">
            <div className="flex flex-col justify-center">
              <p className="text-xs tracking-[0.22em] text-[#8d8d8d]">
                {isAr ? 'للعريس' : 'For the groom'}
              </p>
              <h2 className="font-serif-display mt-3 text-[clamp(2.2rem,4.6vw,4rem)] leading-[1.05]">
                {isAr ? 'يوم واحد. الإطلالة الكاملة.' : 'One day. The complete look.'}
              </h2>
              <p className="mt-5 max-w-lg text-[1rem] leading-[1.75] text-[#c9c9c7]">
                {isAr ? (
                  <>
                    بدلة أو تكسيدو العريس، وإطلالات متناسقة لرفاقه، والقمصان وأحذية{' '}
                    <span className="font-serif-display text-white">Fratelli Rossetti</span>. كل ذلك من مكان واحد. يُنصح بالحجز قبل الزفاف بستة أسابيع.
                  </>
                ) : (
                  <>
                    The groom’s suit or tuxedo, matched looks for the groomsmen, shirts and{' '}
                    <span className="font-serif-display text-white">Fratelli Rossetti</span> shoes. All from one place. Book about six weeks before the wedding.
                  </>
                )}
              </p>
              <div className="mt-8">
                <button
                  type="button"
                  onClick={() => selectServiceAndScroll('groom')}
                  className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[#f3f3f1] px-6 text-sm font-medium text-[#0a0a0a] transition-colors hover:bg-white cursor-pointer"
                >
                  <span>{isAr ? 'احجز استشارة العريس' : 'Book a groom consultation'}</span>
                  <ArrowRight className="h-4 w-4 rtl:rotate-180" strokeWidth={1.5} />
                </button>
              </div>
            </div>

            <ClothVisual
              image={IMAGES.groomTuxedo}
              alt={isAr ? 'تكسيدو العريس الكلاسيكي' : 'Groom wearing black tailored dinner suit'}
              className="aspect-[3/4] w-full max-w-md justify-self-center lg:max-w-none"
            />
          </div>

          <div className="mt-16 border-t border-white/12 pt-14">
            <p className="text-xs tracking-[0.22em] text-[#8d8d8d]">
              {isAr ? 'باقات العريس' : 'Groom packages'}
            </p>
            <h3 className="font-serif-display mt-2 text-[clamp(1.7rem,3vw,2.5rem)] text-[#f3f3f1]">
              {isAr ? 'ثلاث باقات. تُسعَّر خلال الاستشارة.' : 'Three packages. Priced at your consultation.'}
            </h3>

            <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
              {GROOM_PACKAGES.map((pkg) => (
                <div
                  key={pkg.roman}
                  className="flex flex-col justify-between border border-white/12 bg-[#111111] p-7"
                >
                  <div>
                    <span className="font-serif-display chrome-text text-3xl">{pkg.roman}</span>
                    <h4 className="font-serif-display mt-2 text-2xl text-[#f3f3f1]">
                      {pkg.title[lang]}
                    </h4>
                    <ul className="mt-5 space-y-2.5 text-sm text-[#c9c9c7]">
                      {pkg.items[lang].map((item) => (
                        <li key={item} className="border-b border-white/6 pb-2 last:border-0">
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="mt-7 border-t border-white/10 pt-5">
                    <p className="text-xs text-[#8d8d8d]">
                      {isAr ? 'تُسعَّر خلال الاستشارة' : 'Priced at consultation'}
                    </p>
                    <button
                      type="button"
                      onClick={() => selectServiceAndScroll('groom')}
                      className="mt-3 inline-flex items-center gap-2 text-sm text-[#f3f3f1] hover:underline underline-offset-4 cursor-pointer"
                    >
                      <span>{isAr ? 'احجز استشارة' : 'Book a consultation'}</span>
                      <ArrowRight className="h-3.5 w-3.5 rtl:rotate-180" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 7. THE HOUSES (12 BRANDS ACCORDION) */}
      <section id="brands" className="border-t border-white/10 bg-[#0e0e0e] py-20 md:py-28">
        <div className="mx-auto max-w-[82rem] px-5 md:px-10">
          <p className="text-xs tracking-[0.22em] text-[#8d8d8d]">
            {isAr ? 'الدُّور الأوروبية' : 'The houses'}
          </p>
          <h2 className="font-serif-display mt-3 max-w-2xl text-[clamp(2rem,4.4vw,3.6rem)] leading-[1.06]">
            {isAr ? 'اثنتا عشرة داراً، مختارة فئةً تلو الأخرى.' : 'Twelve houses, chosen one category at a time.'}
          </h2>
          <p className="mt-3 text-sm text-[#8d8d8d]">
            {isAr ? 'اضغط على أي اسم لمعرفة تخصصه.' : 'Tap a name to see what it is known for.'}
          </p>

          <ul className="mt-12 border-t border-white/12">
            {BRAND_HOUSES.map((brand) => {
              const isOpen = openBrand === brand.num;
              return (
                <li key={brand.num} className="border-b border-white/12">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenBrand(isOpen ? null : brand.num)}
                    className="group grid w-full grid-cols-[2.5rem_minmax(0,1fr)_2rem] items-center gap-4 py-5 text-start md:grid-cols-[3.5rem_minmax(0,1fr)_2rem] cursor-pointer"
                  >
                    <span className="tabular-nums text-xs tracking-[0.12em] text-[#8d8d8d]">
                      {brand.num}
                    </span>
                    <span
                      className={`font-serif-display brand-sweep text-[clamp(1.9rem,5.2vw,4.5rem)] leading-[1.04] tracking-[-0.015em] ${
                        isOpen ? 'brand-sweep-active' : ''
                      }`}
                    >
                      {brand.name}
                    </span>
                    <Plus
                      className={`h-5 w-5 justify-self-end text-[#c9c9c7] transition-transform duration-300 ${
                        isOpen ? 'rotate-45 text-white' : ''
                      }`}
                      strokeWidth={1.3}
                    />
                  </button>
                  {isOpen ? (
                    <div className="grid gap-1.5 pb-6 ps-14 text-[0.96rem] text-[#c9c9c7] md:ps-[4.5rem]">
                      <p className="text-xs text-[#8d8d8d]">
                        {brand.specialty[lang]} · {brand.origin[lang]}
                      </p>
                      <p className="max-w-2xl leading-relaxed">{brand.detail[lang]}</p>
                    </div>
                  ) : null}
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* 8. THE COLLECTION (8 CATEGORIES) */}
      <section id="wardrobe" className="border-t border-white/10 bg-[#0a0a0a] py-20 md:py-28">
        <div className="mx-auto max-w-[82rem] px-5 md:px-10">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-xs tracking-[0.22em] text-[#8d8d8d]">
                {isAr ? 'المجموعة' : 'The collection'}
              </p>
              <h2 className="font-serif-display mt-3 text-[clamp(2rem,4.4vw,3.6rem)] leading-[1.06]">
                {isAr ? 'ثماني فئات. خزانة واحدة.' : 'Eight categories. One wardrobe.'}
              </h2>
              <p className="mt-3 text-[0.96rem] text-[#c9c9c7]">
                {isAr
                  ? 'كل قطعة تستحق مكانها. اختر أي فئة واسأل عن مقاسك عبر واتساب أو تسوّق أونلاين.'
                  : 'Every piece earns its place. Pick one and ask for your size on WhatsApp, or shop online.'}
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigateView('shop')}
              className="self-start text-sm text-[#f3f3f1] underline decoration-white/35 underline-offset-8 transition-colors hover:decoration-white md:self-auto cursor-pointer"
            >
              {isAr ? 'تصفّح المتجر' : 'Browse shop'}
            </button>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {WARDROBE_CATEGORIES.map((cat) => (
              <div key={cat.num} className="group flex flex-col">
                <ClothVisual
                  image={cat.image}
                  swatchClass={cat.swatchClass}
                  alt={cat.title[lang]}
                  className="aspect-[4/3] w-full"
                  imgClassName="transition-transform duration-500 group-hover:scale-[1.04]"
                  label={cat.image ? undefined : cat.houses}
                />
                <div className="mt-3 flex items-baseline justify-between gap-2">
                  <span className="tabular-nums text-[0.72rem] text-[#8d8d8d]">{cat.num}</span>
                  <button
                    type="button"
                    onClick={() =>
                      onOpenWhatsApp(
                        isAr
                          ? `استفسار عن فئة: ${cat.title.ar} (${cat.houses})`
                          : `Collection enquiry: ${cat.title.en} (${cat.houses})`,
                      )
                    }
                    className="text-xs text-[#c9c9c7] hover:text-white hover:underline underline-offset-4 cursor-pointer"
                  >
                    {isAr ? 'اسأل عن قطعة' : 'Ask about this piece'}
                  </button>
                </div>
                <h3 className="font-serif-display mt-1 text-xl text-[#f3f3f1]">{cat.title[lang]}</h3>
                <p className="mt-0.5 text-xs text-[#8d8d8d]">{cat.houses}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. BOOK A PRIVATE FITTING */}
      <section id="book" className="border-t border-white/10 bg-[#0e0e0e] py-20 md:py-28">
        <div className="mx-auto max-w-[82rem] px-5 md:px-10">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
            <div className="space-y-8">
              <div>
                <p className="text-xs tracking-[0.22em] text-[#8d8d8d]">
                  {isAr ? 'بموعد مسبق' : 'By appointment'}
                </p>
                <h2 className="font-serif-display mt-3 text-[clamp(2rem,4.4vw,3.6rem)] leading-[1.06]">
                  {isAr ? 'احجز جلسة قياس خاصة.' : 'Book a private fitting.'}
                </h2>
                <p className="mt-3 max-w-md text-[0.98rem] text-[#c9c9c7]">
                  {isAr
                    ? 'اختر الخدمة واليوم والوقت. نؤكد لك الموعد عبر واتساب.'
                    : 'Choose a service, a day and a time. We confirm on WhatsApp.'}
                </p>
              </div>

              <div className="border border-white/15 bg-gradient-to-br from-[#191919] to-[#0f0f0f] p-7">
                <p className="font-mark chrome-text text-2xl font-extrabold">iCLASSÈ</p>
                <p className="mt-4 font-serif-display text-xl text-[#f3f3f1]">
                  {isAr ? 'بطاقة هدية' : 'Gift card'}
                </p>
                <p className="mt-1.5 text-sm text-[#c9c9c7]">
                  {isAr
                    ? 'بطاقة هدية بأي قيمة تختارها، قابلة للاستخدام داخل البوتيك.'
                    : 'A gift card in any amount, to spend in store.'}
                </p>
              </div>
            </div>

            {bookingConfirmed ? (
              <div
                className="flex flex-col items-start gap-6 border border-white/20 bg-[#121212] p-8 md:p-11"
                role="status"
                aria-live="polite"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-full border border-white/30 bg-[#f3f3f1] text-[#0a0a0a]">
                  <Check className="h-7 w-7" strokeWidth={2} />
                </div>

                <div>
                  <h3 className="font-serif-display text-[clamp(2rem,3.6vw,2.75rem)] leading-none text-[#f3f3f1]">
                    {isAr ? 'تم الإرسال' : 'Submitted'}
                  </h3>
                  <p className="mt-3 max-w-md text-[0.96rem] leading-relaxed text-[#c9c9c7]">
                    {isAr
                      ? 'تم استلام طلب حجزك بنجاح. سيتواصل معك فريق البوتيك عبر واتساب لتأكيد الموعد.'
                      : 'Your appointment request has been sent. Our team will confirm with you on WhatsApp shortly.'}
                  </p>
                </div>

                <dl className="grid w-full grid-cols-1 gap-4 border-y border-white/12 py-5 text-sm sm:grid-cols-2 tabular-nums">
                  <div>
                    <dt className="text-xs text-[#8d8d8d]">{isAr ? 'الخدمة' : 'Service'}</dt>
                    <dd className="mt-1 text-[#f3f3f1]">{bookingConfirmed.service}</dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#8d8d8d]">{isAr ? 'اليوم والوقت' : 'Day & time'}</dt>
                    <dd className="mt-1 text-[#f3f3f1]">
                      {bookingConfirmed.day} · {bookingConfirmed.time}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#8d8d8d]">{isAr ? 'الاسم' : 'Name'}</dt>
                    <dd className="mt-1 text-[#f3f3f1]">{bookingConfirmed.name}</dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#8d8d8d]">{isAr ? 'الهاتف' : 'Phone'}</dt>
                    <dd className="mt-1 text-[#f3f3f1]" dir="ltr">
                      {bookingConfirmed.phone}
                    </dd>
                  </div>
                </dl>

                <button
                  type="button"
                  onClick={() => setBookingConfirmed(null)}
                  className="inline-flex min-h-[46px] items-center justify-center rounded-full border border-white/30 px-6 text-sm text-[#f3f3f1] transition-colors hover:border-white hover:bg-white/10 cursor-pointer"
                >
                  {isAr ? 'حجز موعد آخر' : 'Book another appointment'}
                </button>
              </div>
            ) : (
              <form
                action={FORMSPREE_URL}
                method="POST"
                onSubmit={handleBookSubmit}
                className="space-y-8 border border-white/12 bg-[#121212] p-6 md:p-9"
              >
                <input
                  type="hidden"
                  name="_subject"
                  value={`iCLASSÈ Fitting Booking — ${(BOOKING_SERVICES.find((s) => s.id === serviceId) ?? BOOKING_SERVICES[0]).name.en}`}
                />
                <input
                  type="hidden"
                  name="service"
                  value={(BOOKING_SERVICES.find((s) => s.id === serviceId) ?? BOOKING_SERVICES[0]).name.en}
                />
                <input
                  type="hidden"
                  name="day"
                  value={(() => {
                    const dayObj = upcomingDays.find((d) => d.iso === selectedDay) ?? upcomingDays[0];
                    return `${dayObj.label} ${dayObj.sub} (${dayObj.iso})`;
                  })()}
                />
                <input type="hidden" name="time" value={selectedTime} />
                {/* Step 1: Service */}
                <div>
                  <p className="mb-3 text-xs tracking-[0.16em] text-[#8d8d8d]">
                    {isAr ? '1 · الخدمة' : '1 · Service'}
                  </p>
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {BOOKING_SERVICES.map((svc) => {
                      const active = serviceId === svc.id;
                      return (
                        <button
                          key={svc.id}
                          type="button"
                          onClick={() => setServiceId(svc.id)}
                          className={`border p-4 text-start transition-colors cursor-pointer ${
                            active
                              ? 'border-[#f3f3f1] bg-[#f3f3f1] text-[#0a0a0a]'
                              : 'border-white/15 bg-[#0a0a0a] text-[#f3f3f1] hover:border-white/40'
                          }`}
                        >
                          <div className="flex items-baseline justify-between gap-2">
                            <span className="font-medium text-sm">{svc.name[lang]}</span>
                            <span
                              className={`tabular-nums text-[0.72rem] ${
                                active ? 'text-[#0a0a0a]/70' : 'text-[#8d8d8d]'
                              }`}
                            >
                              {svc.duration}
                            </span>
                          </div>
                          <p
                            className={`mt-1 text-xs leading-relaxed ${
                              active ? 'text-[#0a0a0a]/80' : 'text-[#8d8d8d]'
                            }`}
                          >
                            {svc.desc[lang]}
                          </p>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Step 2: Day */}
                <div>
                  <p className="mb-3 text-xs tracking-[0.16em] text-[#8d8d8d]">
                    {isAr ? '2 · اليوم' : '2 · Day'}
                  </p>
                  <div className="grid grid-cols-4 gap-2 sm:grid-cols-7">
                    {upcomingDays.map((d) => {
                      const active = selectedDay === d.iso;
                      return (
                        <button
                          key={d.iso}
                          type="button"
                          onClick={() => setSelectedDay(d.iso)}
                          className={`border py-2.5 text-center transition-colors cursor-pointer ${
                            active
                              ? 'border-[#f3f3f1] bg-[#f3f3f1] text-[#0a0a0a]'
                              : 'border-white/15 bg-[#0a0a0a] text-[#c9c9c7] hover:border-white/40'
                          }`}
                        >
                          <span className="block text-[0.72rem]">{d.label}</span>
                          <span className="tabular-nums mt-0.5 block text-xs font-medium">{d.sub}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Step 3: Time */}
                <div>
                  <p className="mb-3 text-xs tracking-[0.16em] text-[#8d8d8d]">
                    {isAr ? '3 · الوقت' : '3 · Time'}
                  </p>
                  <div className="grid grid-cols-3 gap-2 sm:grid-cols-6">
                    {BOOKING_TIMES.map((t) => {
                      const active = selectedTime === t;
                      return (
                        <button
                          key={t}
                          type="button"
                          onClick={() => setSelectedTime(t)}
                          className={`tabular-nums border py-2.5 text-xs transition-colors cursor-pointer ${
                            active
                              ? 'border-[#f3f3f1] bg-[#f3f3f1] font-medium text-[#0a0a0a]'
                              : 'border-white/15 bg-[#0a0a0a] text-[#c9c9c7] hover:border-white/40'
                          }`}
                        >
                          {t}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Step 4: Details */}
                <div>
                  <p className="mb-3 text-xs tracking-[0.16em] text-[#8d8d8d]">
                    {isAr ? '4 · بياناتك' : '4 · Your details'}
                  </p>
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <input
                      type="text"
                      name="name"
                      required
                      value={guestName}
                      onChange={(e) => setGuestName(e.target.value)}
                      placeholder={isAr ? 'الاسم الكامل' : 'Name'}
                      className="h-12 border border-white/20 bg-[#0a0a0a] px-4 text-sm text-[#f3f3f1] placeholder:text-[#6f6f6f] focus:border-white focus:outline-none"
                    />
                    <input
                      type="tel"
                      name="phone"
                      required
                      dir="ltr"
                      value={guestPhone}
                      onChange={(e) => setGuestPhone(e.target.value)}
                      placeholder="+962 79 ..."
                      className="h-12 border border-white/20 bg-[#0a0a0a] px-4 text-sm text-[#f3f3f1] placeholder:text-[#6f6f6f] focus:border-white focus:outline-none"
                    />
                  </div>
                </div>

                {bookingError ? (
                  <p className="text-sm text-amber-300" role="alert">
                    {bookingError}
                  </p>
                ) : null}

                <button
                  type="submit"
                  disabled={bookingSubmitting}
                  className="inline-flex min-h-[50px] w-full items-center justify-center gap-2 rounded-full bg-[#f3f3f1] px-6 text-sm font-medium text-[#0a0a0a] transition-colors hover:bg-white disabled:cursor-not-allowed disabled:opacity-70 cursor-pointer"
                >
                  {bookingSubmitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      <span>{isAr ? 'جارٍ الإرسال...' : 'Submitting...'}</span>
                    </>
                  ) : (
                    <>
                      <span>{isAr ? 'تأكيد الموعد' : 'Confirm appointment'}</span>
                      <ArrowRight className="h-4 w-4 rtl:rotate-180" strokeWidth={1.5} />
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* 10. SIZE AND FIT GUIDE */}
      <section id="fit" className="border-t border-white/10 bg-[#0a0a0a] py-20 md:py-28">
        <div className="mx-auto max-w-[82rem] px-5 md:px-10">
          <p className="text-xs tracking-[0.22em] text-[#8d8d8d]">
            {isAr ? 'المقاس والقياس' : 'Size and fit'}
          </p>
          <h2 className="font-serif-display mt-3 text-[clamp(2rem,4.4vw,3.4rem)] leading-[1.06]">
            {isAr ? 'مقاسك، بالأرقام الأوروبية.' : 'Your size, in European numbers.'}
          </h2>

          <div className="mt-8 flex items-center gap-1 self-start border-b border-white/12">
            {(
              [
                ['suits', isAr ? 'البدلات' : 'Suits'],
                ['shirts', isAr ? 'القمصان' : 'Shirts'],
                ['trousers', isAr ? 'البناطيل' : 'Trousers'],
              ] as const
            ).map(([key, label]) => (
              <button
                key={key}
                type="button"
                onClick={() => setFitTab(key)}
                className={`border-b-2 px-5 py-3 text-sm transition-colors cursor-pointer ${
                  fitTab === key
                    ? 'border-[#f3f3f1] text-[#f3f3f1]'
                    : 'border-transparent text-[#8d8d8d] hover:text-[#c9c9c7]'
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          <div className="mt-8 overflow-x-auto">
            {fitTab === 'suits' ? (
              <>
                <table className="w-full min-w-[560px] border-collapse text-start tabular-nums">
                  <thead>
                    <tr className="border-b border-white/12 text-sm text-[#f3f3f1]">
                      <th className="py-4 pe-4 text-start font-medium text-[#8d8d8d]">EU</th>
                      {['46', '48', '50', '52', '54', '56', '58'].map((v) => (
                        <td key={v} className="py-4 px-3 text-center">
                          {v}
                        </td>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b border-white/10 text-sm text-[#c9c9c7]">
                      <th className="py-4 pe-4 text-start font-normal text-[#8d8d8d]">UK / US</th>
                      {['36', '38', '40', '42', '44', '46', '48'].map((v) => (
                        <td key={v} className="py-4 px-3 text-center">
                          {v}
                        </td>
                      ))}
                    </tr>
                  </tbody>
                </table>
                <p className="mt-5 max-w-2xl text-sm text-[#8d8d8d]">
                  {isAr
                    ? 'الـ Drop هو الفرق بالإنش بين صدر الجاكيت وخصر البنطال. المقاس المعتاد هو Drop 6.'
                    : 'Drop is the gap in inches between jacket chest and trouser waist. Drop 6 is the usual cut: a 50 jacket with 50 trousers.'}
                </p>
              </>
            ) : null}

            {fitTab === 'shirts' ? (
              <>
                <table className="w-full min-w-[560px] border-collapse text-start tabular-nums">
                  <thead>
                    <tr className="border-b border-white/12 text-sm text-[#f3f3f1]">
                      <th className="py-4 pe-4 text-start font-medium text-[#8d8d8d]">
                        {isAr ? 'الياقة سم' : 'Collar cm'}
                      </th>
                      {['38', '39', '40', '41', '42', '43', '44'].map((v) => (
                        <td key={v} className="py-4 px-3 text-center">
                          {v}
                        </td>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b border-white/10 text-sm text-[#c9c9c7]">
                      <th className="py-4 pe-4 text-start font-normal text-[#8d8d8d]">
                        {isAr ? 'إنش' : 'Inches'}
                      </th>
                      {['15', '15½', '15¾', '16', '16½', '17', '17½'].map((v) => (
                        <td key={v} className="py-4 px-3 text-center">
                          {v}
                        </td>
                      ))}
                    </tr>
                  </tbody>
                </table>
                <p className="mt-5 max-w-2xl text-sm text-[#8d8d8d]">
                  {isAr
                    ? 'قِس محيط الرقبة عند موضع الياقة مع ترك مسافة إصبع واحد.'
                    : 'Measure round the neck where the collar sits, with one finger of room.'}
                </p>
              </>
            ) : null}

            {fitTab === 'trousers' ? (
              <>
                <table className="w-full min-w-[520px] border-collapse text-start tabular-nums">
                  <thead>
                    <tr className="border-b border-white/12 text-sm text-[#f3f3f1]">
                      <th className="py-4 pe-4 text-start font-medium text-[#8d8d8d]">EU</th>
                      {['46', '48', '50', '52', '54', '56'].map((v) => (
                        <td key={v} className="py-4 px-3 text-center">
                          {v}
                        </td>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b border-white/10 text-sm text-[#c9c9c7]">
                      <th className="py-4 pe-4 text-start font-normal text-[#8d8d8d]">
                        {isAr ? 'الخصر إنش' : 'Waist in'}
                      </th>
                      {['30', '32', '34', '36', '38', '40'].map((v) => (
                        <td key={v} className="py-4 px-3 text-center">
                          {v}
                        </td>
                      ))}
                    </tr>
                  </tbody>
                </table>
                <p className="mt-5 max-w-2xl text-sm text-[#8d8d8d]">
                  {isAr
                    ? 'قصّات Hiltl تتنوع بين regular و slim و comfort، ونضبطها معك في المتجر.'
                    : 'Hiltl cuts vary by model: regular, slim and comfort. We fit them with you in store.'}
                </p>
              </>
            ) : null}
          </div>
        </div>
      </section>

      {/* 11. VIP CLIENT FILE */}
      <section id="vip" className="border-t border-white/10 bg-[#0e0e0e] py-20 md:py-28">
        <div className="mx-auto grid max-w-[82rem] grid-cols-1 gap-10 px-5 md:px-10 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="text-xs tracking-[0.22em] text-[#8d8d8d]">
              {isAr ? 'خزانتك في ملفنا' : 'Your wardrobe, on file'}
            </p>
            <h2 className="font-serif-display mt-3 text-[clamp(2rem,4.4vw,3.4rem)] leading-[1.06]">
              {isAr ? 'أخبرنا بمقاسك مرة واحدة.' : 'Tell us your size once.'}
            </h2>
            <p className="mt-4 max-w-md text-[0.98rem] text-[#c9c9c7]">
              {isAr
                ? 'نحتفظ بمقاساتك والدُّور التي تفضّلها. وعندما يصل مقاسك الجديد، نراسلك مباشرة.'
                : 'We keep your sizes and the houses you like. When your size arrives, we message you.'}
            </p>
            <button
              type="button"
              onClick={() => onNavigateView('staff')}
              className="mt-7 inline-flex items-center gap-2 text-sm text-[#f3f3f1] underline decoration-white/35 underline-offset-8 hover:decoration-white cursor-pointer"
            >
              <span>{isAr ? 'استعرض واجهة الفريق' : 'See the staff view'}</span>
              <ArrowRight className="h-4 w-4 rtl:rotate-180" />
            </button>
          </div>

          <div className="border border-white/15 bg-[#121212] p-7">
            <div className="flex items-center gap-4 border-b border-white/12 pb-5">
              <span className="flex h-12 w-12 items-center justify-center rounded-full border border-white/25 font-serif-display text-xl text-[#f3f3f1]">
                O
              </span>
              <div>
                <p className="font-medium text-[#f3f3f1]">Omar K.</p>
                <p className="text-xs text-[#8d8d8d]">
                  {isAr ? 'عميل منذ 2019 · مثال' : 'Client since 2019 · Example'}
                </p>
              </div>
            </div>
            <dl className="mt-5 grid grid-cols-2 gap-y-4 text-sm tabular-nums">
              <div>
                <dt className="text-xs text-[#8d8d8d]">{isAr ? 'الجاكيت' : 'Jacket'}</dt>
                <dd className="mt-0.5 text-[#f3f3f1]">EU 50</dd>
              </div>
              <div>
                <dt className="text-xs text-[#8d8d8d]">{isAr ? 'الياقة' : 'Collar'}</dt>
                <dd className="mt-0.5 text-[#f3f3f1]">41</dd>
              </div>
              <div>
                <dt className="text-xs text-[#8d8d8d]">{isAr ? 'البنطال' : 'Trousers'}</dt>
                <dd className="mt-0.5 text-[#f3f3f1]">50 · Hiltl</dd>
              </div>
              <div>
                <dt className="text-xs text-[#8d8d8d]">{isAr ? 'الحذاء' : 'Shoes'}</dt>
                <dd className="mt-0.5 text-[#f3f3f1]">43</dd>
              </div>
            </dl>
            <p className="mt-6 flex items-center gap-2.5 border-t border-white/10 pt-4 text-xs text-[#c9c9c7]">
              <MessageCircle className="h-4 w-4 shrink-0 text-[#f3f3f1]" strokeWidth={1.5} />
              <span>
                {isAr
                  ? 'وصل بنطال Hiltl جديد بمقاس 50. نُبلّغ عمر؟'
                  : 'New Hiltl trousers in 50 arrived. Tell Omar?'}
              </span>
            </p>
          </div>
        </div>
      </section>

      {/* 12. THE JOURNAL & INSTAGRAM HIGHLIGHTS */}
      <section id="journal" className="border-t border-white/10 bg-[#0a0a0a] py-20 md:py-28">
        <div className="mx-auto max-w-[82rem] px-5 md:px-10">
          <p className="text-xs tracking-[0.22em] text-[#8d8d8d]">
            {isAr ? 'المجلة' : 'The journal'}
          </p>
          <h2 className="font-serif-display mt-3 text-[clamp(2rem,4.4vw,3.4rem)] leading-[1.06]">
            {isAr ? 'مقالات من البوتيك، كل شهر.' : 'Notes from the boutique, every month.'}
          </h2>

          <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
            {JOURNAL_ARTICLES.map((art) => (
              <button
                key={art.id}
                type="button"
                onClick={() => onOpenArticle(art)}
                className="group flex flex-col text-start cursor-pointer"
              >
                <ClothVisual
                  image={art.image}
                  swatchClass={art.swatchClass}
                  alt={art.title[lang]}
                  className="aspect-[4/3] w-full"
                  imgClassName="transition-transform duration-500 group-hover:scale-[1.04]"
                />
                <p className="mt-4 text-xs text-[#8d8d8d]">
                  {art.tag[lang]} · {art.readTime}
                </p>
                <h3 className="font-serif-display mt-1.5 text-xl leading-snug text-[#f3f3f1] group-hover:underline group-hover:decoration-white/40 group-hover:underline-offset-4">
                  {art.title[lang]}
                </h3>
              </button>
            ))}
          </div>

          <div className="mt-14 flex flex-col items-start justify-between gap-6 border-t border-white/12 pt-10 md:flex-row md:items-center">
            <a
              href="https://www.instagram.com/iclasse_boutique/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 text-sm text-[#f3f3f1] hover:underline underline-offset-4"
            >
              <Instagram className="h-4 w-4" strokeWidth={1.5} />
              <span dir="ltr">@iclasse_boutique</span>
            </a>

            <div className="flex flex-wrap gap-5">
              {[
                { label: 'NEW IN', image: IMAGES.whiteShirt },
                { label: 'FITTING ROOM', image: IMAGES.chalkStripe },
                { label: 'STORE INFO', image: IMAGES.storefront },
                { label: 'HILTL', swatch: 'swatch-flannel' as const },
                { label: 'CLIENT STYLE', image: IMAGES.groomTuxedo },
              ].map((hl) => (
                <a
                  key={hl.label}
                  href="https://www.instagram.com/iclasse_boutique/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex flex-col items-center gap-2"
                >
                  <div className="h-14 w-14 overflow-hidden rounded-full border border-white/25 p-0.5">
                    <ClothVisual
                      image={hl.image}
                      swatchClass={hl.swatch}
                      alt={hl.label}
                      className="h-full w-full rounded-full"
                    />
                  </div>
                  <span className="text-[0.68rem] tracking-[0.06em] text-[#8d8d8d]">
                    {hl.label}
                  </span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 13. VISIT */}
      <section id="visit" className="border-t border-white/10 bg-[#0e0e0e] py-20 md:py-28">
        <div className="mx-auto grid max-w-[82rem] grid-cols-1 gap-10 px-5 md:px-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-stretch">
          <div className="flex flex-col justify-between gap-8">
            <div>
              <p className="text-xs tracking-[0.22em] text-[#8d8d8d]">
                {isAr ? 'زورونا' : 'Visit'}
              </p>
              <h2 className="font-serif-display mt-3 text-[clamp(2rem,4.4vw,3.4rem)] leading-[1.08]">
                {isAr ? (
                  <>
                    البركة مول، الطابق الثاني.
                    <br />
                    بجانب Rolex.
                  </>
                ) : (
                  <>
                    Al Baraka Mall, 2nd floor.
                    <br />
                    Next to Rolex.
                  </>
                )}
              </h2>
              <address className="mt-3 not-italic text-[#c9c9c7]">
                {isAr ? 'الصويفية، عمّان، الأردن' : 'Sweifieh, Amman, Jordan'}
              </address>

              <dl className="mt-8 grid grid-cols-1 gap-y-5 border-t border-white/12 pt-6 text-sm sm:grid-cols-2">
                <div>
                  <dt className="text-xs text-[#8d8d8d]">
                    {isAr ? 'واتساب والموبايل' : 'WhatsApp and mobile'}
                  </dt>
                  <dd className="tabular-nums mt-1 text-[#f3f3f1]" dir="ltr">
                    +962 79 777 8555
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-[#8d8d8d]">
                    {isAr ? 'هاتف البوتيك' : 'Shop landline'}
                  </dt>
                  <dd className="tabular-nums mt-1 text-[#f3f3f1]" dir="ltr">
                    +962 6 582 1958
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-[#8d8d8d]">
                    {isAr ? 'السبت إلى الخميس' : 'Saturday to Thursday'}
                  </dt>
                  <dd className="tabular-nums mt-1 text-[#f3f3f1]" dir="ltr">
                    10:00 to 22:00
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-[#8d8d8d]">{isAr ? 'الجمعة' : 'Friday'}</dt>
                  <dd className="mt-1 text-[#c9c9c7]">{isAr ? 'بالتأكيد المسبق' : 'To confirm'}</dd>
                </div>
              </dl>

              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href="https://www.google.com/maps/search/?api=1&query=iCLASS%C3%88+Boutique+Al+Baraka+Mall+Amman"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-[#f3f3f1] px-5 text-sm font-medium text-[#0a0a0a] transition-colors hover:bg-white"
                >
                  <MapPin className="h-4 w-4" strokeWidth={1.5} />
                  <span>{isAr ? 'افتح الخريطة' : 'Open in Maps'}</span>
                </a>
                <button
                  type="button"
                  onClick={() => onOpenWhatsApp(isAr ? 'استفسار عام وزيارة البوتيك' : 'Boutique visit enquiry')}
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-full border border-white/30 px-5 text-sm text-[#f3f3f1] transition-colors hover:border-white hover:bg-white/10 cursor-pointer"
                >
                  <MessageCircle className="h-4 w-4" strokeWidth={1.5} />
                  <span>{isAr ? 'واتساب' : 'WhatsApp'}</span>
                </button>
              </div>
            </div>

            <div className="flex items-center gap-2 text-xs text-[#8d8d8d]">
              <Star className="h-3.5 w-3.5 fill-[#f3f3f1] text-[#f3f3f1]" />
              <span className="tabular-nums text-[#f3f3f1]">5.0</span>
              <span>
                {isAr ? 'على جوجل من 5 تقييمات' : 'on Google from 5 reviews'}
              </span>
            </div>
          </div>

          <figure className="flex flex-col">
            <ClothVisual
              image={IMAGES.storefront}
              alt={isAr ? 'واجهة بوتيك iCLASSÈ في البركة مول' : 'iCLASSÈ storefront at Al Baraka Mall'}
              className="aspect-[4/3] w-full lg:h-full"
            />
            <figcaption className="mt-3 text-xs text-[#8d8d8d]">
              {isAr ? 'الواجهة، الطابق الثاني · البركة مول' : 'The shopfront, 2nd floor · Al Baraka Mall'}
            </figcaption>
          </figure>
        </div>
      </section>
    </main>
  );
}
