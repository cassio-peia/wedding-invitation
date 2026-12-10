import React from 'react';
import { MapPin } from 'lucide-react';
import detailsStillLifeImg from '../assets/images/ella_luca_details_stilllife_1796725095441.jpg';
import gazeboWatercolorImg from '../assets/images/ella_luca_gazebo_watercolor_1796725095998.jpg';
import type { WeddingCopy } from '../i18n/translations';
import type { ActiveModalType } from '../types/wedding';
import {
  DEFAULT_LOCATION_NAME,
  DEFAULT_LOCATION_REGION,
} from '../utils/weddingLogic';

interface WeddingDetailsSectionProps {
  copy: WeddingCopy['details'];
  locationName?: string;
  locationRegion?: string;
  onOpenModal: (modal: ActiveModalType) => void;
}

export function WeddingDetailsSection({
  copy,
  locationName,
  locationRegion,
  onOpenModal,
}: WeddingDetailsSectionProps) {
  const isCustomVenue =
    (locationName && locationName !== DEFAULT_LOCATION_NAME) ||
    (locationRegion && locationRegion !== DEFAULT_LOCATION_REGION);

  const displayVenueName = isCustomVenue
    ? locationName || copy.venueName
    : copy.venueName;
  const displayVenueRegion = isCustomVenue
    ? locationRegion || ''
    : copy.venueRegion;

  return (
    <section
      id="wedding-details"
      aria-label="The Wedding Details and Date and Venue"
      className="w-full flex flex-col items-center"
    >
      {/* Full-width Still-Life Editorial Header Banner */}
      <div className="relative w-full max-w-[540px] overflow-hidden border-y border-[#D8B4B8]/25">
        <img
          src={detailsStillLifeImg}
          alt="Antique floral urn, rose petals, and wax-sealed envelope on deep burgundy velvet"
          className="w-full aspect-[4/3] object-cover brightness-75 contrast-105"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#2A0408]/65 via-[#3B070C]/35 to-[#3B070C]/90"
        />
        <div className="absolute inset-0 flex flex-col items-center justify-between py-7 px-5 text-center">
          <h2 className="font-script-title text-[2.65rem] sm:text-[3.4rem] leading-tight text-[#F5EFEA] drop-shadow-[0_4px_14px_rgba(0,0,0,0.65)]">
            {copy.headerScript}
          </h2>
          <p className="font-script-title text-xl sm:text-2xl text-[#F5EFEA]/95 bg-[#3B070C]/75 border border-[#D8B4B8]/40 px-5 py-1.5 rounded-sm">
            {copy.ribbonNote}
          </p>
        </div>
      </div>

      {/* Date & Venue Block on Deep Burgundy */}
      <div className="w-full max-w-[460px] px-6 pt-12 pb-14 flex flex-col items-center text-center">
        <h3 className="font-script-title text-[2.5rem] sm:text-[3rem] leading-tight text-[#F5EFEA]">
          {copy.dateAndVenue}
        </h3>

        <p className="mt-3 font-editorial-serif text-xl sm:text-2xl tracking-[0.24em] text-[#D8B4B8]">
          {copy.date}
        </p>

        {/* Illustrated White Floral Gazebo / Pergola */}
        <div className="mt-7 w-full max-w-[350px] bg-[#F5EFEA] p-2.5 border border-[#D4BFB2] shadow-[0_18px_40px_rgba(16,2,4,0.55)]">
          <img
            src={gazeboWatercolorImg}
            alt="Botanical illustration of white floral wedding pergola overlooking Isola del Garda"
            className="w-full aspect-[4/3] object-cover"
          />
        </div>

        <p
          data-testid="details-venue-name"
          className="mt-7 font-editorial-serif text-xl sm:text-2xl text-[#F5EFEA] tracking-wide"
        >
          {displayVenueName}
        </p>
        {displayVenueRegion && (
          <p
            data-testid="details-venue-region"
            className="font-sans text-xs uppercase tracking-[0.24em] text-[#D8B4B8] mt-1"
          >
            {displayVenueRegion}
          </p>
        )}

        <button
          type="button"
          onClick={() => onOpenModal('google-maps')}
          data-testid="view-google-maps-button"
          className="mt-6 w-full max-w-[290px] inline-flex items-center justify-center gap-2 bg-[#F5EFEA] text-[#3B070C] font-sans text-[11px] font-semibold uppercase tracking-[0.22em] py-3.5 px-6 hover:bg-[#D8B4B8] transition-colors cursor-pointer shadow-lg"
        >
          <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
          <span>{copy.viewGoogleMaps}</span>
        </button>

        <p className="mt-6 max-w-[360px] font-editorial-body italic text-lg leading-relaxed text-[#F5EFEA]/90">
          {copy.caption}
        </p>
      </div>
    </section>
  );
}
