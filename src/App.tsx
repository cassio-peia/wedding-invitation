/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */
import React, { Component, useEffect, useMemo, useState } from 'react';
import { Check, Lock, Share2 } from 'lucide-react';
import { AnimatePresence } from 'motion/react';
import { testFirestoreConnection } from './firebase/client';
import { WEDDING_COPY } from './i18n/translations';
import { weddingAudio } from './services/weddingAudio';
import {
  deleteWeddingRsvp,
  loadLocalWeddingRsvps,
  loadLocalWeddingSettings,
  loadMyWeddingRsvpId,
  saveWeddingSettings,
  submitOrUpdateWeddingRsvp,
  subscribeWeddingRsvps,
  subscribeWeddingSettings,
} from './services/weddingStorage';
import type {
  ActiveModalType,
  LanguageCode,
  WeddingRsvpEntry,
  WeddingRsvpFormInput,
  WeddingSettings,
} from './types/wedding';
import {
  resolveInitialLanguage,
  shouldSkipSplashFromSearch,
} from './utils/weddingLogic';
import { CountdownRsvpSection } from './components/CountdownRsvpSection';
import { DressCodeSection } from './components/DressCodeSection';
import { GettingThereSection } from './components/GettingThereSection';
import { InteractiveSheets } from './components/InteractiveSheets';
import { MainHubSection } from './components/MainHubSection';
import { OrganizerModal } from './components/OrganizerModal';
import { SplashEnvelope } from './components/SplashEnvelope';
import { TimelineSection } from './components/TimelineSection';
import { WeddingDetailsSection } from './components/WeddingDetailsSection';

const LANGUAGE_STORAGE_KEY = 'ella_luca_lang_v1';

interface ErrorBoundaryState {
  hasError: boolean;
}

class WeddingErrorBoundary extends Component<
  { children: React.ReactNode },
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#3B070C] text-[#F5EFEA] flex flex-col items-center justify-center p-6 text-center">
          <h1 className="font-script-title text-5xl mb-3">Ella &amp; Luca</h1>
          <p className="font-editorial-body text-lg text-[#D8B4B8] mb-5">
            Something interrupted the page view. Please refresh to reopen your
            invitation.
          </p>
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="bg-[#F5EFEA] text-[#3B070C] font-sans text-xs font-semibold uppercase tracking-[0.25em] px-6 py-3 cursor-pointer"
          >
            RELOAD INVITATION
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}

export default function App() {
  const [lang, setLang] = useState<LanguageCode>(() => {
    if (typeof window === 'undefined') return 'en';
    let stored: string | null = null;
    try {
      stored = window.localStorage.getItem(LANGUAGE_STORAGE_KEY);
    } catch {
      stored = null;
    }
    return resolveInitialLanguage(window.location.search, stored);
  });

  const [isOpened, setIsOpened] = useState<boolean>(() =>
    shouldSkipSplashFromSearch(
      typeof window !== 'undefined' ? window.location.search : '',
    ),
  );
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [activeModal, setActiveModal] = useState<ActiveModalType>(null);
  const [organizerOpen, setOrganizerOpen] = useState<boolean>(false);
  const [copiedLink, setCopiedLink] = useState<boolean>(false);

  const [rsvps, setRsvps] = useState<WeddingRsvpEntry[]>(() =>
    loadLocalWeddingRsvps(),
  );
  const [myRsvpId, setMyRsvpId] = useState<string | null>(() =>
    loadMyWeddingRsvpId(),
  );
  const [settings, setSettings] = useState<WeddingSettings>(() =>
    loadLocalWeddingSettings(),
  );

  const copy = WEDDING_COPY[lang];

  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      window.localStorage.setItem(LANGUAGE_STORAGE_KEY, lang);
    } catch {
      // ignore storage restrictions
    }
  }, [lang]);

  useEffect(() => {
    void testFirestoreConnection();
    const unsubRsvps = subscribeWeddingRsvps((entries) => {
      setRsvps(entries);
    });
    const unsubSettings = subscribeWeddingSettings((nextSettings) => {
      setSettings(nextSettings);
    });
    return () => {
      unsubRsvps();
      unsubSettings();
      weddingAudio.stop();
    };
  }, []);

  const myRsvp = useMemo(() => {
    if (!myRsvpId) return null;
    return rsvps.find((item) => item.id === myRsvpId) ?? null;
  }, [rsvps, myRsvpId]);

  const handleStartAudio = () => {
    void weddingAudio.start().then(() => {
      setIsPlaying(true);
    });
  };

  const handleOpenInvitation = () => {
    setIsOpened(true);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handleTogglePlay = async () => {
    const playingNow = await weddingAudio.toggle();
    setIsPlaying(playingNow);
  };

  const handleNavigateToSection = (sectionId: string) => {
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSubmitRsvp = async (
    input: WeddingRsvpFormInput,
    editingId: string | null,
  ): Promise<WeddingRsvpEntry> => {
    const saved = await submitOrUpdateWeddingRsvp(input, editingId, {
      setAsMyRsvp: true,
    });
    setMyRsvpId(saved.id);
    setRsvps((prev) => {
      const rest = prev.filter((item) => item.id !== saved.id);
      return [saved, ...rest];
    });
    return saved;
  };

  const handleOrganizerUpdateGuest = async (
    rsvpId: string,
    input: WeddingRsvpFormInput,
  ): Promise<WeddingRsvpEntry> => {
    const saved = await submitOrUpdateWeddingRsvp(input, rsvpId, {
      setAsMyRsvp: false,
    });
    setRsvps((prev) =>
      prev.map((item) => (item.id === saved.id ? saved : item)),
    );
    return saved;
  };

  const handleOrganizerDeleteGuest = async (rsvpId: string): Promise<void> => {
    await deleteWeddingRsvp(rsvpId);
    setRsvps((prev) => prev.filter((item) => item.id !== rsvpId));
    if (myRsvpId === rsvpId) {
      setMyRsvpId(null);
    }
  };

  const handleOrganizerSaveSettings = async (input: {
    locationName: string;
    locationRegion: string;
    heroImage: string;
  }): Promise<WeddingSettings> => {
    const saved = await saveWeddingSettings(input);
    setSettings(saved);
    return saved;
  };

  const handleCopyInviteLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopiedLink(true);
      window.setTimeout(() => setCopiedLink(false), 2500);
    } catch {
      setCopiedLink(true);
      window.setTimeout(() => setCopiedLink(false), 2500);
    }
  };

  return (
    <WeddingErrorBoundary>
      {/* Floating Editorial Language Switcher (EN / ქარ) */}
      <div
        role="group"
        aria-label="Language switcher"
        data-testid="language-switcher"
        className="fixed top-3.5 right-3.5 sm:top-5 sm:right-5 z-40 inline-flex items-center border border-[#D8B4B8]/40 bg-[#260408]/90 shadow-[0_8px_20px_rgba(0,0,0,0.45)]"
      >
        <button
          type="button"
          onClick={() => setLang('en')}
          data-testid="lang-en-btn"
          aria-pressed={lang === 'en'}
          className={`px-2.5 py-1.5 font-sans text-[10px] font-semibold tracking-[0.18em] uppercase transition-colors cursor-pointer ${
            lang === 'en'
              ? 'bg-[#F5EFEA] text-[#3B070C]'
              : 'text-[#F5EFEA]/85 hover:text-[#D8B4B8]'
          }`}
        >
          EN
        </button>
        <button
          type="button"
          onClick={() => setLang('ka')}
          data-testid="lang-ka-btn"
          aria-pressed={lang === 'ka'}
          className={`px-2.5 py-1.5 font-sans text-[10px] font-semibold tracking-[0.04em] transition-colors cursor-pointer ${
            lang === 'ka'
              ? 'bg-[#F5EFEA] text-[#3B070C]'
              : 'text-[#F5EFEA]/85 hover:text-[#D8B4B8]'
          }`}
        >
          ქარ
        </button>
      </div>

      <AnimatePresence>
        {!isOpened && (
          <SplashEnvelope
            key="splash"
            copy={copy.splash}
            heroImage={settings.heroImage}
            onStartAudio={handleStartAudio}
            onOpen={handleOpenInvitation}
          />
        )}
      </AnimatePresence>

      {isOpened && (
        <main className="oxblood-canvas min-h-screen w-full flex flex-col items-center">
          {/* Desktop subtle editorial framing container (vertical mobile-first flow) */}
          <div className="w-full max-w-[540px] border-x border-[#D8B4B8]/12 bg-[#3B070C]/85 shadow-[0_0_80px_rgba(0,0,0,0.65)]">
            <MainHubSection
              copy={copy.hub}
              heroImage={settings.heroImage}
              locationName={settings.locationName}
              locationRegion={settings.locationRegion}
              isPlaying={isPlaying}
              onTogglePlay={handleTogglePlay}
              onOpenModal={setActiveModal}
              onNavigateToSection={handleNavigateToSection}
            />

            <WeddingDetailsSection
              copy={copy.details}
              locationName={settings.locationName}
              locationRegion={settings.locationRegion}
              onOpenModal={setActiveModal}
            />

            <TimelineSection copy={copy.timeline} />

            <DressCodeSection copy={copy.dressCode} />

            <GettingThereSection
              lang={lang}
              copy={copy.gettingThere}
              locationName={settings.locationName}
              locationRegion={settings.locationRegion}
            />

            <CountdownRsvpSection
              lang={lang}
              copy={copy.countdownRsvp}
              existingRsvp={myRsvp}
              onSubmitRsvp={handleSubmitRsvp}
            />

            {/* Minimal Editorial Closing Footer */}
            <footer className="w-full max-w-[460px] mx-auto px-6 pt-2 pb-14 flex flex-col items-center text-center">
              <div className="flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={handleCopyInviteLink}
                  data-testid="copy-invite-link-button"
                  className="inline-flex items-center gap-2 border border-[#D8B4B8]/40 px-5 py-2.5 text-[#F5EFEA] font-sans text-[10px] uppercase tracking-[0.22em] hover:bg-[#F5EFEA] hover:text-[#3B070C] transition-colors cursor-pointer"
                >
                  {copiedLink ? (
                    <>
                      <Check className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{copy.footer.copiedBtn}</span>
                    </>
                  ) : (
                    <>
                      <Share2 className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{copy.footer.shareBtn}</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => setOrganizerOpen(true)}
                  data-testid="open-organizer-button"
                  className="inline-flex items-center gap-2 border border-[#D8B4B8]/35 bg-[#2C0509]/70 px-5 py-2.5 text-[#D8B4B8] font-sans text-[10px] uppercase tracking-[0.2em] hover:bg-[#F5EFEA] hover:text-[#3B070C] transition-colors cursor-pointer"
                >
                  <Lock className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{copy.footer.organizerBtn}</span>
                </button>
              </div>

              <p className="mt-7 font-editorial-body italic text-sm text-[#D8B4B8]/80">
                {copy.footer.line} · {settings.locationName}
              </p>
            </footer>
          </div>

          <InteractiveSheets
            copy={copy.modals}
            locationName={settings.locationName}
            locationRegion={settings.locationRegion}
            activeModal={activeModal}
            onClose={() => setActiveModal(null)}
            onJumpToRsvp={() => handleNavigateToSection('rsvp-section')}
          />

          <OrganizerModal
            isOpen={organizerOpen}
            lang={lang}
            copy={copy.organizer}
            rsvpCopy={copy.countdownRsvp}
            closeAria={copy.modals.closeAria}
            rsvps={rsvps}
            settings={settings}
            onClose={() => setOrganizerOpen(false)}
            onUpdateGuest={handleOrganizerUpdateGuest}
            onDeleteGuest={handleOrganizerDeleteGuest}
            onSaveSettings={handleOrganizerSaveSettings}
          />
        </main>
      )}
    </WeddingErrorBoundary>
  );
}
