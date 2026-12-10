import React from 'react';
import type { WeddingCopy } from '../i18n/translations';
import {
  TimelineBellsSvg,
  TimelineBootsSvg,
  TimelineCakeSvg,
  TimelineCocktailSvg,
  TimelineDinnerSvg,
  TimelineRingsSvg,
} from './WeddingArt';

interface TimelineSectionProps {
  copy: WeddingCopy['timeline'];
}

const LEFT_ICONS = [TimelineBellsSvg, TimelineCocktailSvg, TimelineCakeSvg];
const RIGHT_ICONS = [TimelineRingsSvg, TimelineDinnerSvg, TimelineBootsSvg];

export function TimelineSection({ copy }: TimelineSectionProps) {
  return (
    <section
      id="our-timeline"
      aria-label="Our Wedding Day Timeline"
      className="w-full max-w-[480px] mx-auto px-5 py-12 flex flex-col items-center"
    >
      <h2 className="font-script-title text-[2.7rem] sm:text-[3.3rem] leading-tight text-[#F5EFEA] text-center mb-10">
        {copy.title}
      </h2>

      {/* Two-Column Editorial Timeline around Central S-Wave Heart Spine */}
      <div className="relative w-full grid grid-cols-2 gap-x-8 sm:gap-x-12 py-2">
        {/* Central Vertical S-Wave Line with Tiny Hearts */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-1/2 -translate-x-1/2 w-12 flex justify-center"
        >
          <svg
            viewBox="0 0 48 540"
            preserveAspectRatio="none"
            className="w-12 h-full"
            fill="none"
          >
            <path
              d="M24 10 C38 65, 10 120, 24 180 C38 240, 10 295, 24 355 C38 415, 10 470, 24 530"
              stroke="#D8B4B8"
              strokeOpacity="0.65"
              strokeWidth="1.4"
            />
            {[46, 134, 224, 312, 402, 490].map((cy, idx) => (
              <g key={idx} transform={`translate(24, ${cy})`}>
                <path
                  d="M0 5C0 5 -6 1 -6 -2.5C-6 -4.5 -4.4 -6 -2.5 -6C-1.2 -6 0 -5 0 -4C0 -5 1.2 -6 2.5 -6C4.4 -6 6 -4.5 6 -2.5C6 1 0 5 0 5Z"
                  fill="#D8B4B8"
                />
              </g>
            ))}
          </svg>
        </div>

        {/* Left Column */}
        <div className="flex flex-col gap-9 pt-1">
          {copy.leftEvents.map((item, idx) => {
            const Icon = LEFT_ICONS[idx];
            return (
              <div
                key={item.time}
                className="flex flex-col items-center text-center"
              >
                <Icon className="w-16 h-16 sm:w-20 sm:h-20 mb-2" />
                <p className="font-editorial-serif text-base sm:text-lg text-[#D8B4B8] tracking-wider">
                  {item.time}
                </p>
                <p className="font-sans text-[10px] sm:text-[11px] font-medium uppercase tracking-[0.18em] text-[#F5EFEA] mt-0.5">
                  {item.label}
                </p>
              </div>
            );
          })}
        </div>

        {/* Right Column */}
        <div className="flex flex-col gap-9 pt-10 sm:pt-12">
          {copy.rightEvents.map((item, idx) => {
            const Icon = RIGHT_ICONS[idx];
            return (
              <div
                key={item.time}
                className="flex flex-col items-center text-center"
              >
                <Icon className="w-16 h-16 sm:w-20 sm:h-20 mb-2" />
                <p className="font-editorial-serif text-base sm:text-lg text-[#D8B4B8] tracking-wider">
                  {item.time}
                </p>
                <p className="font-sans text-[10px] sm:text-[11px] font-medium uppercase tracking-[0.18em] text-[#F5EFEA] mt-0.5">
                  {item.label}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
