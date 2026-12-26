import React, { useEffect } from 'react';
import { ExternalLink, MapPin, X } from 'lucide-react';
import { BRAND_CONTACT, DessertItem } from '../data/tatlihaneData';
import { SafeImage } from './SafeImage';

interface DessertModalProps {
  dessert: DessertItem | null;
  onClose: () => void;
}

export const DessertModal: React.FC<DessertModalProps> = ({
  dessert,
  onClose,
}) => {
  useEffect(() => {
    if (!dessert) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [dessert, onClose]);

  if (!dessert) return null;

  return (
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center bg-[#042916]/72 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="dessert-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-[680px] overflow-hidden rounded-[6px] bg-[#FBF8F2] shadow-2xl border border-[#C7A56B]/30"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Kapat"
          className="absolute right-4 top-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-sm bg-[#042916]/80 text-[#F6F0E5] transition-colors hover:bg-[#063B20] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C7A56B]"
        >
          <X className="h-5 w-5" />
        </button>

        {dessert.image ? (
          <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#063B20]">
            <SafeImage
              src={dessert.image}
              alt={dessert.imageAlt || dessert.name}
              fallbackTitle={dessert.name}
              objectPosition={dessert.imageObjectPosition}
              className="h-full w-full object-cover"
            />
          </div>
        ) : (
          <div className="bg-[#063B20] px-7 py-8 text-[#F6F0E5]">
            <p className="text-[0.8rem] font-semibold tracking-[0.06em] text-[#C7A56B]">
              {dessert.orderNumber}. {dessert.categoryLabel}
            </p>
            <h3
              id="dessert-modal-title"
              className="mt-1.5 font-serif text-[2rem] font-medium leading-tight"
            >
              {dessert.name}
            </h3>
          </div>
        )}

        <div className="p-6 sm:p-8">
          {dessert.image && (
            <>
              <p className="text-[0.8rem] font-semibold tracking-[0.06em] text-[#9B7B45]">
                {dessert.orderNumber}. {dessert.categoryLabel}
              </p>
              <h3
                id="dessert-modal-title"
                className="mt-1 font-serif text-[1.9rem] font-medium leading-tight text-[#063B20]"
              >
                {dessert.name}
              </h3>
            </>
          )}

          <p className="mt-4 text-[0.98rem] leading-[1.72] text-[#38251D]/88">
            {dessert.detailedDescription}
          </p>

          <dl className="mt-6 divide-y divide-[#38251D]/12 border-y border-[#38251D]/12 text-[0.9rem]">
            <div className="flex flex-col gap-1 py-3 sm:flex-row sm:items-center sm:justify-between">
              <dt className="text-[#38251D]/65">Öne Çıkan Notalar</dt>
              <dd className="font-medium text-[#231610] sm:text-right">
                {dessert.flavorNotes.join(' · ')}
              </dd>
            </div>
            <div className="flex flex-col gap-1 py-3 sm:flex-row sm:items-center sm:justify-between">
              <dt className="text-[#38251D]/65">Eşlikçi Önerisi</dt>
              <dd className="font-medium text-[#231610] sm:text-right">
                {dessert.pairing}
              </dd>
            </div>
          </dl>

          {dessert.image && (
            <p className="mt-3 text-[0.76rem] text-[#38251D]/55">
              Görsel temsili sunumdur. Güncel vitrin ve çeşit bilgisi için
              mağazamızdan veya telefonla bilgi alabilirsiniz.
            </p>
          )}

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <a
              href="#iletisim"
              onClick={onClose}
              className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-sm bg-[#063B20] px-6 py-2.5 text-[0.9rem] font-semibold text-[#F6F0E5] transition-colors hover:bg-[#0C502D]"
            >
              <MapPin className="h-4 w-4 text-[#C7A56B]" aria-hidden="true" />
              <span>Mağazamızda Deneyin</span>
            </a>
            <a
              href={BRAND_CONTACT.onlineMenuUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-sm border border-[#C7A56B] px-5 py-2.5 text-[0.9rem] font-semibold text-[#063B20] transition-colors hover:bg-[#EFE6D6]"
            >
              <span>Güncel Menü &amp; Fiyatlar</span>
              <ExternalLink className="h-4 w-4 text-[#9B7B45]" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
