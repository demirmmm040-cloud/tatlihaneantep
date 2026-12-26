import React, { useEffect, useState } from 'react';
import { ExternalLink, Menu, X } from 'lucide-react';
import { BRAND_CONTACT } from '../data/tatlihaneData';
import { TatlihaneLogo } from './TatlihaneLogo';

const NAV_LINKS = [
  { href: '#ana-sayfa', label: 'Ana Sayfa' },
  { href: '#hakkimizda', label: 'Hakkımızda' },
  { href: '#lezzetlerimiz', label: 'Lezzetlerimiz' },
  { href: '#yorumlar', label: 'Müşteri Yorumları' },
  { href: '#iletisim', label: 'İletişim' },
];

export const Header: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled || mobileOpen
          ? 'bg-[#063B20]/96 backdrop-blur-md border-b border-[#C7A56B]/25 shadow-[0_10px_30px_-15px_rgba(4,41,22,0.45)]'
          : 'bg-gradient-to-b from-[#042916]/85 via-[#042916]/45 to-transparent border-b border-transparent'
      }`}
    >
      <div className="mx-auto flex h-[74px] max-w-[1280px] items-center justify-between gap-4 xl:gap-8 px-5 sm:px-8 lg:px-6 xl:px-10">
        {/* Zone 1: Brand mark */}
        <a
          href="#ana-sayfa"
          className="focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C7A56B] rounded-sm whitespace-nowrap shrink-0"
          aria-label="Tatlıhane Ana Sayfa"
          onClick={() => setMobileOpen(false)}
        >
          <TatlihaneLogo variant="light" />
        </a>

        {/* Zone 2: Clean single-line navigation links */}
        <nav
          aria-label="Ana menü"
          className="hidden lg:flex items-center gap-4 xl:gap-7"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="group relative py-1 text-[0.87rem] xl:text-[0.9rem] font-medium text-[#F6F0E5]/90 hover:text-[#F6F0E5] transition-colors whitespace-nowrap shrink-0 focus:outline-none focus-visible:text-[#D9BD8B]"
            >
              {link.label}
              <span
                aria-hidden="true"
                className="absolute bottom-0 left-0 h-[1px] w-0 bg-[#C7A56B] transition-all duration-200 group-hover:w-full"
              />
            </a>
          ))}
          <a
            href={BRAND_CONTACT.onlineMenuUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-sm border border-[#C7A56B]/65 bg-[#C7A56B]/12 px-3 py-1.5 text-[0.84rem] font-semibold tracking-[0.04em] text-[#D9BD8B] transition-colors duration-200 hover:border-[#D9BD8B] hover:bg-[#C7A56B]/22 hover:text-[#F6F0E5] whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C7A56B]"
          >
            <span>MENÜ</span>
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </nav>

        {/* Zone 3: Single primary action */}
        <div className="hidden lg:flex items-center shrink-0">
          <a
            href="#iletisim"
            className="inline-flex items-center justify-center rounded-sm border border-[#C7A56B] bg-[#C7A56B] px-5 py-2.5 text-[0.875rem] font-semibold text-[#042916] transition-colors duration-200 hover:bg-[#D9BD8B] hover:border-[#D9BD8B] whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F6F0E5]"
          >
            Bizi Ziyaret Et
          </a>
        </div>

        {/* Mobile Menu Trigger */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav"
          aria-label={mobileOpen ? 'Menüyü kapat' : 'Menüyü aç'}
          className="inline-flex lg:hidden h-11 w-11 items-center justify-center rounded-sm border border-[#C7A56B]/40 text-[#F6F0E5] transition-colors hover:bg-[#0C502D] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C7A56B] shrink-0"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Dropdown Navigation */}
      {mobileOpen && (
        <nav
          id="mobile-nav"
          aria-label="Mobil menü"
          className="lg:hidden border-t border-[#C7A56B]/20 bg-[#063B20] px-5 pb-6 pt-4 sm:px-8"
        >
          <div className="flex flex-col divide-y divide-[#F6F0E5]/10">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[48px] items-center text-[1rem] font-medium text-[#F6F0E5]/95 transition-colors hover:text-[#D9BD8B]"
              >
                {link.label}
              </a>
            ))}
          </div>
          <div className="mt-5 flex flex-col gap-3">
            <a
              href={BRAND_CONTACT.onlineMenuUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-sm border border-[#C7A56B] bg-[#C7A56B]/15 px-6 py-3 text-[0.95rem] font-semibold tracking-[0.04em] text-[#D9BD8B] transition-colors hover:bg-[#C7A56B]/25 hover:text-[#F6F0E5]"
            >
              <span>MENÜ</span>
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href="#iletisim"
              onClick={() => setMobileOpen(false)}
              className="inline-flex min-h-[48px] w-full items-center justify-center rounded-sm bg-[#C7A56B] px-6 py-3 text-[0.95rem] font-semibold text-[#042916] transition-colors hover:bg-[#D9BD8B]"
            >
              Bizi Ziyaret Et
            </a>
          </div>
        </nav>
      )}
    </header>
  );
};
