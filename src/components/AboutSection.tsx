import React from 'react';
import { BRAND_IMAGES } from '../data/tatlihaneData';
import { Reveal } from './Reveal';
import { SafeImage } from './SafeImage';

const BRAND_PILLARS = [
  {
    number: '01',
    title: 'Kendine Özgü Reçeteler',
    description:
      'İmza tatlımız Pakize başta olmak üzere, her lezzette Tatlıhane’ye özgü denge ve dokuyu ön planda tutuyoruz.',
  },
  {
    number: '02',
    title: 'Tazelik ve Kıvam',
    description:
      'Çikolatalı yorumlardan geleneksel tatlılara kadar her tabakta taze hazırlık ve ideal kıvam standarttır.',
  },
  {
    number: '03',
    title: 'Samimi Tatlı Molası',
    description:
      'Şehitkamil’de güler yüzlü hizmetle, sevdiklerinizle keyifli vakit geçirebileceğiniz bir buluşma noktası.',
  },
];

export const AboutSection: React.FC = () => {
  return (
    <section
      id="hakkimizda"
      className="bg-[#063B20] py-20 sm:py-24 lg:py-28 text-[#F6F0E5]"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 items-stretch gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Text Side */}
          <Reveal className="flex flex-col justify-center lg:col-span-5">
            <p className="text-[0.85rem] font-semibold tracking-[0.06em] text-[#C7A56B]">
              Tatlıhane Hakkında
            </p>
            <h2 className="mt-3 font-serif text-[clamp(2rem,3.4vw,3rem)] font-medium leading-[1.15] text-[#F6F0E5]">
              Gaziantep’te Tatlıya Farklı Bir Yorum.
            </h2>
            <p className="mt-6 text-[1.03rem] leading-[1.78] text-[#F6F0E5]/86">
              Tatlıhane, alışılmış tatların ötesinde farklı lezzetler arayan
              tatlı severleri bir araya getiriyor. Kendine özgü tatlıları,
              çikolatalı lezzetleri ve zengin tatlı seçenekleriyle misafirlerine
              keyifli bir mola sunuyor.
            </p>

            <div className="mt-10 grid grid-cols-1 gap-6 border-t border-[#F6F0E5]/15 pt-8 sm:grid-cols-1">
              {BRAND_PILLARS.map((pillar) => (
                <div key={pillar.number} className="flex items-start gap-4">
                  <span className="font-serif text-[1.1rem] tabular-nums text-[#C7A56B] shrink-0 mt-0.5">
                    {pillar.number}.
                  </span>
                  <div>
                    <h3 className="font-sans text-[0.98rem] font-semibold text-[#F6F0E5]">
                      {pillar.title}
                    </h3>
                    <p className="mt-1 text-[0.9rem] leading-[1.6] text-[#F6F0E5]/76">
                      {pillar.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>

          {/* Interior Atmosphere Image Side */}
          <Reveal delayMs={120} className="flex flex-col lg:col-span-7">
            <div className="group relative flex-1 overflow-hidden rounded-[6px] min-h-[340px] sm:min-h-[460px] bg-[#042916]">
              <SafeImage
                src={BRAND_IMAGES.interior}
                alt="Tatlıhane atmosferinden ilham alan temsili butik tatlı kafe iç mekân görseli"
                fallbackTitle="Tatlıhane Atmosferi"
                className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-[#C7A56B]/20"
              />
            </div>
            <p className="mt-3 text-[0.78rem] text-[#F6F0E5]/60">
              Temsili mekân atmosferi görselidir. Gerçek mekân karelerimiz için{' '}
              <a
                href="https://www.instagram.com/gaziantep_tatlihane/"
                target="_blank"
                rel="noopener noreferrer"
                className="underline decoration-[#C7A56B]/70 underline-offset-2 hover:text-[#D9BD8B]"
              >
                Instagram hesabımızı
              </a>{' '}
              inceleyebilirsiniz.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
};
