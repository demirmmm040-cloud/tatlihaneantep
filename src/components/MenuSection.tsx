import React, { useMemo, useState } from 'react';
import { ArrowUpRight, ExternalLink } from 'lucide-react';
import {
  BRAND_CONTACT,
  BRAND_IMAGES,
  DESSERT_CATEGORIES,
  DESSERT_ITEMS,
  DessertCategory,
  DessertItem,
} from '../data/tatlihaneData';
import { Reveal } from './Reveal';
import { SafeImage } from './SafeImage';

interface MenuSectionProps {
  onSelectDessert: (dessert: DessertItem) => void;
}

export const MenuSection: React.FC<MenuSectionProps> = ({
  onSelectDessert,
}) => {
  const [activeCategory, setActiveCategory] = useState<DessertCategory>('all');

  const featuredCards = useMemo(() => {
    const dubaiCup = DESSERT_ITEMS.find((d) => d.id === 'dubai-cup')!;
    const fistikliSanSeb = DESSERT_ITEMS.find(
      (d) => d.id === 'fistikli-san-sebastian'
    )!;
    const trilece = DESSERT_ITEMS.find((d) => d.id === 'fistikli-trilece')!;

    return [
      {
        id: 'card-dubai',
        title: dubaiCup.name,
        category: dubaiCup.categoryLabel,
        description: dubaiCup.shortDescription,
        image: BRAND_IMAGES.dubaiCup,
        alt: dubaiCup.imageAlt || dubaiCup.name,
        item: dubaiCup,
      },
      {
        id: 'card-sanseb',
        title: fistikliSanSeb.name,
        category: fistikliSanSeb.categoryLabel,
        description: fistikliSanSeb.shortDescription,
        image: BRAND_IMAGES.sanSebastian,
        alt: fistikliSanSeb.imageAlt || fistikliSanSeb.name,
        item: fistikliSanSeb,
      },
      {
        id: 'card-geleneksel',
        title: 'Geleneksel & Sıcak Seçki',
        category: 'Trileçe · Sufle · Kabak Tatlısı · Ekmek Kadayıfı',
        description:
          'Fıstıklı trileçeden sıcak sufleye, Hatay usulü kabak tatlısından vişneli ekmek kadayıfına uzanan zengin tatlı vitrinimiz.',
        image: BRAND_IMAGES.artisanTable,
        alt: 'Trileçe, sufle, Hatay usulü kabak tatlısı ve vişneli ekmek kadayıfı için temsili masa sunumu',
        item: trilece,
      },
    ];
  }, []);

  const filteredItems = useMemo(() => {
    if (activeCategory === 'all') return DESSERT_ITEMS;
    return DESSERT_ITEMS.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  return (
    <section
      id="lezzetlerimiz"
      className="bg-[#EFE6D6]/70 border-y border-[#38251D]/10 py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
        {/* Section Heading */}
        <Reveal className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div className="max-w-[600px]">
            <p className="text-[0.85rem] font-semibold tracking-[0.06em] text-[#9B7B45]">
              Tatlıhane Vitrini
            </p>
            <h2 className="mt-2.5 font-serif text-[clamp(2rem,3.4vw,3rem)] font-medium leading-[1.12] text-[#063B20]">
              Lezzetlerimiz
            </h2>
            <p className="mt-3.5 text-[1rem] leading-[1.7] text-[#38251D]/85">
              Çikolatalı modern yorumlardan geleneksel dokunuşlara kadar her
              biri özenle hazırlanan seçkimiz. Güncel vitrin ve çeşitler için
              mağazamızı ziyaret edebilirsiniz.
            </p>
          </div>
          <p className="text-[0.82rem] text-[#38251D]/65 md:max-w-[290px] md:text-right">
            Görseller temsili sunum fotoğraflarıdır; gerçek ürün görüntüleri
            değildir.
          </p>
        </Reveal>

        {/* Top 3 Editorial Photo Cards */}
        <div className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-3">
          {featuredCards.map((card, index) => (
            <Reveal key={card.id} delayMs={index * 80} className="h-full">
              <button
                type="button"
                onClick={() => onSelectDessert(card.item)}
                className="group flex h-full w-full flex-col overflow-hidden rounded-[6px] border border-[#38251D]/10 bg-[#FBF8F2] text-left transition-all duration-300 hover:-translate-y-1 hover:border-[#C7A56B]/60 hover:shadow-[0_18px_36px_-22px_rgba(56,37,29,0.28)] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#063B20]"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#38251D]">
                  <SafeImage
                    src={card.image}
                    alt={card.alt}
                    fallbackTitle={card.title}
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                  />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <p className="text-[0.76rem] font-medium text-[#9B7B45]">
                    {card.category}
                  </p>
                  <div className="mt-1.5 flex items-start justify-between gap-3">
                    <h3 className="font-serif text-[1.4rem] font-medium leading-[1.2] text-[#063B20]">
                      {card.title}
                    </h3>
                    <ArrowUpRight
                      className="mt-1 h-4 w-4 shrink-0 text-[#9B7B45] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </div>
                  <p className="mt-2.5 text-[0.93rem] leading-[1.65] text-[#38251D]/82">
                    {card.description}
                  </p>
                </div>
              </button>
            </Reveal>
          ))}
        </div>

        {/* Full Interactive Menu Index (All 10 Items, Zero Prices) */}
        <div className="mt-20">
          <div className="flex flex-col gap-5 border-b border-[#38251D]/15 pb-6 md:flex-row md:items-end md:justify-between">
            <div>
              <h3 className="font-serif text-[1.65rem] font-medium text-[#063B20]">
                Tüm Tatlı Seçkimiz
              </h3>
              <p className="mt-1 text-[0.92rem] text-[#38251D]/72">
                Detay ve eşlikçi önerisi için herhangi bir tatlıya dokunun.
              </p>
            </div>

            {/* Functional Interactive Category Filter Tabs */}
            <div
              role="tablist"
              aria-label="Tatlı kategorileri"
              className="flex flex-wrap items-center gap-1.5"
            >
              {DESSERT_CATEGORIES.map((tab) => {
                const isActive = activeCategory === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveCategory(tab.id)}
                    className={`min-h-[40px] rounded-sm px-4 py-2 text-[0.84rem] font-medium transition-colors duration-200 cursor-pointer whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-[#063B20] ${
                      isActive
                        ? 'bg-[#063B20] text-[#F6F0E5]'
                        : 'bg-[#FBF8F2]/80 text-[#38251D] hover:bg-[#FBF8F2] hover:text-[#063B20]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-x-10 gap-y-2 md:grid-cols-2">
            {filteredItems.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectDessert(item)}
                className="group flex w-full items-start gap-5 border-b border-[#38251D]/12 py-5 text-left transition-colors duration-200 hover:border-[#C7A56B] cursor-pointer focus:outline-none focus-visible:bg-[#FBF8F2]/80 rounded-xs"
              >
                <span className="mt-0.5 font-serif text-[1.1rem] tabular-nums text-[#9B7B45] shrink-0">
                  {item.orderNumber}.
                </span>

                <div className="flex-1 min-w-0">
                  <div className="flex items-baseline justify-between gap-3">
                    <h4 className="font-serif text-[1.28rem] font-medium text-[#063B20] transition-colors group-hover:text-[#0C502D]">
                      {item.name}
                    </h4>
                    <span className="text-[0.78rem] font-medium text-[#9B7B45] whitespace-nowrap shrink-0">
                      {item.categoryLabel}
                    </span>
                  </div>
                  <p className="mt-1.5 text-[0.92rem] leading-[1.6] text-[#38251D]/80">
                    {item.shortDescription}
                  </p>
                </div>

                <ArrowUpRight
                  className="mt-1 h-4 w-4 shrink-0 text-[#38251D]/35 transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#063B20]"
                  aria-hidden="true"
                />
              </button>
            ))}
          </div>

          {/* Online QR Menu Callout */}
          <Reveal className="mt-12 flex flex-col items-start justify-between gap-6 rounded-[6px] border border-[#C7A56B]/40 bg-[#063B20] px-6 py-7 text-[#F6F0E5] sm:flex-row sm:items-center sm:px-9 sm:py-8">
            <div className="max-w-[540px]">
              <p className="text-[0.8rem] font-semibold tracking-[0.06em] text-[#C7A56B]">
                Güncel Fiyat ve Çeşitler
              </p>
              <h3 className="mt-1 font-serif text-[1.55rem] font-medium leading-tight text-[#F6F0E5]">
                Online QR Menümüzü Görüntüleyin
              </h3>
              <p className="mt-1.5 text-[0.92rem] leading-[1.6] text-[#F6F0E5]/80">
                Güncel ürün listemizi ve fiyat bilgilerimizi doğrudan mevcut QR
                menümüz üzerinden inceleyebilirsiniz.
              </p>
            </div>
            <a
              href={BRAND_CONTACT.onlineMenuUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[50px] items-center justify-center gap-2.5 rounded-sm bg-[#C7A56B] px-7 py-3.5 text-[0.94rem] font-semibold text-[#042916] transition-colors duration-200 hover:bg-[#D9BD8B] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F6F0E5] whitespace-nowrap shrink-0"
            >
              <span>Tüm Menüyü Gör</span>
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
};
