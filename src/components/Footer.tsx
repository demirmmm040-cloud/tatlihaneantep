import React from 'react';
import { ExternalLink, Instagram, MapPin, Phone } from 'lucide-react';
import { BRAND_CONTACT } from '../data/tatlihaneData';
import { TatlihaneLogo } from './TatlihaneLogo';

const FOOTER_LINKS = [
  { href: '#ana-sayfa', label: 'Ana Sayfa' },
  { href: '#hakkimizda', label: 'Hakkımızda' },
  { href: '#lezzetlerimiz', label: 'Lezzetlerimiz' },
  { href: '#yorumlar', label: 'Müşteri Yorumları' },
  { href: '#iletisim', label: 'İletişim' },
];

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#063B20] text-[#F6F0E5] border-t border-[#C7A56B]/25">
      <div className="mx-auto max-w-[1280px] px-5 pb-10 pt-16 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 gap-10 pb-12 md:grid-cols-12 md:gap-8">
          {/* Brand */}
          <div className="md:col-span-5">
            <a href="#ana-sayfa" aria-label="Tatlıhane Ana Sayfa">
              <TatlihaneLogo variant="light" />
            </a>
            <p className="mt-5 max-w-[360px] text-[0.94rem] leading-[1.7] text-[#F6F0E5]/78">
              Gaziantep’te alışılmış tatların ötesinde, imza lezzetimiz Pakize
              ve özenle hazırlanan tatlılarımızla keyifli molaların adresi.
            </p>
          </div>

          {/* Navigation */}
          <div className="md:col-span-3">
            <h3 className="font-serif text-[1.08rem] font-medium text-[#C7A56B]">
              Sayfalar
            </h3>
            <ul className="mt-4 space-y-2.5">
              {FOOTER_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-[0.92rem] text-[#F6F0E5]/82 transition-colors hover:text-[#D9BD8B]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href={BRAND_CONTACT.onlineMenuUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[0.92rem] font-semibold text-[#D9BD8B] transition-colors hover:text-[#F6F0E5]"
                >
                  <span>Online Menü</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="md:col-span-4">
            <h3 className="font-serif text-[1.08rem] font-medium text-[#C7A56B]">
              İletişim
            </h3>
            <ul className="mt-4 space-y-3.5 text-[0.92rem] text-[#F6F0E5]/82">
              <li className="flex items-start gap-3">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#C7A56B]"
                  aria-hidden="true"
                />
                <a
                  href={BRAND_CONTACT.mapsDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="leading-[1.55] transition-colors hover:text-[#D9BD8B]"
                >
                  {BRAND_CONTACT.address}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Phone
                  className="h-4 w-4 shrink-0 text-[#C7A56B]"
                  aria-hidden="true"
                />
                <a
                  href={BRAND_CONTACT.phoneHref}
                  className="tabular-nums transition-colors hover:text-[#D9BD8B]"
                >
                  {BRAND_CONTACT.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Instagram
                  className="h-4 w-4 shrink-0 text-[#C7A56B]"
                  aria-hidden="true"
                />
                <a
                  href={BRAND_CONTACT.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-[#D9BD8B]"
                >
                  {BRAND_CONTACT.instagramHandle}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="flex flex-col gap-3 border-t border-[#F6F0E5]/12 pt-7 text-[0.84rem] text-[#F6F0E5]/65 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Tatlıhane. Tüm hakları saklıdır.</p>
          <p>Değirmiçem, Şehitkamil / Gaziantep</p>
        </div>
      </div>
    </footer>
  );
};
