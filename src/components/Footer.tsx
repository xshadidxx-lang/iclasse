import { Lang, ViewMode } from '../data/catalog';

interface FooterProps {
  lang: Lang;
  onNavigateView: (view: ViewMode, hash?: string) => void;
  onToggleLang: () => void;
}

export function Footer({ lang, onNavigateView, onToggleLang }: FooterProps) {
  const isAr = lang === 'ar';
  return (
    <footer className="border-t border-white/12 bg-[#0a0a0a] py-16 text-sm text-[#c9c9c7]">
      <div className="mx-auto max-w-[82rem] px-5 md:px-10">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="font-mark chrome-text text-[2rem] font-extrabold leading-none">
              iCLASSÈ
            </p>
            <p className="mt-3 text-sm text-[#8d8d8d]">
              {isAr ? 'أناقة. جودة. تميّز.' : 'Elegance. Quality. Distinction.'}
            </p>
          </div>

          <div className="space-y-1.5">
            <p className="mb-2 text-xs text-[#8d8d8d]">{isAr ? 'زورونا' : 'Visit'}</p>
            <p>{isAr ? 'البركة مول، الطابق الثاني' : 'Al Baraka Mall, 2nd floor'}</p>
            <p>{isAr ? 'بجانب Rolex، الصويفية، عمّان' : 'Next to Rolex, Sweifieh, Amman'}</p>
            <p className="tabular-nums pt-1 text-xs text-[#8d8d8d]" dir="ltr">
              {isAr ? 'السبت إلى الخميس · 10:00 – 22:00' : 'Saturday to Thursday · 10:00 to 22:00'}
            </p>
          </div>

          <div className="space-y-1.5">
            <p className="mb-2 text-xs text-[#8d8d8d]">{isAr ? 'تواصل' : 'Contact'}</p>
            <p className="tabular-nums" dir="ltr">
              +962 79 777 8555
            </p>
            <p className="tabular-nums" dir="ltr">
              +962 6 582 1958
            </p>
            <a
              href="https://www.instagram.com/iclasse_boutique/"
              target="_blank"
              rel="noopener noreferrer"
              className="block pt-1 text-[#c9c9c7] hover:text-white"
              dir="ltr"
            >
              @iclasse_boutique
            </a>
          </div>

          <div className="space-y-2">
            <p className="mb-2 text-xs text-[#8d8d8d]">{isAr ? 'الصفحات' : 'Pages'}</p>
            <ul className="space-y-2">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateView('shop')}
                  className="hover:text-white cursor-pointer"
                >
                  {isAr ? 'المتجر الإلكتروني' : 'Online boutique'}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateView('home', 'book')}
                  className="hover:text-white cursor-pointer"
                >
                  {isAr ? 'احجز جلسة قياس' : 'Book a fitting'}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateView('staff')}
                  className="hover:text-white cursor-pointer"
                >
                  {isAr ? 'واجهة الفريق' : 'Staff view'}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onToggleLang}
                  className="hover:text-white cursor-pointer"
                >
                  {isAr ? 'English' : 'العربية'}
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-[#8d8d8d]">
          <p>© {new Date().getFullYear()} iCLASSÈ Boutique · Amman, Jordan</p>
          <p>
            {isAr
              ? 'العربية / الإنجليزية · نماذج عرض توضيحية'
              : 'Demo store · Products and prices shown as illustrative examples'}
          </p>
        </div>
      </div>
    </footer>
  );
}
