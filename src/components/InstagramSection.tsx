import React from 'react';
import { ExternalLink, Instagram } from 'lucide-react';
import { BRAND_CONTACT, INSTAGRAM_GALLERY } from '../data/tatlihaneData';
import { Reveal } from './Reveal';
import { SafeImage } from './SafeImage';

export const InstagramSection: React.FC = () => {
  return (
    <section
      id="galeri"
      className="bg-[#EFE6D6]/75 border-y border-[#38251D]/10 py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
        <Reveal className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-[0.85rem] font-semibold tracking-[0.06em] text-[#9B7B45]">
              {BRAND_CONTACT.instagramHandle}
            </p>
            <h2 className="mt-2.5 font-serif text-[clamp(2rem,3.4vw,3rem)] font-medium leading-[1.15] text-[#063B20]">
              Tatlıhane’den Kareler
            </h2>
            <p className="mt-3 max-w-[540px] text-[0.98rem] leading-[1.7] text-[#38251D]/82">
              Güncel vitrin çeşitlerimizi ve gerçek tatlı paylaşımlarımızı
              Instagram hesabımızdan keşfedebilirsiniz.
            </p>
          </div>

          <a
            href={BRAND_CONTACT.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-sm bg-[#063B20] px-6 py-3 text-[0.9rem] font-semibold text-[#F6F0E5] transition-colors duration-200 hover:bg-[#0C502D] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C7A56B] whitespace-nowrap self-start md:self-auto"
          >
            <Instagram className="h-4 w-4 text-[#C7A56B]" aria-hidden="true" />
            <span>Instagram’da Bizi Takip Et</span>
          </a>
        </Reveal>

        {/* 6-Visual Editorial Mosaic */}
        <div className="mt-10 grid grid-cols-2 gap-3.5 sm:gap-5 md:grid-cols-3">
          {INSTAGRAM_GALLERY.map((frame, index) => (
            <Reveal key={frame.id} delayMs={index * 55}>
              <a
                href={BRAND_CONTACT.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative block aspect-[4/3] overflow-hidden rounded-[6px] bg-[#38251D] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#063B20]"
                aria-label={`${frame.title} — Instagram'da görüntüle`}
              >
                <SafeImage
                  src={frame.image}
                  alt={frame.alt}
                  fallbackTitle={frame.title}
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                />
                <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-[#042916]/85 via-[#042916]/25 to-transparent p-4 opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
                  <div className="flex items-center justify-between gap-2 text-[#F6F0E5]">
                    <span className="font-serif text-[1.02rem] leading-tight">
                      {frame.title}
                    </span>
                    <ExternalLink
                      className="h-4 w-4 shrink-0 text-[#C7A56B]"
                      aria-hidden="true"
                    />
                  </div>
                </div>
              </a>
            </Reveal>
          ))}
        </div>

        <p className="mt-5 text-[0.78rem] text-[#38251D]/65">
          Bu galerideki kareler marka estetiğini yansıtan temsili görsellerdir;
          gerçek Instagram gönderisi değildir. Güncel paylaşımlar için{' '}
          <a
            href={BRAND_CONTACT.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium underline decoration-[#C7A56B] underline-offset-2 hover:text-[#063B20]"
          >
            instagram.com/gaziantep_tatlihane
          </a>{' '}
          sayfamızı ziyaret edin.
        </p>
      </div>
    </section>
  );
};
