import React from 'react';
import { Disc3, Pause, Play } from 'lucide-react';
import { motion } from 'motion/react';
import coupleMainImg from '../assets/images/ella_luca_bw_couple_main_1796725094355.jpg';
import coupleStoryImg from '../assets/images/ella_luca_bw_story_1796725096870.jpg';
import type { WeddingCopy } from '../i18n/translations';
import type { ActiveModalType } from '../types/wedding';
import {
  DEFAULT_LOCATION_NAME,
  DEFAULT_LOCATION_REGION,
} from '../utils/weddingLogic';
import {
  OvalCrestMonogramSvg,
  PearlStrandSvg,
  VinylHeartRecordSvg,
} from './WeddingArt';

interface MainHubSectionProps {
  copy: WeddingCopy['hub'];
  heroImage?: string;
  locationName?: string;
  locationRegion?: string;
  isPlaying: boolean;
  onTogglePlay: () => void;
  onOpenModal: (modal: ActiveModalType) => void;
  onNavigateToSection: (sectionId: string) => void;
}

export function MainHubSection({
  copy,
  heroImage,
  locationName,
  locationRegion,
  isPlaying,
  onTogglePlay,
  onOpenModal,
  onNavigateToSection,
}: MainHubSectionProps) {
  const isCustomVenue =
    (locationName && locationName !== DEFAULT_LOCATION_NAME) ||
    (locationRegion && locationRegion !== DEFAULT_LOCATION_REGION);

  const venueDisplay = isCustomVenue
    ? [locationName, locationRegion].filter(Boolean).join(', ')
    : copy.venueShort;

  return (
    <section
      id="main-hub"
      aria-label="Wedding Invitation Overview"
      className="relative w-full pt-12 pb-16 px-5 sm:px-8 flex flex-col items-center overflow-x-clip"
    >
      {/* Top Opened Ivory Envelope Reveal */}
      <motion.div
        initial={{ opacity: 0, y: 20, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        className="relative w-full max-w-[440px] flex flex-col items-center"
      >
        {/* Opened Envelope Top Flap Triangle */}
        <div
          aria-hidden="true"
          style={{
            clipPath: 'polygon(50% 0%, 100% 100%, 0% 100%)',
          }}
          className="w-[88%] h-16 sm:h-20 bg-[#E7DACB] border-t border-x border-[#D4C0B0]"
        />

        {/* Invitation Inner Card Set Inside Opened Envelope */}
        <div className="relative z-10 -mt-1 w-full bg-[#F5EFEA] text-[#3B070C] border border-[#D9C6B8] shadow-[0_22px_48px_rgba(16,2,4,0.65)] px-5 pt-6 pb-8">
          {/* Framed Monochrome Couple Portrait */}
          <div className="mx-auto w-full max-w-[300px] border-[6px] border-[#FDFBF8] shadow-[0_8px_22px_rgba(59,7,12,0.18)] bg-[#E7DCD0]">
            <img
              src={heroImage || coupleMainImg}
              alt="Black and white portrait of Ella and Luca overlooking Lake Garda"
              data-testid="hub-hero-image"
              className="w-full aspect-[3/4] object-cover grayscale contrast-105"
            />
          </div>

          <div className="mt-6 text-center px-2">
            <p className="font-sans text-[10px] sm:text-[11px] uppercase tracking-[0.22em] text-[#5E2027] leading-relaxed">
              {copy.inviteLead}
            </p>
            <h2 className="font-script-title text-[2.85rem] sm:text-[3.3rem] leading-[1.12] text-[#3B070C] mt-2">
              {copy.coupleTitle}
            </h2>
            <p className="font-editorial-serif text-base sm:text-lg tracking-[0.22em] text-[#3B070C] mt-2">
              {copy.date}
            </p>
            <p
              data-testid="hub-venue-text"
              className="font-sans text-[10px] sm:text-[11px] uppercase tracking-[0.24em] text-[#6A2B32] mt-1.5"
            >
              {venueDisplay}
            </p>
          </div>
        </div>

        {/* Lower Envelope Pocket Seam */}
        <div
          aria-hidden="true"
          className="w-full h-7 bg-[#E7DACB] border-x border-b border-[#D1BCAE] shadow-lg"
          style={{
            clipPath: 'polygon(0 0, 50% 62%, 100% 0, 100% 100%, 0 100%)',
          }}
        />
      </motion.div>

      {/* Pearl Strand Accent */}
      <PearlStrandSvg className="w-64 sm:w-72 h-auto mt-6 opacity-90" count={15} />

      {/* Scrapbook Collage Grid: Vinyl Music + Love Story Frame */}
      <div className="w-full max-w-[460px] mt-5 grid grid-cols-12 gap-3.5 sm:gap-6 items-center">
        {/* Vinyl CD with Red Heart Center */}
        <div className="col-span-5 flex flex-col items-center text-center">
          <button
            type="button"
            onClick={onTogglePlay}
            data-testid="vinyl-play-button"
            aria-pressed={isPlaying}
            className="group relative flex flex-col items-center cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D8B4B8] rounded-full"
          >
            <VinylHeartRecordSvg
              isPlaying={isPlaying}
              className="w-28 h-28 sm:w-36 sm:h-36 drop-shadow-[0_14px_26px_rgba(0,0,0,0.55)] transition-transform duration-300 group-hover:scale-[1.04]"
            />
            <span className="mt-2.5 inline-flex items-center gap-1 px-2.5 py-1.5 rounded-sm bg-[#F5EFEA] text-[#3B070C] font-sans text-[9px] sm:text-[10px] font-semibold uppercase tracking-[0.16em] shadow-md group-hover:bg-[#D8B4B8] transition-colors">
              {isPlaying ? (
                <>
                  <Pause className="w-2.5 h-2.5 sm:w-3 sm:h-3" aria-hidden="true" />
                  <span>{copy.pause}</span>
                </>
              ) : (
                <>
                  <Play className="w-2.5 h-2.5 sm:w-3 sm:h-3" aria-hidden="true" />
                  <span>{copy.tapToPlay}</span>
                </>
              )}
            </span>
          </button>
          <p className="mt-1.5 inline-flex items-center gap-1 whitespace-nowrap font-editorial-body italic text-[11px] sm:text-xs text-[#D8B4B8]">
            <Disc3 className="w-3 h-3 shrink-0" aria-hidden="true" />
            <span>{isPlaying ? copy.soundtrackPlaying : copy.soundtrackIdle}</span>
          </p>
        </div>

        {/* Vintage Ornate Cream Frame: Our Love Story */}
        <div className="col-span-7 flex justify-center">
          <button
            type="button"
            onClick={() => onOpenModal('love-story')}
            data-testid="open-love-story-button"
            className="group relative w-full max-w-[250px] bg-[#F5EFEA] p-2.5 sm:p-3.5 pb-3.5 text-[#3B070C] border-2 border-[#D4BEB2] shadow-[0_18px_36px_rgba(18,2,4,0.55)] cursor-pointer transition-transform duration-300 hover:-translate-y-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D8B4B8]"
          >
            <div className="border border-[#B79A92]/70 p-1.5">
              <img
                src={coupleStoryImg}
                alt="Ella and Luca laughing hand in hand on sunlit Italian stone steps"
                className="w-full aspect-square object-cover grayscale"
              />
            </div>
            <div className="mt-2.5 text-center">
              <span className="block font-script-title text-[1.4rem] sm:text-[1.8rem] leading-tight text-[#3B070C]">
                {copy.loveStory}
              </span>
              <span className="mt-0.5 inline-block font-sans text-[9px] sm:text-[10px] font-semibold uppercase tracking-[0.24em] text-[#7A2029] border-b border-[#7A2029]/50 pb-0.5 group-hover:text-[#3B070C]">
                {copy.here}
              </span>
            </div>
          </button>
        </div>
      </div>

      {/* Navigation Scrapbook Cards: THE Details VIEW HERE & KINDLY RSVP HERE */}
      <div className="w-full max-w-[440px] mt-8 grid grid-cols-2 gap-3.5 sm:gap-5 items-stretch">
        <button
          type="button"
          onClick={() => onNavigateToSection('wedding-details')}
          data-testid="hub-details-card"
          className="ivory-paper-card border border-[#D4BFB2] px-3 sm:px-4 py-6 text-center shadow-[0_14px_30px_rgba(14,2,3,0.5)] cursor-pointer transition-transform duration-200 hover:-translate-y-0.5 flex flex-col items-center justify-center"
        >
          <span className="font-sans text-[10px] uppercase tracking-[0.26em] text-[#6D2E35]">
            {copy.the}
          </span>
          <span className="font-script-title text-[1.5rem] sm:text-[2.1rem] leading-tight text-[#3B070C] my-1">
            {copy.details}
          </span>
          <span className="font-sans text-[10px] font-semibold uppercase tracking-[0.22em] text-[#3B070C] border-b border-[#3B070C]/40 pb-0.5">
            {copy.viewHere}
          </span>
        </button>

        <button
          type="button"
          onClick={() => onNavigateToSection('rsvp-section')}
          data-testid="hub-rsvp-plaque"
          className="relative ivory-paper-card border-2 border-double border-[#B89892] rounded-[28px] px-3 sm:px-4 py-6 text-center shadow-[0_14px_30px_rgba(14,2,3,0.5)] cursor-pointer transition-transform duration-200 hover:-translate-y-0.5 flex flex-col items-center justify-center"
        >
          <span
            aria-hidden="true"
            className="absolute inset-2 rounded-[20px] border border-[#D4BEB6] pointer-events-none"
          />
          <span className="font-sans text-[10px] uppercase tracking-[0.26em] text-[#6D2E35]">
            {copy.kindly}
          </span>
          <span className="font-script-title text-[1.5rem] sm:text-[2.1rem] leading-tight text-[#3B070C] my-1">
            {copy.rsvp}
          </span>
          <span className="font-sans text-[10px] font-semibold uppercase tracking-[0.22em] text-[#3B070C] border-b border-[#3B070C]/40 pb-0.5">
            {copy.here}
          </span>
        </button>
      </div>

      {/* Footer Gratitude Banner + Monogram Seal */}
      <div className="w-full max-w-[440px] mt-12 flex flex-col items-center text-center">
        <div className="w-full border-y border-[#D8B4B8]/30 py-3 px-4">
          <p className="font-sans text-[10px] sm:text-[11px] uppercase tracking-[0.24em] text-[#F5EFEA]">
            {copy.gratitude}
          </p>
        </div>

        <div className="mt-6 flex flex-col items-center">
          <OvalCrestMonogramSvg className="w-40 h-44 sm:w-44 sm:h-48 drop-shadow-xl" />
        </div>
      </div>
    </section>
  );
}
