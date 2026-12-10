import React from 'react';
import type { WeddingCopy } from '../i18n/translations';
import { DressCodeRackSvg } from './WeddingArt';

interface DressCodeSectionProps {
  copy: WeddingCopy['dressCode'];
}

const SWATCH_COLORS = ['#F5EFEA', '#D8B4B8', '#6F7453', '#2B1316'];

export function DressCodeSection({ copy }: DressCodeSectionProps) {
  return (
    <section
      id="dress-code"
      aria-label="Wedding Dress Code"
      className="w-full max-w-[460px] mx-auto px-6 py-12 flex flex-col items-center text-center"
    >
      <h2 className="font-script-title text-[2.7rem] sm:text-[3.3rem] leading-tight text-[#F5EFEA]">
        {copy.title}
      </h2>

      <div className="mt-6 w-full max-w-[300px]">
        <DressCodeRackSvg className="w-full h-auto" />
      </div>

      <p className="mt-4 max-w-[350px] font-editorial-body text-lg sm:text-xl leading-relaxed text-[#F5EFEA]/95">
        {copy.body}
      </p>

      {/* 4 Circular Palette Swatches */}
      <div
        className="mt-7 flex items-center justify-center gap-4 sm:gap-5"
        role="list"
        aria-label="Recommended attire color palette"
      >
        {SWATCH_COLORS.map((hex, idx) => {
          const label = copy.swatches[idx];
          return (
            <div
              key={hex}
              role="listitem"
              title={label}
              className="flex flex-col items-center gap-2"
            >
              <span
                className="w-11 h-11 sm:w-12 sm:h-12 rounded-full border-2 border-[#F5EFEA]/75 shadow-[0_6px_16px_rgba(0,0,0,0.45)]"
                style={{ backgroundColor: hex }}
                aria-label={label}
              />
            </div>
          );
        })}
      </div>
    </section>
  );
}
