import React, { useRef } from 'react';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';
import { BRAND_CONTACT, GOOGLE_REVIEWS } from '../data/tatlihaneData';
import { Reveal } from './Reveal';

export const ReviewsSection: React.FC = () => {
  const sliderRef = useRef<HTMLDivElement>(null);

  const scrollSlider = (direction: 'prev' | 'next') => {
    const el = sliderRef.current;
    if (!el) return;
    const distance = Math.max(el.clientWidth * 0.85, 280);
    el.scrollBy({
      left: direction === 'next' ? distance : -distance,
      behavior: 'smooth',
    });
  };

  return (
    <section
      id="yorumlar"
      className="bg-[#F6F0E5] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
        {/* Heading + Required Google Rating Callout */}
        <Reveal className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-[0.85rem] font-semibold tracking-[0.06em] text-[#9B7B45]">
              Misafir Deneyimleri
            </p>
            <h2 className="mt-2.5 font-serif text-[clamp(2rem,3.4vw,3rem)] font-medium leading-[1.15] text-[#063B20]">
              Müşterilerimiz Ne Diyor?
            </h2>
            <p className="mt-3.5 inline-flex flex-wrap items-center gap-2 text-[0.98rem] font-medium text-[#38251D]">
              <span className="inline-flex items-center gap-0.5" aria-hidden="true">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`h-4 w-4 ${
                      i < 4
                        ? 'fill-[#C7A56B] text-[#C7A56B]'
                        : 'fill-[#C7A56B]/45 text-[#C7A56B]'
                    }`}
                  />
                ))}
              </span>
              <span className="tabular-nums">
                Google’da {BRAND_CONTACT.googleRating} müşteri değerlendirmesi –{' '}
                {BRAND_CONTACT.googleReviewCount}
              </span>
            </p>
          </div>

          <div className="flex items-center justify-between gap-4 md:justify-end">
            <a
              href={BRAND_CONTACT.mapsSearchUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[0.88rem] font-medium text-[#063B20] underline decoration-[#C7A56B] underline-offset-4 transition-colors hover:text-[#0C502D] whitespace-nowrap"
            >
              Google’da Tüm Yorumlar
            </a>

            {/* Mobile Carousel Controls */}
            <div className="flex items-center gap-2 md:hidden">
              <button
                type="button"
                onClick={() => scrollSlider('prev')}
                aria-label="Önceki yorum"
                className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-[#38251D]/20 bg-[#FBF8F2] text-[#063B20] transition-colors hover:border-[#C7A56B]"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => scrollSlider('next')}
                aria-label="Sonraki yorum"
                className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-[#38251D]/20 bg-[#FBF8F2] text-[#063B20] transition-colors hover:border-[#C7A56B]"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </Reveal>

        {/* Desktop 3-Column Grid / Mobile Horizontal Snap Slider */}
        <div
          ref={sliderRef}
          className="no-scrollbar -mx-5 mt-12 flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-3 md:mx-0 md:grid md:grid-cols-2 md:gap-6 md:overflow-visible md:px-0 md:pb-0 lg:grid-cols-3"
        >
          {GOOGLE_REVIEWS.map((review, index) => (
            <Reveal
              key={review.id}
              delayMs={index * 60}
              className="w-[84vw] max-w-[340px] shrink-0 snap-start md:w-auto md:max-w-none"
            >
              <article className="flex h-full flex-col justify-between rounded-[6px] border border-[#38251D]/12 bg-[#FBF8F2] p-6 sm:p-7 transition-colors duration-200 hover:border-[#C7A56B]/70">
                <div>
                  <div
                    className="flex items-center gap-0.5"
                    aria-label={`${review.rating} üzerinden ${review.rating} yıldız`}
                  >
                    {[...Array(review.rating)].map((_, i) => (
                      <Star
                        key={i}
                        className="h-4 w-4 fill-[#C7A56B] text-[#C7A56B]"
                        aria-hidden="true"
                      />
                    ))}
                  </div>

                  <blockquote className="mt-4 text-[0.96rem] leading-[1.72] text-[#231610]/90">
                    “{review.text}”
                  </blockquote>
                </div>

                <footer className="mt-6 flex items-center justify-between gap-3 border-t border-[#38251D]/10 pt-4">
                  <span className="font-serif text-[1.08rem] font-semibold text-[#063B20]">
                    {review.author}
                  </span>
                  <span className="text-[0.76rem] font-medium text-[#38251D]/60 whitespace-nowrap">
                    {review.source}
                  </span>
                </footer>
              </article>
            </Reveal>
          ))}
        </div>

        <p className="mt-6 text-[0.8rem] text-[#38251D]/60">
          Yukarıdaki değerlendirmeler Google üzerinden paylaşılan gerçek müşteri
          yorumlarından seçilerek olduğu gibi aktarılmıştır.
        </p>
      </div>
    </section>
  );
};
