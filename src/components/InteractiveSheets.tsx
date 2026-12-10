import React, { useEffect, useState } from 'react';
import { Check, Compass, Copy, MapPin, Ship, X } from 'lucide-react';
import coupleStoryImg from '../assets/images/ella_luca_bw_story_1796725096870.jpg';
import type { WeddingCopy } from '../i18n/translations';
import type { ActiveModalType } from '../types/wedding';
import {
  DEFAULT_LOCATION_NAME,
  DEFAULT_LOCATION_REGION,
} from '../utils/weddingLogic';

interface InteractiveSheetsProps {
  copy: WeddingCopy['modals'];
  locationName?: string;
  locationRegion?: string;
  activeModal: ActiveModalType;
  onClose: () => void;
  onJumpToRsvp: () => void;
}

export function InteractiveSheets({
  copy,
  locationName,
  locationRegion,
  activeModal,
  onClose,
  onJumpToRsvp,
}: InteractiveSheetsProps) {
  const [copiedField, setCopiedField] = useState<string | null>(null);

  useEffect(() => {
    if (!activeModal) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeModal, onClose]);

  if (!activeModal) return null;

  const isCustomVenue =
    (locationName && locationName !== DEFAULT_LOCATION_NAME) ||
    (locationRegion && locationRegion !== DEFAULT_LOCATION_REGION);

  const mapsTitle = isCustomVenue
    ? locationName || copy.mapsTitle
    : copy.mapsTitle;
  const mapsRegion = isCustomVenue
    ? locationRegion || ''
    : copy.mapsRegion;
  const mapsAddressText = isCustomVenue
    ? [locationName, locationRegion].filter(Boolean).join(', ')
    : copy.mapsAddressValue;
  const clipboardAddress = isCustomVenue
    ? [locationName, locationRegion].filter(Boolean).join(', ')
    : 'Isola del Garda, 25010 San Felice del Benaco BS, Italy';

  const handleCopyText = async (value: string, key: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(key);
      window.setTimeout(() => setCopiedField(null), 2200);
    } catch {
      setCopiedField(key);
      window.setTimeout(() => setCopiedField(null), 2200);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      data-testid={`modal-${activeModal}`}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#1B0205]/80"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-[440px] max-h-[88dvh] overflow-y-auto ivory-paper-card border-2 border-[#D4BFB2] p-6 sm:p-7 text-[#3B070C] shadow-[0_28px_60px_rgba(0,0,0,0.7)]"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          data-testid="modal-close-button"
          aria-label={copy.closeAria}
          className="absolute top-4 right-4 w-8 h-8 flex items-center justify-center border border-[#3B070C]/25 text-[#3B070C] hover:bg-[#3B070C] hover:text-[#F5EFEA] transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        {activeModal === 'love-story' && (
          <div className="text-center">
            <p className="font-sans text-[10px] uppercase tracking-[0.24em] text-[#6E252D]">
              {copy.loveStoryEyebrow}
            </p>
            <h3 className="mt-1 font-script-title text-[2.45rem] leading-tight text-[#3B070C]">
              {copy.loveStoryTitle}
            </h3>

            <div className="mt-4 border border-[#C6ACA4] p-1.5 bg-white/50 max-w-[240px] mx-auto">
              <img
                src={coupleStoryImg}
                alt="Ella and Luca walking together in northern Italy"
                className="w-full aspect-square object-cover grayscale"
              />
            </div>

            <div className="mt-5 space-y-3 font-editorial-body text-lg leading-relaxed text-[#47161C] text-left">
              <p>{copy.loveStoryP1}</p>
              <p>{copy.loveStoryP2}</p>
            </div>

            <button
              type="button"
              onClick={() => {
                onClose();
                onJumpToRsvp();
              }}
              className="mt-6 w-full bg-[#3B070C] text-[#F5EFEA] font-sans text-[11px] font-semibold uppercase tracking-[0.22em] py-3.5 px-5 hover:bg-[#5A1219] transition-colors cursor-pointer"
            >
              {copy.loveStoryCta}
            </button>
          </div>
        )}

        {activeModal === 'google-maps' && (
          <div className="text-center">
            <MapPin className="w-6 h-6 mx-auto text-[#7A2029]" aria-hidden="true" />
            <h3 className="mt-2 font-script-title text-[2.5rem] leading-tight text-[#3B070C]">
              {mapsTitle}
            </h3>
            {mapsRegion && (
              <p className="mt-1 font-sans text-[10px] uppercase tracking-[0.24em] text-[#6E252D]">
                {mapsRegion}
              </p>
            )}

            <div className="mt-5 border border-[#C9B2AA] bg-white/60 p-4 text-left space-y-2.5 text-sm">
              <p className="font-editorial-body text-base text-[#3B070C]">
                <strong>{copy.mapsAddressLabel}</strong> {mapsAddressText}
              </p>
              {!isCustomVenue && (
                <>
                  <p className="font-editorial-body text-base text-[#3B070C] flex items-start gap-2">
                    <Ship className="w-4 h-4 mt-1 shrink-0 text-[#7A2029]" aria-hidden="true" />
                    <span>
                      <strong>{copy.mapsPierLabel}</strong> {copy.mapsPierValue}
                    </span>
                  </p>
                  <p className="font-editorial-body text-base text-[#3B070C] flex items-center gap-2">
                    <Compass className="w-4 h-4 shrink-0 text-[#7A2029]" aria-hidden="true" />
                    <span>45.6089° N, 10.5736° E</span>
                  </p>
                </>
              )}
            </div>

            <button
              type="button"
              onClick={() => handleCopyText(clipboardAddress, 'venue')}
              className="mt-5 w-full inline-flex items-center justify-center gap-2 bg-[#3B070C] text-[#F5EFEA] font-sans text-[11px] font-semibold uppercase tracking-[0.22em] py-3.5 px-5 hover:bg-[#5A1219] transition-colors cursor-pointer"
            >
              {copiedField === 'venue' ? (
                <>
                  <Check className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{copy.mapsCopiedBtn}</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{copy.mapsCopyBtn}</span>
                </>
              )}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
