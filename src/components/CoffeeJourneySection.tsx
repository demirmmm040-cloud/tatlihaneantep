import React, { useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Instagram, MapPin } from 'lucide-react';
import { BRAND_CONTACT, COFFEE_JOURNEY_STEPS } from '../data/tatlihaneData';
import { Reveal } from './Reveal';
import { SafeImage } from './SafeImage';

export const CoffeeJourneySection: React.FC = () => {
  const sliderRef = useRef<HTMLDivElement>(null);
  const [activeMobileIndex, setActiveMobileIndex] = useState(0);

  const handleMobileScroll = () => {
    const el = sliderRef.current;
    if (!el) return;
    const cardWidth = el.firstElementChild
      ? (el.firstElementChild as HTMLElement).offsetWidth + 20
      : el.clientWidth * 0.85;
    const idx = Math.round(el.scrollLeft / cardWidth);
    const clamped = Math.max(0, Math.min(COFFEE_JOURNEY_STEPS.length - 1, idx));
    setActiveMobileIndex(clamped);
  };

  const scrollMobileTo = (direction: 'prev' | 'next') => {
    const el = sliderRef.current;
    if (!el) return;
    const nextIdx =
      direction === 'next'
        ? Math.min(COFFEE_JOURNEY_STEPS.length - 1, activeMobileIndex + 1)
        : Math.max(0, activeMobileIndex - 1);
    const card = el.children[nextIdx] as HTMLElement | undefined;
    if (card) {
      el.scrollTo({
        left: card.offsetLeft - 20,
        behavior: 'smooth',
      });
    }
    setActiveMobileIndex(nextIdx);
  };

  const scrollToStepDesktop = (stepId: string) => {
    const target = document.getElementById(`coffee-step-${stepId}`);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  return (
    <section
      id="kahve-yolculugu"
      className="relative overflow-hidden bg-[#231610] py-20 sm:py-24 lg:py-28 text-[#F6F0E5]"
    >
      {/* Subtle warm ambient glow inside espresso background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[420px] bg-gradient-to-b from-[#38251D]/65 via-[#2B1B13]/30 to-transparent"
      />

      <div className="relative z-10 mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
        {/* Section Header */}
        <Reveal className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-[680px]">
            <p className="text-[0.85rem] font-semibold tracking-[0.06em] text-[#C7A56B]">
              Tatlıya Eşlik Eden Ritüel
            </p>
            <h2 className="mt-3 font-serif text-[clamp(2rem,3.6vw,3.15rem)] font-medium leading-[1.12] text-[#F6F0E5]">
              Kahvemizin Yolculuğu – Bir Fincan Mutluluk
            </h2>
            <p className="mt-4 max-w-[580px] text-[1.02rem] leading-[1.74] text-[#F6F0E5]/82">
              Taze çekirdeğin kokusundan fincandaki son dokunuşa kadar, kahve
              hazırlamanın beş temel aşamasına yakından bakın.
            </p>
          </div>

          <p className="text-[0.8rem] leading-[1.55] text-[#F6F0E5]/60 lg:max-w-[280px] lg:text-right">
            Bu bölümdeki görseller kahve hazırlık sürecini yansıtan temsili
            sunumlardır; gerçek işletme fotoğrafı değildir.
          </p>
        </Reveal>

        {/* Desktop Quick Chapter Navigation */}
        <Reveal
          delayMs={80}
          className="mt-12 hidden md:grid md:grid-cols-5 border-y border-[#F6F0E5]/12"
        >
          {COFFEE_JOURNEY_STEPS.map((step) => (
            <button
              key={step.id}
              type="button"
              onClick={() => scrollToStepDesktop(step.id)}
              className="group flex flex-col items-start gap-1 py-4 pr-4 text-left transition-colors duration-200 hover:text-[#D9BD8B] cursor-pointer focus:outline-none focus-visible:text-[#D9BD8B]"
            >
              <span className="font-serif text-[0.95rem] tabular-nums text-[#C7A56B]">
                {step.number}
              </span>
              <span className="text-[0.86rem] font-medium text-[#F6F0E5]/85 transition-colors group-hover:text-[#F6F0E5] whitespace-nowrap truncate max-w-full">
                {step.shortLabel}
              </span>
            </button>
          ))}
        </Reveal>

        {/* Desktop Vertical Alternating Cinematic Storytelling */}
        <div className="mt-14 hidden md:flex md:flex-col md:gap-20 lg:gap-24">
          {COFFEE_JOURNEY_STEPS.map((step, index) => {
            const imageOnRight = index % 2 === 1;
            return (
              <div
                key={step.id}
                id={`coffee-step-${step.id}`}
                className="grid grid-cols-12 items-center gap-10 lg:gap-16"
              >
                {/* Media Column */}
                <Reveal
                  className={`col-span-7 ${
                    imageOnRight ? 'order-2' : 'order-1'
                  }`}
                >
                  <div className="group relative aspect-[4/3] w-full overflow-hidden rounded-[6px] bg-[#160E0A]">
                    <SafeImage
                      src={step.image}
                      alt={step.imageAlt}
                      fallbackTitle={step.title}
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#160E0A]/45 via-transparent to-transparent"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-[#C7A56B]/20"
                    />
                  </div>
                </Reveal>

                {/* Editorial Copy Column */}
                <Reveal
                  delayMs={100}
                  className={`col-span-5 flex flex-col justify-center ${
                    imageOnRight ? 'order-1' : 'order-2'
                  }`}
                >
                  <p className="font-serif text-[1.1rem] tabular-nums tracking-[0.04em] text-[#C7A56B]">
                    {step.number} / 05
                  </p>
                  <h3 className="mt-2.5 font-serif text-[clamp(1.65rem,2.5vw,2.25rem)] font-medium leading-[1.18] text-[#F6F0E5]">
                    {step.title}
                  </h3>
                  <p className="mt-4 text-[1rem] leading-[1.78] text-[#F6F0E5]/82">
                    {step.description}
                  </p>
                  <p className="mt-6 border-t border-[#C7A56B]/25 pt-4 text-[0.83rem] font-medium tracking-[0.02em] text-[#D9BD8B]/90">
                    {step.detailNote}
                  </p>
                </Reveal>
              </div>
            );
          })}
        </div>

        {/* Mobile Horizontal Snap-Scroll Slider */}
        <div className="mt-10 md:hidden">
          <div className="mb-4 flex items-center justify-between">
            <span className="font-serif text-[1rem] tabular-nums text-[#C7A56B]">
              {String(activeMobileIndex + 1).padStart(2, '0')} /{' '}
              {String(COFFEE_JOURNEY_STEPS.length).padStart(2, '0')}
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => scrollMobileTo('prev')}
                disabled={activeMobileIndex === 0}
                aria-label="Önceki aşama"
                className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-[#C7A56B]/35 bg-[#38251D]/60 text-[#F6F0E5] transition-colors disabled:opacity-35 hover:border-[#C7A56B]"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => scrollMobileTo('next')}
                disabled={activeMobileIndex === COFFEE_JOURNEY_STEPS.length - 1}
                aria-label="Sonraki aşama"
                className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-[#C7A56B]/35 bg-[#38251D]/60 text-[#F6F0E5] transition-colors disabled:opacity-35 hover:border-[#C7A56B]"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div
            ref={sliderRef}
            onScroll={handleMobileScroll}
            className="no-scrollbar -mx-5 flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-2"
          >
            {COFFEE_JOURNEY_STEPS.map((step) => (
              <article
                key={step.id}
                className="w-[86vw] max-w-[360px] shrink-0 snap-start overflow-hidden rounded-[6px] border border-[#C7A56B]/20 bg-[#2C1C14]"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#160E0A]">
                  <SafeImage
                    src={step.image}
                    alt={step.imageAlt}
                    fallbackTitle={step.title}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="p-6">
                  <p className="font-serif text-[0.95rem] tabular-nums text-[#C7A56B]">
                    {step.number} / 05
                  </p>
                  <h3 className="mt-1.5 font-serif text-[1.45rem] font-medium leading-[1.2] text-[#F6F0E5]">
                    {step.title}
                  </h3>
                  <p className="mt-3 text-[0.93rem] leading-[1.68] text-[#F6F0E5]/82">
                    {step.description}
                  </p>
                  <p className="mt-5 border-t border-[#F6F0E5]/12 pt-3.5 text-[0.8rem] font-medium text-[#D9BD8B]/90">
                    {step.detailNote}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Closing Statement & CTAs */}
        <Reveal className="mt-20 border-t border-[#C7A56B]/28 pt-14 text-center sm:mt-24 sm:pt-16">
          <p className="mx-auto max-w-[740px] font-serif text-[clamp(1.6rem,3vw,2.45rem)] font-medium leading-[1.28] text-[#F6F0E5]">
            “Her fincanda özen, her yudumda mutluluk. Kahvenizin keyfini
            Tatlıhane’de çıkarın.”
          </p>

          <div className="mt-9 flex flex-col items-center justify-center gap-3.5 sm:flex-row sm:gap-4">
            <a
              href={BRAND_CONTACT.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[50px] w-full sm:w-auto items-center justify-center gap-2.5 rounded-sm bg-[#C7A56B] px-7 py-3.5 text-[0.94rem] font-semibold text-[#042916] transition-colors duration-200 hover:bg-[#D9BD8B] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F6F0E5] whitespace-nowrap"
            >
              <Instagram className="h-4 w-4" aria-hidden="true" />
              <span>Instagram’da Bizi Takip Edin</span>
            </a>

            <a
              href="#iletisim"
              className="inline-flex min-h-[50px] w-full sm:w-auto items-center justify-center gap-2 rounded-sm border border-[#F6F0E5]/40 bg-[#063B20]/35 px-7 py-3.5 text-[0.94rem] font-medium text-[#F6F0E5] transition-colors duration-200 hover:border-[#C7A56B] hover:bg-[#063B20]/75 hover:text-[#D9BD8B] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C7A56B] whitespace-nowrap"
            >
              <MapPin className="h-4 w-4 text-[#C7A56B]" aria-hidden="true" />
              <span>Bizi Ziyaret Edin</span>
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
