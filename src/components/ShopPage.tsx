import { useState } from 'react';
import { Lang, Product, PRODUCTS } from '../data/catalog';
import { ClothVisual } from './ClothVisual';

interface ShopPageProps {
  lang: Lang;
  onSelectProduct: (product: Product) => void;
  onBackHome: () => void;
}

export function ShopPage({ lang, onSelectProduct, onBackHome }: ShopPageProps) {
  const [filter, setFilter] = useState<'all' | 'mtm' | 'rtw'>('all');
  const isAr = lang === 'ar';

  const mtmCount = PRODUCTS.filter((p) => p.category === 'mtm').length;
  const rtwCount = PRODUCTS.filter((p) => p.category === 'rtw').length;
  const filtered = filter === 'all' ? PRODUCTS : PRODUCTS.filter((p) => p.category === filter);

  return (
    <main className="min-h-screen bg-[#0a0a0a] pb-24 pt-28 text-[#f3f3f1]">
      <div className="mx-auto max-w-[82rem] px-5 md:px-10">
        <button
          type="button"
          onClick={onBackHome}
          className="mb-6 text-xs tracking-[0.14em] text-[#8d8d8d] transition-colors hover:text-white cursor-pointer"
        >
          {isAr ? '→ العودة إلى الرئيسية' : '← Back to home'}
        </button>

        <div className="max-w-3xl">
          <p className="text-xs tracking-[0.22em] text-[#8d8d8d]">
            {isAr ? 'المتجر الإلكتروني' : 'Online boutique'}
          </p>
          <h1 className="font-serif-display mt-3 text-[clamp(2.4rem,5vw,4.2rem)] leading-[1.04]">
            {isAr ? 'تسوّق iCLASSÈ من أي مكان في عمّان.' : 'Shop iCLASSÈ from anywhere in Amman.'}
          </h1>
          <p className="mt-4 max-w-xl text-[1rem] text-[#c9c9c7]">
            {isAr
              ? 'ادفع بالبطاقة. التوصيل داخل عمّان أو الاستلام من البوتيك في البركة مول.'
              : 'Pay by card. Delivery across Amman, or collect from the boutique at Al Baraka Mall.'}
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div
          className="mt-12 flex flex-wrap items-center gap-2 border-b border-white/12 pb-4"
          role="tablist"
          aria-label={isAr ? 'تصفية المنتجات' : 'Filter products'}
        >
          {(
            [
              ['all', isAr ? 'الكل' : 'All', PRODUCTS.length],
              ['mtm', isAr ? 'تفصيل حسب المقاس' : 'Made to measure', mtmCount],
              ['rtw', isAr ? 'جاهز للارتداء' : 'Ready to wear', rtwCount],
            ] as const
          ).map(([key, label, count]) => {
            const active = filter === key;
            return (
              <button
                key={key}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setFilter(key)}
                className={`inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full px-4 py-2 text-xs transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#f3f3f1] font-medium text-[#0a0a0a]'
                    : 'border border-white/18 text-[#c9c9c7] hover:border-white/45 hover:text-white'
                }`}
              >
                <span>{label}</span>
                <span className={`tabular-nums ${active ? 'text-[#0a0a0a]/65' : 'text-[#8d8d8d]'}`}>
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Product Grid */}
        <div className="mt-10 grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((product) => (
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
              <div className="mt-4 flex flex-1 flex-col justify-between gap-2">
                <div>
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
                  <h2 className="mt-1 text-[1.02rem] font-normal leading-snug text-[#f3f3f1] group-hover:underline group-hover:decoration-white/40 group-hover:underline-offset-4">
                    {product.name[lang]}
                  </h2>
                  <p className="mt-1 text-xs text-[#8d8d8d]">{product.fabric[lang]}</p>
                </div>
                <p className="tabular-nums pt-1 text-[0.95rem] text-[#f3f3f1]">
                  {product.pricePrefix ? `${product.pricePrefix[lang]} ` : ''}
                  {product.price.toLocaleString()} JOD
                </p>
              </div>
            </button>
          ))}
        </div>

        <p className="mt-16 border-t border-white/10 pt-6 text-xs text-[#8d8d8d]">
          {isAr
            ? 'المنتجات والأسعار في هذه الصفحة أمثلة توضيحية. في الموقع الفعلي تُدار مباشرة من لوحة تحكم المتجر.'
            : 'Products and prices on this page are illustrative examples. On the live site they are managed directly from the shop dashboard.'}
        </p>
      </div>
    </main>
  );
}
