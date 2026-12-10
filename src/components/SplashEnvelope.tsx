import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import coupleMainImg from '../assets/images/ella_luca_bw_couple_main_1796725094355.jpg';
import type { WeddingCopy } from '../i18n/translations';
import {
  EnvelopeBackSvg,
  EnvelopeFlapSvg,
  EnvelopeFrontPocketSvg,
} from './WeddingArt';

interface SplashEnvelopeProps {
  copy: WeddingCopy['splash'];
  heroImage?: string;
  onStartAudio: () => void;
  onOpen: () => void;
}

type OpenStage = 'idle' | 'flap' | 'card';

const SILK_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function SplashEnvelope({
  copy,
  heroImage,
  onStartAudio,
  onOpen,
}: SplashEnvelopeProps) {
  const [stage, setStage] = useState<OpenStage>('idle');
  const [flapBehindCard, setFlapBehindCard] = useState(false);
  const timersRef = useRef<number[]>([]);

  useEffect(() => {
    return () => {
      timersRef.current.forEach((id) => window.clearTimeout(id));
    };
  }, []);

  const handleOpenClick = () => {
    if (stage !== 'idle') return;

    // Start music directly inside the tap gesture so browsers allow Web Audio playback
    onStartAudio();

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      onOpen();
      return;
    }

    setStage('flap');

    // Gently shift the flap layer behind the rising card once rotateX passes 90deg
    timersRef.current.push(
      window.setTimeout(() => {
        setFlapBehindCard(true);
      }, 420),
      window.setTimeout(() => {
        setStage('card');
      }, 480),
      // Trigger cross-dissolve into MainHubSection as card finishes gliding up
      window.setTimeout(() => {
        onOpen();
      }, 1350),
    );
  };

  const isOpening = stage !== 'idle';

  return (
    <motion.section
      key="splash-envelope"
      aria-label="Wedding Invitation Cover"
      data-opening-stage={stage}
      initial={{ opacity: 1 }}
      exit={{
        opacity: 0,
        scale: 1.07,
        y: -14,
        transition: { duration: 0.85, ease: SILK_EASE },
      }}
      className={`oxblood-canvas fixed inset-0 z-50 min-h-[100dvh] w-full flex flex-col items-center justify-center px-6 py-12 text-center select-none overflow-hidden ${
        isOpening ? 'pointer-events-none' : ''
      }`}
    >
      <div className="w-full max-w-[420px] flex flex-col items-center">
        <motion.div
          animate={
            isOpening
              ? { opacity: 0, y: -12, scale: 0.98 }
              : { opacity: 1, y: 0, scale: 1 }
          }
          transition={{ duration: 0.6, ease: SILK_EASE }}
          className="flex flex-col items-center"
        >
          <p className="font-sans text-[11px] sm:text-xs uppercase tracking-[0.28em] text-[#D8B4B8] mb-3">
            {copy.eyebrow}
          </p>

          <h1 className="font-script-title text-[3.2rem] sm:text-[4rem] leading-[1.08] text-[#F5EFEA] mb-8">
            {copy.coupleTitle}
          </h1>
        </motion.div>

        <button
          type="button"
          onClick={handleOpenClick}
          disabled={isOpening}
          data-testid="splash-open-envelope"
          aria-label={copy.openAria}
          className="group relative w-full max-w-[336px] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D8B4B8] rounded-xl disabled:cursor-default"
        >
          {/* Envelope stage with soft 3D perspective */}
          <motion.div
            animate={
              stage === 'idle'
                ? { y: [0, -4, 0] }
                : stage === 'flap'
                  ? { y: 12 }
                  : { y: 28 }
            }
            transition={
              stage === 'idle'
                ? { duration: 4.8, repeat: Infinity, ease: 'easeInOut' }
                : { duration: 0.9, ease: SILK_EASE }
            }
            className="relative w-full aspect-[360/280] transition-transform duration-500 ease-out group-hover:scale-[1.02]"
            style={{ perspective: '1400px' }}
          >
            {/* 1. Envelope interior back */}
            <EnvelopeBackSvg className="absolute inset-0 w-full h-full z-10 pointer-events-none" />

            {/* 2. Emerging Invitation Card inside the pocket */}
            <motion.div
              initial={false}
              animate={
                stage === 'card'
                  ? { y: -96, scale: 1.05, opacity: 1 }
                  : stage === 'flap'
                    ? { y: -4, scale: 0.98, opacity: 1 }
                    : { y: 12, scale: 0.95, opacity: 0 }
              }
              transition={{
                duration: 0.95,
                ease: SILK_EASE,
              }}
              className="absolute left-[11%] right-[11%] top-[14%] h-[65%] z-20 bg-[#FAF5F0] border border-[#D4BFB2] shadow-[0_14px_34px_rgba(24,3,5,0.42)] p-2.5 flex flex-col items-center justify-center pointer-events-none"
            >
              <div className="w-[46%] aspect-[3/4] border-[3px] border-white shadow-sm overflow-hidden bg-[#E7DCD0]">
                <img
                  src={heroImage || coupleMainImg}
                  alt=""
                  className="w-full h-full object-cover grayscale contrast-105"
                />
              </div>
              <p className="mt-1.5 font-script-title text-lg sm:text-xl leading-none text-[#3B070C]">
                {copy.coupleTitle}
              </p>
              <p className="mt-0.5 font-sans text-[7px] uppercase tracking-[0.22em] text-[#7B353C]">
                29 · 08 · 2027
              </p>
            </motion.div>

            {/* 3. Front V-Pocket Folds */}
            <EnvelopeFrontPocketSvg className="absolute inset-0 w-full h-full z-30 pointer-events-none" />

            {/* 4. Hinged Top Flap with slow silk 3D rotateX */}
            <motion.div
              initial={false}
              animate={isOpening ? { rotateX: 176 } : { rotateX: 0 }}
              transition={{
                duration: 0.95,
                ease: SILK_EASE,
              }}
              style={{
                transformOrigin: '50% 8.5714%',
                transformStyle: 'preserve-3d',
              }}
              className={`absolute inset-0 pointer-events-none ${
                flapBehindCard ? 'z-[15]' : 'z-40'
              }`}
            >
              <EnvelopeFlapSvg
                className="w-full h-full overflow-visible"
                showPearl={!isOpening}
              />
            </motion.div>
          </motion.div>
        </button>

        <motion.button
          type="button"
          onClick={handleOpenClick}
          disabled={isOpening}
          data-testid="splash-tap-to-open"
          animate={
            isOpening
              ? { opacity: 0, y: 10 }
              : { opacity: 1, y: 0 }
          }
          transition={{ duration: 0.45, ease: SILK_EASE }}
          className="mt-7 inline-flex items-center justify-center px-6 py-2.5 rounded-sm border border-[#D8B4B8]/40 bg-transparent text-[#F5EFEA] font-sans text-[11px] uppercase tracking-[0.26em] hover:bg-[#F5EFEA] hover:text-[#3B070C] transition-colors duration-300 cursor-pointer disabled:pointer-events-none"
        >
          {copy.tapToOpen}
        </motion.button>
      </div>
    </motion.section>
  );
}
