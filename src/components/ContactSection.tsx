import React from 'react';
import { Instagram, MapPin, Navigation, Phone } from 'lucide-react';
import { BRAND_CONTACT } from '../data/tatlihaneData';
import { Reveal } from './Reveal';

export const ContactSection: React.FC = () => {
  return (
    <section
      id="iletisim"
      className="bg-[#F6F0E5] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Contact Details */}
          <Reveal className="flex flex-col justify-center lg:col-span-6">
            <p className="text-[0.85rem] font-semibold tracking-[0.06em] text-[#9B7B45]">
              Konum &amp; İletişim
            </p>
            <h2 className="mt-3 font-serif text-[clamp(2rem,3.4vw,3rem)] font-medium leading-[1.15] text-[#063B20]">
              Bir Tatlı Molasına Bekleriz.
            </h2>
            <p className="mt-4 max-w-[500px] text-[1.02rem] leading-[1.72] text-[#38251D]/85">
              İmza lezzetimiz Pakize ve zengin tatlı çeşitlerimizi tatmak için
              Değirmiçem’deki şubemize uğrayabilirsiniz.
            </p>

            <div className="mt-9 divide-y divide-[#38251D]/12 border-y border-[#38251D]/12">
              <div className="flex items-start gap-4 py-5">
                <MapPin
                  className="mt-1 h-5 w-5 shrink-0 text-[#9B7B45]"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-[0.8rem] font-semibold text-[#9B7B45]">
                    Adres
                  </p>
                  <p className="mt-1 text-[0.98rem] leading-[1.6] text-[#231610]">
                    {BRAND_CONTACT.address}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 py-5">
                <Phone
                  className="mt-1 h-5 w-5 shrink-0 text-[#9B7B45]"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-[0.8rem] font-semibold text-[#9B7B45]">
                    Telefon
                  </p>
                  <a
                    href={BRAND_CONTACT.phoneHref}
                    className="mt-1 inline-block text-[1.05rem] font-semibold tabular-nums text-[#063B20] underline decoration-[#C7A56B]/60 underline-offset-4 transition-colors hover:text-[#0C502D]"
                  >
                    {BRAND_CONTACT.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4 py-5">
                <Instagram
                  className="mt-1 h-5 w-5 shrink-0 text-[#9B7B45]"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-[0.8rem] font-semibold text-[#9B7B45]">
                    Instagram
                  </p>
                  <a
                    href={BRAND_CONTACT.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 inline-block text-[0.98rem] font-medium text-[#063B20] underline decoration-[#C7A56B]/60 underline-offset-4 transition-colors hover:text-[#0C502D]"
                  >
                    {BRAND_CONTACT.instagramHandle}
                  </a>
                </div>
              </div>
            </div>

            <div className="mt-9 flex flex-col gap-3.5 sm:flex-row sm:items-center">
              <a
                href={BRAND_CONTACT.mapsDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[50px] items-center justify-center gap-2.5 rounded-sm bg-[#063B20] px-7 py-3 text-[0.94rem] font-semibold text-[#F6F0E5] transition-colors duration-200 hover:bg-[#0C502D] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C7A56B] whitespace-nowrap"
              >
                <Navigation className="h-4 w-4 text-[#C7A56B]" aria-hidden="true" />
                <span>Google Maps ile Yol Tarifi Al</span>
              </a>

              <a
                href={BRAND_CONTACT.phoneHref}
                className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-sm border border-[#38251D]/25 px-7 py-3 text-[0.94rem] font-medium text-[#063B20] transition-colors duration-200 hover:border-[#063B20] hover:bg-[#EFE6D6] whitespace-nowrap"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                <span>Hemen Ara</span>
              </a>
            </div>
          </Reveal>

          {/* Architectural Stylized Map Invitation Card */}
          <Reveal delayMs={120} className="lg:col-span-6">
            <a
              href={BRAND_CONTACT.mapsDirectionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Tatlıhane konumunu Google Maps'te aç ve yol tarifi al"
              className="group relative flex h-full min-h-[340px] w-full flex-col justify-between overflow-hidden rounded-[6px] bg-[#063B20] p-8 sm:p-10 text-[#F6F0E5] transition-transform duration-300 hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C7A56B]"
            >
              {/* Subtle architectural street grid SVG motif */}
              <svg
                aria-hidden="true"
                viewBox="0 0 600 460"
                className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.16]"
                preserveAspectRatio="xMidYMid slice"
              >
                <path
                  d="M0 120 L600 90 M0 230 L600 205 M0 340 L600 320 M140 0 L170 460 M300 0 L315 460 M450 0 L420 460"
                  stroke="#C7A56B"
                  strokeWidth="1.4"
                  fill="none"
                />
                <path
                  d="M60 0 L40 460 M220 0 L240 460 M375 0 L370 460 M525 0 L505 460 M0 55 L600 35 M0 175 L600 150 M0 285 L600 265 M0 395 L600 380"
                  stroke="#F6F0E5"
                  strokeWidth="0.7"
                  fill="none"
                />
                <path
                  d="M110 280 Q 290 190, 480 140"
                  stroke="#D9BD8B"
                  strokeWidth="2.4"
                  strokeDasharray="6 6"
                  fill="none"
                />
                <circle
                  cx="306"
                  cy="214"
                  r="46"
                  stroke="#C7A56B"
                  strokeWidth="1"
                  fill="none"
                />
                <circle
                  cx="306"
                  cy="214"
                  r="20"
                  stroke="#D9BD8B"
                  strokeWidth="1.2"
                  fill="rgba(199,165,107,0.16)"
                />
                <circle cx="306" cy="214" r="6" fill="#C7A56B" />
              </svg>

              <div className="relative z-10 flex items-center justify-between gap-4">
                <span className="text-[0.82rem] font-semibold tracking-[0.06em] text-[#C7A56B]">
                  Şehitkamil · Gaziantep
                </span>
                <span className="text-[0.8rem] text-[#F6F0E5]/75">
                  Değirmiçem Mahallesi
                </span>
              </div>

              <div className="relative z-10 my-8 flex items-center gap-4">
                <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-sm border border-[#C7A56B]/60 bg-[#042916]/85 text-[#C7A56B]">
                  <MapPin className="h-6 w-6" aria-hidden="true" />
                </span>
                <div>
                  <p className="font-serif text-[1.65rem] leading-tight text-[#F6F0E5]">
                    Tatlıhane
                  </p>
                  <p className="mt-1 text-[0.9rem] text-[#F6F0E5]/80">
                    Mehmet Emin Kılıçkale Cd., 27090
                  </p>
                </div>
              </div>

              <div className="relative z-10 flex items-center justify-between border-t border-[#F6F0E5]/15 pt-5 text-[0.9rem]">
                <span className="font-medium text-[#D9BD8B] transition-colors group-hover:text-[#F6F0E5]">
                  Haritada Aç &amp; Yol Tarifi Al
                </span>
                <Navigation
                  className="h-4 w-4 text-[#C7A56B] transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </div>
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
};
