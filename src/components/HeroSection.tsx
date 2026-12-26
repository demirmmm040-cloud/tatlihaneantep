import React from 'react';
import { ArrowDownRight, ExternalLink, MapPin, Star } from 'lucide-react';
import { BRAND_CONTACT, BRAND_IMAGES } from '../data/tatlihaneData';
import { SafeImage } from './SafeImage';

export const HeroSection: React.FC = () => {
  return (
    <section
      id="ana-sayfa"
      className="relative flex min-h-[88vh] lg:min-h-[92vh] w-full items-center overflow-hidden bg-[#042916]"
    >
      {/* Full-bleed Hero Photography */}
      <div className="absolute inset-0">
        <SafeImage
          src={BRAND_IMAGES.hero}
          alt="Sıcak akışkan çikolatalı ve Antep fıstıklı temsili tatlı sunumu"
          loading="eager"
          fallbackTitle="Tatlıhane Gaziantep"
          className="h-full w-full object-cover object-[72%_center]"
        />
        {/* Measured contrast scrim ensuring WCAG AA readability on left & bottom */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#042916]/94 via-[#063B20]/76 to-[#042916]/25"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#042916]/85 via-transparent to-[#042916]/40"
        />
      </div>

      {/* Content */}
      <div className="relative z-10 mx-auto w-full max-w-[1280px] px-5 pb-16 pt-32 sm:px-8 lg:px-10 lg:pb-24 lg:pt-36">
        <div className="max-w-[660px]">
          <p className="hero-enter mb-5 flex items-center gap-2.5 text-[0.875rem] font-medium tracking-[0.06em] text-[#D9BD8B]">
            <MapPin className="h-4 w-4 text-[#C7A56B]" aria-hidden="true" />
            <span>Şehitkamil, Gaziantep</span>
            <span aria-hidden="true" className="text-[#C7A56B]/50">
              ·
            </span>
            <span>Butik Tatlı Deneyimi</span>
          </p>

          <h1 className="hero-enter-delay-1 font-serif text-[clamp(2.45rem,5vw,4.35rem)] font-medium leading-[1.09] tracking-[-0.015em] text-[#F6F0E5]">
            Her Tatlı Bir Hikâye, Her Lokma Bir Mutluluk.
          </h1>

          <p className="hero-enter-delay-2 mt-6 max-w-[540px] text-[1.05rem] leading-[1.7] text-[#F6F0E5]/88 sm:text-[1.125rem]">
            Gaziantep’te tatlı keyfinin farklı bir hali. Kendine özgü
            lezzetlerimizle tatlı molanı unutulmaz kıl.
          </p>

          <div className="hero-enter-delay-3 mt-10 flex flex-col gap-3.5 sm:flex-row sm:items-center sm:gap-4">
            <a
              href="#lezzetlerimiz"
              className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-sm bg-[#C7A56B] px-7 py-3.5 text-[0.95rem] font-semibold text-[#042916] transition-all duration-200 hover:bg-[#D9BD8B] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F6F0E5] whitespace-nowrap"
            >
              <span>Lezzetlerimizi Keşfet</span>
              <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <a
              href={BRAND_CONTACT.onlineMenuUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-sm border border-[#C7A56B]/75 bg-[#042916]/45 px-7 py-3.5 text-[0.95rem] font-semibold text-[#F6F0E5] backdrop-blur-xs transition-all duration-200 hover:border-[#D9BD8B] hover:bg-[#063B20]/85 hover:text-[#D9BD8B] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C7A56B] whitespace-nowrap"
            >
              <span>Menüyü İncele</span>
              <ExternalLink className="h-4 w-4 text-[#C7A56B]" aria-hidden="true" />
            </a>
          </div>

          {/* Subtle Social Proof Line */}
          <div className="hero-enter-delay-3 mt-12 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-[#F6F0E5]/15 pt-6 text-[0.875rem] text-[#F6F0E5]/82">
            <a
              href="#yorumlar"
              className="inline-flex items-center gap-2 transition-colors hover:text-[#D9BD8B]"
            >
              <Star
                className="h-4 w-4 fill-[#C7A56B] text-[#C7A56B]"
                aria-hidden="true"
              />
              <span className="font-semibold tabular-nums text-[#F6F0E5]">
                {BRAND_CONTACT.googleRating}
              </span>
              <span>Google değerlendirmesi</span>
              <span aria-hidden="true" className="text-[#C7A56B]/60">
                ·
              </span>
              <span className="tabular-nums">{BRAND_CONTACT.googleReviewCount}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
