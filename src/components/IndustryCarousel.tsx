import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import {
  INDUSTRY_SECTORS,
  getProductsForIndustry,
  type IndustryVertical,
} from '../data/catalog';

interface IndustryCarouselProps {
  onSelectIndustry: (vertical: IndustryVertical) => void;
}

export function IndustryCarousel({ onSelectIndustry }: IndustryCarouselProps) {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const updateScrollState = () => {
    const el = trackRef.current;
    if (!el) return;
    const maxScroll = Math.max(0, el.scrollWidth - el.clientWidth);
    setCanPrev(el.scrollLeft > 4);
    setCanNext(el.scrollLeft < maxScroll - 4);
    setScrollProgress(maxScroll > 0 ? Math.min(1, Math.max(0, el.scrollLeft / maxScroll)) : 0);
  };

  useEffect(() => {
    updateScrollState();
    const handleResize = () => updateScrollState();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const scrollTrack = (direction: 'prev' | 'next') => {
    const el = trackRef.current;
    if (!el) return;
    const firstCard = el.querySelector<HTMLElement>('[data-industry-card]');
    const step = firstCard ? firstCard.offsetWidth + 24 : Math.max(320, el.clientWidth * 0.8);
    el.scrollBy({
      left: direction === 'next' ? step : -step,
      behavior: 'smooth',
    });
  };

  return (
    <section
      id="industries"
      aria-label="Industries served by Enopeck"
      className="bg-white py-16 sm:py-24 border-b border-neutral-200/80 overflow-x-clip"
    >
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header row matching reference screenshot */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 sm:mb-12">
          <div>
            <p className="text-xs font-semibold tracking-wide text-[#B9181F] mb-2">
              16 Industrial Sectors
            </p>
            <h2 className="font-display text-3xl sm:text-[40px] font-bold tracking-tight text-[#111318] leading-[1.1] text-balance">
              One supplier. Multiple industries.
            </h2>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => scrollTrack('prev')}
              disabled={!canPrev}
              aria-label="Scroll industries left"
              className={`w-10 h-10 rounded-full flex items-center justify-center transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B9181F] ${
                canPrev
                  ? 'bg-[#6F7378] hover:bg-[#111318] text-white cursor-pointer'
                  : 'bg-[#A6AAAF]/55 text-white/80 cursor-not-allowed'
              }`}
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollTrack('next')}
              disabled={!canNext}
              aria-label="Scroll industries right"
              className={`w-10 h-10 rounded-full flex items-center justify-center transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B9181F] ${
                canNext
                  ? 'bg-[#6F7378] hover:bg-[#111318] text-white cursor-pointer'
                  : 'bg-[#A6AAAF]/55 text-white/80 cursor-not-allowed'
              }`}
            >
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Horizontal snap-scrolling card track */}
        <div
          ref={trackRef}
          onScroll={updateScrollState}
          className="flex items-stretch gap-5 sm:gap-6 overflow-x-auto scroll-smooth snap-x snap-mandatory pb-8 pt-2 -mx-4 px-4 sm:-mx-2 sm:px-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {INDUSTRY_SECTORS.map((sector, idx) => {
            const isHighlighted = idx === activeIndex;
            const modelCount = getProductsForIndustry(sector.vertical).length;
            return (
              <button
                key={sector.index}
                data-industry-card
                type="button"
                onMouseEnter={() => setActiveIndex(idx)}
                onFocus={() => setActiveIndex(idx)}
                onClick={() => onSelectIndustry(sector.vertical)}
                className={`group snap-start shrink-0 w-[84vw] max-w-[380px] sm:w-[360px] lg:w-[calc((100%-48px)/3)] lg:max-w-none flex flex-col justify-between text-left rounded-[20px] p-4 sm:p-5 border transition-all duration-300 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B9181F] ${
                  isHighlighted
                    ? 'bg-white border-[#D91E26]/30 shadow-[0_18px_40px_rgba(17,19,24,0.09)]'
                    : 'bg-[#F4F5F7] border-neutral-200 hover:bg-white hover:border-[#D91E26]/30 hover:shadow-[0_18px_40px_rgba(17,19,24,0.09)]'
                }`}
              >
                <div className="w-full">
                  <div className="aspect-[4/3] w-full rounded-[14px] overflow-hidden bg-neutral-200">
                    {!failedImages[sector.index] ? (
                      <img
                        src={sector.image}
                        alt={sector.title}
                        width={720}
                        height={540}
                        loading="lazy"
                        decoding="async"
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setFailedImages((prev) => ({ ...prev, [sector.index]: true }))
                        }
                        className="w-full h-full object-cover object-center"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-xs text-neutral-500 px-4 text-center">
                        {sector.title}
                      </div>
                    )}
                  </div>

                  <h3 className="mt-5 font-display text-[21px] sm:text-[22px] font-bold tracking-tight text-[#111318] leading-[1.22] min-h-[2.45em] line-clamp-2">
                    {sector.title}
                  </h3>

                  <p className="mt-2.5 text-[13.5px] sm:text-[14px] text-neutral-600 leading-relaxed line-clamp-3">
                    {sector.summary}
                  </p>
                </div>

                <div className="mt-6 pt-1 w-full flex items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-2 text-[13.5px] font-semibold text-[#111318]">
                    <ArrowRight
                      className={`w-4 h-4 transition-all duration-200 group-hover:translate-x-0.5 ${
                        isHighlighted
                          ? 'text-[#D91E26]'
                          : 'text-[#111318] group-hover:text-[#D91E26]'
                      }`}
                    />
                    Explore the Industry
                  </span>
                  <span className="font-mono text-[11px] text-neutral-500 tabular-nums shrink-0">
                    {String(sector.index).padStart(2, '0')} · {modelCount} seals
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Minimal scroll progress indicator */}
        <div className="flex items-center justify-between gap-6 pt-1">
          <div className="flex-1 h-[2px] bg-[#D5D7DB] rounded-full overflow-hidden">
            <div
              className="h-full bg-[#E02028] transition-all duration-200 ease-out"
              style={{ width: `${Math.max(18.75, Math.min(100, 18.75 + scrollProgress * 81.25))}%` }}
            />
          </div>
          <span className="font-mono text-[11.5px] text-neutral-600 tabular-nums shrink-0">
            16 industries · swipe or use arrows
          </span>
        </div>
      </div>
    </section>
  );
}
