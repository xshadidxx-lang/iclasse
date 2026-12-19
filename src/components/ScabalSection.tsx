import { useEffect, useRef, useState } from 'react';
import { Lang } from '../data/catalog';

interface ScabalSectionProps {
  lang: Lang;
}

export function ScabalSection({ lang }: ScabalSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setProgress(1);
      return;
    }

    let raf = 0;
    const update = () => {
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const total = Math.max(1, el.offsetHeight - window.innerHeight);
      const scrolled = Math.min(total, Math.max(0, -rect.top));
      setProgress(scrolled / total);
    };

    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  const copyOpacity = Math.max(0, Math.min(1, (progress - 0.5) * 3.1));
  const copyTranslate = (1 - copyOpacity) * 28;
  const sheetY = progress * 118;
  const sheetRotate = progress * -3.5;

  return (
    <section
      id="scabal"
      ref={sectionRef}
      className="relative h-[200vh] bg-[#0a0a0a] md:h-[220vh]"
      aria-label="Scabal made to measure"
    >
      <div className="sticky top-0 flex h-[100svh] items-end overflow-hidden">
        {/* Background chrome wordmark */}
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center px-4 pb-24">
          <div
            className="font-mark chrome-text select-none text-[clamp(5.2rem,22vw,20rem)] font-extrabold leading-[0.82] tracking-[0.06em]"
            style={{
              transform: `translateY(${(1 - progress) * 44}px) scale(${1.05 - progress * 0.05})`,
            }}
          >
            SCABAL
          </div>
        </div>

        {/* Peeling navy chalk-stripe cloth sheet */}
        <div
          className="cloth-peel-sheet pointer-events-none absolute -inset-x-[12%] -inset-y-[8%] z-10 origin-top"
          style={{
            transform: `translateY(${sheetY}%) rotate(${sheetRotate}deg)`,
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-white/10 via-transparent to-black/60" />
        </div>

        {/* Measured bottom scrim for crisp contrast */}
        <div
          className="pointer-events-none absolute inset-0 z-20 bg-gradient-to-t from-[#0a0a0a] via-[#0a0a0a]/65 to-transparent"
          style={{ opacity: Math.min(1, progress * 1.8) }}
        />

        {/* Editorial copy revealed as cloth peels */}
        <div
          className="relative z-30 mx-auto w-full max-w-[82rem] px-5 pb-12 md:px-10 md:pb-20"
          style={{
            opacity: copyOpacity,
            transform: `translateY(${copyTranslate}px)`,
          }}
        >
          <p className="text-xs tracking-[0.22em] text-[#8d8d8d]">
            {lang === 'en' ? 'Brussels · since 1938' : 'بروكسل · منذ 1938'}
          </p>
          <h2 className="font-serif-display mt-3 max-w-2xl text-[clamp(2rem,4.6vw,3.9rem)] leading-[1.06] text-[#f3f3f1]">
            {lang === 'en'
              ? 'Scabal made-to-measure in Amman.'
              : 'تفصيل Scabal حسب المقاس في عمّان.'}
          </h2>
          <blockquote className="mt-4 max-w-2xl">
            <p className="font-serif-display chrome-text text-[clamp(1.5rem,3vw,2.4rem)] italic leading-[1.2]">
              “A passion for cloth.”
            </p>
            <cite className="mt-1 block text-xs not-italic tracking-[0.12em] text-[#c9c9c7]">
              {lang === 'en' ? 'Scabal' : 'Scabal · شغفٌ بالقماش'}
            </cite>
          </blockquote>
          <p className="mt-4 max-w-lg text-[0.98rem] text-[#c9c9c7]">
            {lang === 'en'
              ? '“You will feel the difference in the cloth from the first touch.” — iCLASSÈ'
              : '«ستشعر بفرق القماش منذ أول لمسة.» — iCLASSÈ'}
          </p>
        </div>
      </div>
    </section>
  );
}
