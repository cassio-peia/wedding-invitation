import React from 'react';
import type { WeddingCopy } from '../i18n/translations';
import type { LanguageCode } from '../types/wedding';
import {
  DEFAULT_LOCATION_NAME,
  DEFAULT_LOCATION_REGION,
} from '../utils/weddingLogic';
import { JustMarriedCarSvg } from './WeddingArt';

interface GettingThereSectionProps {
  lang: LanguageCode;
  copy: WeddingCopy['gettingThere'];
  locationName?: string;
  locationRegion?: string;
}

export function GettingThereSection({
  lang,
  copy,
  locationName,
  locationRegion,
}: GettingThereSectionProps) {
  const isCustomVenue =
    (locationName && locationName !== DEFAULT_LOCATION_NAME) ||
    (locationRegion && locationRegion !== DEFAULT_LOCATION_REGION);

  const customAddress = [locationName, locationRegion]
    .filter(Boolean)
    .join(', ');

  const displayBody = isCustomVenue
    ? lang === 'ka'
      ? `გელოდებით მისამართზე: ${customAddress}. გთხოვთ, მობრძანდეთ ცერემონიის დაწყებამდე 30 წუთით ადრე.`
      : `We look forward to welcoming you at ${customAddress}. Please plan to arrive 30 minutes prior to the ceremony.`
    : copy.body;

  return (
    <section
      id="getting-there"
      aria-label="Getting There"
      className="w-full max-w-[460px] mx-auto px-6 py-12 flex flex-col items-center text-center"
    >
      <h2 className="font-script-title text-[2.7rem] sm:text-[3.3rem] leading-tight text-[#F5EFEA]">
        {copy.title}
      </h2>

      <div className="mt-6 w-full max-w-[310px]">
        <JustMarriedCarSvg className="w-full h-auto drop-shadow-[0_14px_26px_rgba(0,0,0,0.45)]" />
      </div>

      <p
        data-testid="getting-there-body"
        className="mt-5 max-w-[380px] font-editorial-body text-lg sm:text-xl leading-relaxed text-[#F5EFEA]/95"
      >
        {displayBody}
      </p>
    </section>
  );
}
