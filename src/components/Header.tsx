import { useEffect, useState } from 'react';
import { Menu, ShoppingBag, X } from 'lucide-react';
import { Lang, ViewMode } from '../data/catalog';

interface HeaderProps {
  lang: Lang;
  view: ViewMode;
  bagCount: number;
  onNavigateView: (view: ViewMode, hash?: string) => void;
  onToggleLang: () => void;
  onOpenBag: () => void;
}

export function Header({
  lang,
  view,
  bagCount,
  onNavigateView,
  onToggleLang,
  onOpenBag,
}: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navItems: Array<{ label: string; action: () => void; active?: boolean }> =
    lang === 'en'
      ? [
          { label: 'Shop', action: () => onNavigateView('shop'), active: view === 'shop' },
          { label: 'Made to measure', action: () => onNavigateView('home', 'scabal') },
          { label: 'Groom', action: () => onNavigateView('home', 'groom') },
          { label: 'Brands', action: () => onNavigateView('home', 'brands') },
          { label: 'Visit', action: () => onNavigateView('home', 'visit') },
        ]
      : [
          { label: 'المتجر', action: () => onNavigateView('shop'), active: view === 'shop' },
          { label: 'حسب المقاس', action: () => onNavigateView('home', 'scabal') },
          { label: 'العريس', action: () => onNavigateView('home', 'groom') },
          { label: 'الماركات', action: () => onNavigateView('home', 'brands') },
          { label: 'زورونا', action: () => onNavigateView('home', 'visit') },
        ];

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-colors duration-300 ${
          scrolled || view !== 'home'
            ? 'border-b border-white/12 bg-[#0a0a0a]/88 backdrop-blur-md'
            : 'border-b border-transparent bg-gradient-to-b from-[#0a0a0a]/75 to-transparent'
        }`}
      >
        <div className="mx-auto flex h-16 max-w-[82rem] items-center justify-between gap-8 px-5 md:px-10">
          {/* Zone 1: Single-element Brand Wordmark */}
          <button
            type="button"
            onClick={() => onNavigateView('home')}
            className="font-mark chrome-text shrink-0 whitespace-nowrap text-[1.75rem] font-extrabold leading-none tracking-[0.06em] cursor-pointer"
          >
            iCLASSÈ
          </button>

          {/* Zone 2: 5 clean single-line navigation links */}
          <nav
            aria-label={lang === 'en' ? 'Primary navigation' : 'التنقل الرئيسي'}
            className="hidden items-center gap-7 lg:flex"
          >
            {navItems.map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={item.action}
                className={`shrink-0 whitespace-nowrap text-[0.9rem] transition-colors cursor-pointer ${
                  item.active
                    ? 'text-[#f3f3f1] underline decoration-white/60 underline-offset-8'
                    : 'text-[#c9c9c7] hover:text-white hover:underline hover:decoration-white/40 hover:underline-offset-8'
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Zone 3: Compact actions + mobile menu */}
          <div className="flex shrink-0 items-center gap-3">
            <button
              type="button"
              onClick={onToggleLang}
              className="hidden shrink-0 whitespace-nowrap px-2 py-2 text-[0.82rem] text-[#c9c9c7] transition-colors hover:text-white sm:inline-flex cursor-pointer"
              aria-label={lang === 'en' ? 'Switch to Arabic' : 'التبديل إلى الإنجليزية'}
            >
              {lang === 'en' ? 'العربية' : 'English'}
            </button>

            <button
              type="button"
              onClick={onOpenBag}
              className="relative inline-flex h-10 shrink-0 items-center gap-1.5 whitespace-nowrap px-2.5 text-[0.85rem] text-[#f3f3f1] transition-colors hover:text-white cursor-pointer"
              aria-label={lang === 'en' ? `Shopping bag (${bagCount})` : `حقيبة التسوق (${bagCount})`}
            >
              <ShoppingBag className="h-[18px] w-[18px]" strokeWidth={1.5} />
              <span className="tabular-nums">{bagCount}</span>
            </button>

            <button
              type="button"
              onClick={() => onNavigateView('home', 'book')}
              className="hidden shrink-0 whitespace-nowrap rounded-full bg-[#f3f3f1] px-4 py-2 text-[0.84rem] font-medium text-[#0a0a0a] transition-colors hover:bg-white sm:inline-flex cursor-pointer"
            >
              {lang === 'en' ? 'Book a fitting' : 'احجز موعداً'}
            </button>

            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-[#f3f3f1] lg:hidden cursor-pointer"
              aria-label={lang === 'en' ? 'Open menu' : 'فتح القائمة'}
            >
              <Menu className="h-5 w-5" strokeWidth={1.5} />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Full-Screen Editorial Drawer */}
      {menuOpen ? (
        <div
          className="fixed inset-0 z-50 flex flex-col bg-[#0a0a0a] px-6 py-6 lg:hidden"
          role="dialog"
          aria-modal="true"
        >
          <div className="flex items-center justify-between border-b border-white/12 pb-5">
            <span className="font-mark chrome-text text-[1.75rem] font-extrabold leading-none">
              iCLASSÈ
            </span>
            <button
              type="button"
              onClick={() => setMenuOpen(false)}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/20 text-[#f3f3f1]"
              aria-label={lang === 'en' ? 'Close menu' : 'إغلاق القائمة'}
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <nav className="mt-8 flex flex-1 flex-col gap-1">
            {[
              { n: '01', label: lang === 'en' ? 'Shop online' : 'المتجر الإلكتروني', action: () => onNavigateView('shop') },
              { n: '02', label: lang === 'en' ? 'Made to measure' : 'حسب المقاس', action: () => onNavigateView('home', 'scabal') },
              { n: '03', label: lang === 'en' ? 'Groom' : 'العريس', action: () => onNavigateView('home', 'groom') },
              { n: '04', label: lang === 'en' ? 'Brands' : 'الماركات', action: () => onNavigateView('home', 'brands') },
              { n: '05', label: lang === 'en' ? 'Journal' : 'المجلة', action: () => onNavigateView('home', 'journal') },
              { n: '06', label: lang === 'en' ? 'Visit' : 'زورونا', action: () => onNavigateView('home', 'visit') },
              { n: '07', label: lang === 'en' ? 'Staff view' : 'واجهة الفريق', action: () => onNavigateView('staff') },
            ].map((item) => (
              <button
                key={item.n}
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  item.action();
                }}
                className="flex items-baseline gap-4 border-b border-white/10 py-4 text-start cursor-pointer"
              >
                <span className="tabular-nums text-xs text-[#8d8d8d]">{item.n}</span>
                <span className="font-serif-display text-2xl text-[#f3f3f1]">{item.label}</span>
              </button>
            ))}
          </nav>

          <div className="mt-6 flex flex-col gap-3">
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                onNavigateView('home', 'book');
              }}
              className="w-full rounded-full bg-[#f3f3f1] py-3.5 text-sm font-medium text-[#0a0a0a]"
            >
              {lang === 'en' ? 'Book a fitting' : 'احجز جلسة قياس'}
            </button>
            <button
              type="button"
              onClick={() => {
                onToggleLang();
                setMenuOpen(false);
              }}
              className="w-full rounded-full border border-white/25 py-3 text-sm text-[#f3f3f1]"
            >
              {lang === 'en' ? 'العربية' : 'English'}
            </button>
            <p className="pt-2 text-center text-xs text-[#8d8d8d]">
              {lang === 'en'
                ? 'Al Baraka Mall, 2nd floor, next to Rolex'
                : 'البركة مول، الطابق الثاني، بجانب Rolex'}
            </p>
          </div>
        </div>
      ) : null}
    </>
  );
}
