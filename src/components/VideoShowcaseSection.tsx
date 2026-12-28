import React, { useRef, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Instagram,
  Pause,
  Play,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { BRAND_CONTACT } from '../data/tatlihaneData';
import { Reveal } from './Reveal';

interface ReelVideoItem {
  id: string;
  src: string;
  title: string;
  caption: string;
  ariaLabel: string;
}

const SHOWCASE_VIDEOS: ReelVideoItem[] = [
  {
    id: 'pazar-kahvesi',
    src: '/assets/aistudio/G_zel_pazar_kahvesi...____Sevdi_iniz_insanlar_sars_n__evrenizi___pakizetatlihaneaitbirtatlidir___72aab6fb.mp4',
    title: 'Güzel Pazar Kahvesi',
    caption: 'Tatlıhane’de sıcak kahve ve keyifli sohbet molası.',
    ariaLabel: 'Tatlıhane pazar kahvesi videosu',
  },
  {
    id: 'pakize-san-sebastian',
    src: '/assets/aistudio/Pakize_Sansebestian..______Bol__ikolata.._sansebastiancheesecake__pakizetatlihaneaitbirtatlidir__166d518e.mp4',
    title: 'Pakize & San Sebastian',
    caption: 'Bol çikolatalı Pakize ve çilekli San Sebastian sunumu.',
    ariaLabel: 'Pakize ve San Sebastian tatlı videosu',
  },
  {
    id: 'cikolata-molasi',
    src: '/assets/aistudio/Gaziantep__ikolata_molas__b_yle_olur..______Pakize___Asuma_..Her_ka__kta_Bel_ika___kolatas__ve_t_28eef4bc.mp4',
    title: 'Gaziantep Çikolata Molası',
    caption: 'Taze çilekler, Antep fıstığı ve çikolata eşliğinde Pakize.',
    ariaLabel: 'Gaziantep Tatlıhane çikolata molası videosu',
  },
];

export const VideoShowcaseSection: React.FC = () => {
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);
  const sliderRef = useRef<HTMLDivElement>(null);
  const [pausedMap, setPausedMap] = useState<Record<string, boolean>>({});
  const [unmutedId, setUnmutedId] = useState<string | null>(null);
  const [activeMobileIndex, setActiveMobileIndex] = useState(0);

  const togglePlay = (item: ReelVideoItem, index: number) => {
    const video = videoRefs.current[index];
    if (!video) return;

    if (video.paused) {
      video.play().catch(() => {
        // Ignore autoplay rejection gracefully
      });
      setPausedMap((prev) => ({ ...prev, [item.id]: false }));
    } else {
      video.pause();
      setPausedMap((prev) => ({ ...prev, [item.id]: true }));
    }
  };

  const toggleMute = (
    item: ReelVideoItem,
    index: number,
    e: React.MouseEvent
  ) => {
    e.stopPropagation();
    const targetVideo = videoRefs.current[index];
    if (!targetVideo) return;

    const willUnmute = unmutedId !== item.id;

    videoRefs.current.forEach((vid, i) => {
      if (!vid) return;
      if (i === index && willUnmute) {
        vid.muted = false;
        if (vid.paused) {
          vid.play().catch(() => {});
          setPausedMap((prev) => ({ ...prev, [item.id]: false }));
        }
      } else {
        vid.muted = true;
      }
    });

    setUnmutedId(willUnmute ? item.id : null);
  };

  const handleMobileScroll = () => {
    const el = sliderRef.current;
    if (!el || !el.firstElementChild) return;
    const cardWidth = (el.firstElementChild as HTMLElement).offsetWidth + 16;
    const nextIdx = Math.round(el.scrollLeft / cardWidth);
    setActiveMobileIndex(
      Math.max(0, Math.min(SHOWCASE_VIDEOS.length - 1, nextIdx))
    );
  };

  const scrollMobileTo = (direction: 'prev' | 'next') => {
    const el = sliderRef.current;
    if (!el) return;
    const nextIdx =
      direction === 'next'
        ? Math.min(SHOWCASE_VIDEOS.length - 1, activeMobileIndex + 1)
        : Math.max(0, activeMobileIndex - 1);
    const card = el.children[nextIdx] as HTMLElement | undefined;
    if (card) {
      el.scrollTo({ left: card.offsetLeft - 20, behavior: 'smooth' });
    }
    setActiveMobileIndex(nextIdx);
  };

  return (
    <section
      id="videolar"
      className="bg-[#FBF8F2] border-b border-[#38251D]/10 py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
        {/* Heading */}
        <Reveal className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-[580px]">
            <p className="text-[0.85rem] font-semibold tracking-[0.06em] text-[#9B7B45]">
              Tatlıhane’den Gerçek Anlar
            </p>
            <h2 className="mt-2 font-serif text-[clamp(1.9rem,3.2vw,2.75rem)] font-medium leading-[1.15] text-[#063B20]">
              Vitrinden ve Masalarımızdan
            </h2>
          </div>

          <div className="flex items-center justify-between gap-4 sm:justify-end">
            <a
              href={BRAND_CONTACT.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-[0.9rem] font-medium text-[#063B20] underline decoration-[#C7A56B] underline-offset-4 transition-colors hover:text-[#0C502D] whitespace-nowrap"
            >
              <Instagram className="h-4 w-4 text-[#9B7B45]" aria-hidden="true" />
              <span>{BRAND_CONTACT.instagramHandle}</span>
            </a>

            {/* Mobile Carousel Arrows */}
            <div className="flex items-center gap-2 md:hidden">
              <button
                type="button"
                onClick={() => scrollMobileTo('prev')}
                disabled={activeMobileIndex === 0}
                aria-label="Önceki video"
                className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-[#38251D]/20 bg-[#F6F0E5] text-[#063B20] transition-colors disabled:opacity-35 hover:border-[#C7A56B]"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => scrollMobileTo('next')}
                disabled={activeMobileIndex === SHOWCASE_VIDEOS.length - 1}
                aria-label="Sonraki video"
                className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-[#38251D]/20 bg-[#F6F0E5] text-[#063B20] transition-colors disabled:opacity-35 hover:border-[#C7A56B]"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </Reveal>

        {/* Videos Grid on Desktop / Horizontal Snap Carousel on Mobile */}
        <div
          ref={sliderRef}
          onScroll={handleMobileScroll}
          className="no-scrollbar -mx-5 mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-2 md:mx-0 md:grid md:grid-cols-3 md:gap-7 md:overflow-visible md:px-0 md:pb-0"
        >
          {SHOWCASE_VIDEOS.map((item, index) => {
            const isPaused = !!pausedMap[item.id];
            const isUnmuted = unmutedId === item.id;

            return (
              <Reveal
                key={item.id}
                delayMs={index * 80}
                className="w-[78vw] max-w-[330px] shrink-0 snap-start md:w-auto md:max-w-none"
              >
                <article className="group flex flex-col">
                  <div
                    onClick={() => togglePlay(item, index)}
                    className="relative aspect-[9/16] w-full overflow-hidden rounded-[8px] bg-[#042916] shadow-[0_18px_40px_-24px_rgba(4,41,22,0.45)] cursor-pointer"
                  >
                    <video
                      ref={(el) => {
                        videoRefs.current[index] = el;
                      }}
                      src={item.src}
                      aria-label={item.ariaLabel}
                      autoPlay
                      loop
                      muted
                      playsInline
                      preload="metadata"
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.025]"
                    />

                    {/* Measured bottom scrim for crisp contrast */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[#042916]/90 via-[#042916]/40 to-transparent"
                    />

                    {/* Bottom caption & minimal interactive controls */}
                    <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4 sm:p-5">
                      <div className="min-w-0 text-[#F6F0E5]">
                        <h3 className="font-serif text-[1.2rem] font-medium leading-tight text-[#F6F0E5]">
                          {item.title}
                        </h3>
                        <p className="mt-1 text-[0.82rem] leading-[1.45] text-[#F6F0E5]/82">
                          {item.caption}
                        </p>
                      </div>

                      <div className="flex shrink-0 items-center gap-2">
                        <button
                          type="button"
                          onClick={(e) => toggleMute(item, index, e)}
                          aria-label={
                            isUnmuted ? 'Sesi kapat' : 'Sesi aç'
                          }
                          className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-[#F6F0E5]/30 bg-[#042916]/65 text-[#F6F0E5] backdrop-blur-xs transition-colors hover:border-[#C7A56B] hover:text-[#D9BD8B] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C7A56B]"
                        >
                          {isUnmuted ? (
                            <Volume2 className="h-4 w-4" />
                          ) : (
                            <VolumeX className="h-4 w-4" />
                          )}
                        </button>

                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            togglePlay(item, index);
                          }}
                          aria-label={isPaused ? 'Oynat' : 'Duraklat'}
                          className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-[#C7A56B]/70 bg-[#C7A56B]/90 text-[#042916] transition-colors hover:bg-[#D9BD8B] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F6F0E5]"
                        >
                          {isPaused ? (
                            <Play className="h-4 w-4 fill-current" />
                          ) : (
                            <Pause className="h-4 w-4" />
                          )}
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
};
