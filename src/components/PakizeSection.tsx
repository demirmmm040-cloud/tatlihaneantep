import React from 'react';
import { ArrowRight } from 'lucide-react';
import { DESSERT_ITEMS, DessertItem } from '../data/tatlihaneData';
import { Reveal } from './Reveal';
import { SafeImage } from './SafeImage';

interface PakizeSectionProps {
  onSelectDessert: (dessert: DessertItem) => void;
}

export const PakizeSection: React.FC<PakizeSectionProps> = ({
  onSelectDessert,
}) => {
  const pakize = DESSERT_ITEMS[0];

  return (
    <section
      id="pakize"
      className="relative bg-[#F6F0E5] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Image Side */}
          <Reveal className="lg:col-span-7">
            <div className="group relative overflow-hidden rounded-[6px] bg-[#063B20] h-full min-h-[320px] sm:min-h-[420px]">
              <SafeImage
                src={pakize.image || ''}
                alt={pakize.imageAlt || 'Pakize tatlısı temsili sunum'}
                fallbackTitle="Pakize — İmza Tatlı"
                className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.035]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-[#063B20]/10"
              />
            </div>
            <p className="mt-3 text-[0.78rem] text-[#38251D]/65">
              Temsili ürün sunumudur. Gerçek sunum ve güncel paylaşımlar için{' '}
              <a
                href="https://www.instagram.com/gaziantep_tatlihane/"
                target="_blank"
                rel="noopener noreferrer"
                className="underline decoration-[#C7A56B] underline-offset-2 hover:text-[#063B20]"
              >
                @gaziantep_tatlihane
              </a>
              .
            </p>
          </Reveal>

          {/* Editorial Content Side */}
          <Reveal
            delayMs={120}
            className="flex flex-col justify-center lg:col-span-5"
          >
            <p className="text-[0.85rem] font-semibold tracking-[0.06em] text-[#9B7B45]">
              Tatlıhane’nin İmza Lezzeti
            </p>

            <h2 className="mt-3 font-serif text-[clamp(2rem,3.4vw,3rem)] font-medium leading-[1.15] text-[#063B20]">
              Tanışmanız Gereken Lezzet: Pakize
            </h2>

            <p className="mt-5 text-[1.02rem] leading-[1.75] text-[#38251D]/90">
              Tatlıhane’ye özgü, kendine has lezzetiyle öne çıkan Pakize. Tatlı
              keyfine farklı bir yorum katmak isteyenler için.
            </p>

            {/* Clean Hairline Tasting Notes (no pill badges) */}
            <dl className="mt-8 divide-y divide-[#38251D]/12 border-y border-[#38251D]/12">
              <div className="flex items-center justify-between gap-4 py-3.5 text-[0.92rem]">
                <dt className="text-[#38251D]/65">Doku</dt>
                <dd className="font-medium text-[#231610] text-right">
                  Kadifemsi krema ve çıtır katman
                </dd>
              </div>
              <div className="flex items-center justify-between gap-4 py-3.5 text-[0.92rem]">
                <dt className="text-[#38251D]/65">Karakter</dt>
                <dd className="font-medium text-[#231610] text-right">
                  Yoğun kakao &amp; Antep fıstığı uyumu
                </dd>
              </div>
              <div className="flex items-center justify-between gap-4 py-3.5 text-[0.92rem]">
                <dt className="text-[#38251D]/65">Eşlikçi Önerisi</dt>
                <dd className="font-medium text-[#231610] text-right">
                  {pakize.pairing}
                </dd>
              </div>
            </dl>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onSelectDessert(pakize)}
                className="inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-sm bg-[#063B20] px-7 py-3 text-[0.93rem] font-semibold text-[#F6F0E5] transition-colors duration-200 hover:bg-[#0C502D] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C7A56B] cursor-pointer whitespace-nowrap"
              >
                <span>Pakize’yi Keşfet</span>
                <ArrowRight className="h-4 w-4 text-[#C7A56B]" aria-hidden="true" />
              </button>

              <a
                href="#yorumlar"
                className="inline-flex min-h-[48px] items-center text-[0.9rem] font-medium text-[#38251D] underline decoration-[#C7A56B]/70 underline-offset-4 transition-colors hover:text-[#063B20]"
              >
                Misafir yorumlarını oku
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};
