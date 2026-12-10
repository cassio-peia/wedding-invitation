import React, { useEffect, useMemo, useState } from 'react';
import {
  Check,
  Copy,
  Edit3,
  Image as ImageIcon,
  Lock,
  RotateCcw,
  Search,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import coupleMainImg from '../assets/images/ella_luca_bw_couple_main_1796725094355.jpg';
import type { WeddingCopy } from '../i18n/translations';
import { compressImageFileToDataUri } from '../services/weddingStorage';
import type {
  LanguageCode,
  RsvpFilterType,
  RsvpStatus,
  WeddingRsvpEntry,
  WeddingRsvpFormInput,
  WeddingSettings,
} from '../types/wedding';
import {
  computeRsvpStats,
  filterAndSearchRsvps,
  formatGuestListForClipboard,
  validateWeddingRsvpInput,
  verifyOrganizerPin,
} from '../utils/weddingLogic';

interface OrganizerModalProps {
  isOpen: boolean;
  lang: LanguageCode;
  copy: WeddingCopy['organizer'];
  rsvpCopy: WeddingCopy['countdownRsvp'];
  closeAria: string;
  rsvps: WeddingRsvpEntry[];
  settings: WeddingSettings;
  onClose: () => void;
  onUpdateGuest: (
    rsvpId: string,
    input: WeddingRsvpFormInput,
  ) => Promise<WeddingRsvpEntry>;
  onDeleteGuest: (rsvpId: string) => Promise<void>;
  onSaveSettings: (input: {
    locationName: string;
    locationRegion: string;
    heroImage: string;
  }) => Promise<WeddingSettings>;
}

export function OrganizerModal({
  isOpen,
  lang,
  copy,
  rsvpCopy,
  closeAria,
  rsvps,
  settings,
  onClose,
  onUpdateGuest,
  onDeleteGuest,
  onSaveSettings,
}: OrganizerModalProps) {
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [pinInput, setPinInput] = useState('');
  const [pinError, setPinError] = useState(false);

  const [activeTab, setActiveTab] = useState<'guests' | 'settings'>('guests');
  const [filter, setFilter] = useState<RsvpFilterType>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [copiedList, setCopiedList] = useState(false);

  const [editingGuestId, setEditingGuestId] = useState<string | null>(null);
  const [editName, setEditName] = useState('');
  const [editStatus, setEditStatus] = useState<RsvpStatus>('attending');
  const [editCount, setEditCount] = useState(1);
  const [editComment, setEditComment] = useState('');
  const [editError, setEditError] = useState<string | null>(null);
  const [savingGuest, setSavingGuest] = useState(false);

  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  const [locationNameDraft, setLocationNameDraft] = useState(settings.locationName);
  const [locationRegionDraft, setLocationRegionDraft] = useState(settings.locationRegion);
  const [heroImageDraft, setHeroImageDraft] = useState(settings.heroImage);
  const [photoError, setPhotoError] = useState<string | null>(null);
  const [savingSettings, setSavingSettings] = useState(false);
  const [settingsSaved, setSettingsSaved] = useState(false);

  useEffect(() => {
    setLocationNameDraft(settings.locationName);
    setLocationRegionDraft(settings.locationRegion);
    setHeroImageDraft(settings.heroImage);
  }, [settings]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  const stats = useMemo(() => computeRsvpStats(rsvps), [rsvps]);
  const filteredRsvps = useMemo(
    () => filterAndSearchRsvps(rsvps, filter, searchQuery),
    [rsvps, filter, searchQuery],
  );

  if (!isOpen) return null;

  const handleUnlockSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (verifyOrganizerPin(pinInput)) {
      setIsUnlocked(true);
      setPinError(false);
      setPinInput('');
    } else {
      setPinError(true);
    }
  };

  const handleCopyList = async () => {
    const formatted = formatGuestListForClipboard(filteredRsvps, lang);
    try {
      await navigator.clipboard.writeText(formatted);
    } catch {
      // ignore clipboard errors in headless environments
    }
    setCopiedList(true);
    window.setTimeout(() => setCopiedList(false), 2200);
  };

  const handleStartEditGuest = (entry: WeddingRsvpEntry) => {
    setConfirmDeleteId(null);
    setEditingGuestId(entry.id);
    setEditName(entry.guestName);
    setEditStatus(entry.status);
    setEditCount(entry.status === 'attending' ? Math.max(1, entry.guestCount || 1) : 1);
    setEditComment(entry.comment);
    setEditError(null);
  };

  const handleSaveGuest = async (entryId: string) => {
    setEditError(null);
    const check = validateWeddingRsvpInput(
      {
        guestName: editName,
        status: editStatus,
        guestCount: editStatus === 'attending' ? editCount : 0,
        comment: editComment,
      },
      lang,
    );
    if (!check.valid) {
      setEditError(check.error || rsvpCopy.saveErrorFallback);
      return;
    }

    setSavingGuest(true);
    try {
      await onUpdateGuest(entryId, check.normalized);
      setEditingGuestId(null);
    } catch (err) {
      setEditError(err instanceof Error ? err.message : rsvpCopy.saveErrorFallback);
    } finally {
      setSavingGuest(false);
    }
  };

  const handlePhotoFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setPhotoError(null);
    setSettingsSaved(false);
    try {
      const compressed = await compressImageFileToDataUri(file);
      setHeroImageDraft(compressed);
    } catch {
      setPhotoError(copy.photoErrorMsg);
    }
  };

  const handleSaveSettingsSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingSettings(true);
    setSettingsSaved(false);
    try {
      await onSaveSettings({
        locationName: locationNameDraft,
        locationRegion: locationRegionDraft,
        heroImage: heroImageDraft,
      });
      setSettingsSaved(true);
      window.setTimeout(() => setSettingsSaved(false), 3000);
    } finally {
      setSavingSettings(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={copy.title}
      data-testid="organizer-modal"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-[#1B0205]/85"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-[490px] max-h-[88dvh] overflow-y-auto bg-[#FBF8F5] text-[#3B070C] border border-[#DFCFC7] p-6 sm:p-8 shadow-[0_28px_64px_rgba(0,0,0,0.75)]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-3">
          {isUnlocked ? (
            <h3 className="font-script-title text-[2rem] leading-none text-[#3B070C]">
              {copy.title}
            </h3>
          ) : (
            <span />
          )}

          <div className="flex items-center gap-2">
            {isUnlocked && (
              <button
                type="button"
                onClick={() => setIsUnlocked(false)}
                aria-label={copy.lockBtn}
                title={copy.lockBtn}
                className="w-8 h-8 flex items-center justify-center text-[#7B353C] hover:text-[#3B070C] transition-colors cursor-pointer"
              >
                <Lock className="w-4 h-4" aria-hidden="true" />
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              data-testid="organizer-close-btn"
              aria-label={closeAria}
              className="w-8 h-8 flex items-center justify-center text-[#7B353C] hover:text-[#3B070C] transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {!isUnlocked ? (
          <form
            onSubmit={handleUnlockSubmit}
            data-testid="organizer-pin-form"
            className="pt-4 pb-6 text-center max-w-[290px] mx-auto"
          >
            <div className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-[#D4BFB2] text-[#3B070C] mb-3">
              <Lock className="w-4 h-4" aria-hidden="true" />
            </div>
            <h3 className="font-script-title text-[2.1rem] leading-tight text-[#3B070C]">
              {copy.pinTitle}
            </h3>
            <p className="mt-1.5 font-sans text-xs text-[#6E252D] leading-relaxed">
              {copy.pinSubtitle}
            </p>

            <div className="mt-6">
              <label htmlFor="organizer-pin-input" className="sr-only">
                {copy.pinPlaceholder}
              </label>
              <input
                id="organizer-pin-input"
                type="password"
                inputMode="numeric"
                autoComplete="off"
                value={pinInput}
                onChange={(e) => {
                  setPinInput(e.target.value);
                  if (pinError) setPinError(false);
                }}
                placeholder={copy.pinPlaceholder}
                data-testid="organizer-pin-input"
                className="w-full text-center tracking-[0.4em] bg-transparent border-b border-[#B89892] text-[#3B070C] placeholder:tracking-normal placeholder:text-[#9C787B] py-2.5 font-sans text-base focus:outline-none focus:border-[#3B070C]"
              />
            </div>

            {pinError && (
              <p
                role="alert"
                data-testid="organizer-pin-error"
                className="mt-3 text-xs font-sans text-[#8E1B26]"
              >
                {copy.pinError}
              </p>
            )}

            <button
              type="submit"
              data-testid="organizer-pin-submit"
              className="mt-6 w-full bg-[#3B070C] text-[#F5EFEA] font-sans text-[11px] font-semibold uppercase tracking-[0.2em] py-3.5 px-5 hover:bg-[#5A1219] transition-colors cursor-pointer"
            >
              {copy.pinSubmit}
            </button>
          </form>
        ) : (
          <div className="mt-5">
            {/* Minimalist Underline Tabs */}
            <div className="flex items-center gap-6 border-b border-[#E5D7CF]">
              <button
                type="button"
                onClick={() => setActiveTab('guests')}
                data-testid="organizer-tab-guests"
                className={`pb-2.5 text-xs font-sans tracking-wide transition-colors cursor-pointer -mb-px border-b-2 ${
                  activeTab === 'guests'
                    ? 'border-[#3B070C] text-[#3B070C] font-semibold'
                    : 'border-transparent text-[#855459] hover:text-[#3B070C]'
                }`}
              >
                {copy.tabGuests}
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('settings')}
                data-testid="organizer-tab-settings"
                className={`pb-2.5 text-xs font-sans tracking-wide transition-colors cursor-pointer -mb-px border-b-2 ${
                  activeTab === 'settings'
                    ? 'border-[#3B070C] text-[#3B070C] font-semibold'
                    : 'border-transparent text-[#855459] hover:text-[#3B070C]'
                }`}
              >
                {copy.tabSettings}
              </button>
            </div>

            {activeTab === 'guests' ? (
              <div className="mt-5 space-y-5">
                {/* Minimalist Horizontal Stats Bar */}
                <div className="grid grid-cols-3 divide-x divide-[#E5D7CF] py-3 border-y border-[#E5D7CF] text-center">
                  <div data-testid="stat-total-responses" className="px-2">
                    <p className="font-editorial-serif text-2xl text-[#3B070C] tabular-nums">
                      {stats.totalResponses}
                    </p>
                    <p className="font-sans text-[10px] text-[#7B4B50] mt-0.5">
                      {copy.statTotalResponses}
                    </p>
                  </div>
                  <div data-testid="stat-attending" className="px-2">
                    <p className="font-editorial-serif text-2xl text-[#3B070C] tabular-nums">
                      {stats.attendingResponses}
                    </p>
                    <p className="font-sans text-[10px] text-[#7B4B50] mt-0.5">
                      {copy.statAttending}
                    </p>
                    <p
                      data-testid="stat-total-guests-coming"
                      className="font-sans text-[10px] font-semibold text-[#3B070C] mt-0.5"
                    >
                      {stats.totalGuestsComing} {copy.statTotalGuestsSuffix}
                    </p>
                  </div>
                  <div data-testid="stat-declined" className="px-2">
                    <p className="font-editorial-serif text-2xl text-[#3B070C] tabular-nums">
                      {stats.declinedResponses}
                    </p>
                    <p className="font-sans text-[10px] text-[#7B4B50] mt-0.5">
                      {copy.statDeclined}
                    </p>
                  </div>
                </div>

                {/* Minimalist Filter & Copy Toolbar */}
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-1">
                    {(
                      [
                        { id: 'all', label: copy.filterAll },
                        { id: 'attending', label: copy.filterAttending },
                        { id: 'declined', label: copy.filterDeclined },
                      ] as Array<{ id: RsvpFilterType; label: string }>
                    ).map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setFilter(item.id)}
                        data-testid={`organizer-filter-${item.id}`}
                        className={`px-2.5 py-1 text-[11px] font-sans rounded-sm transition-colors cursor-pointer ${
                          filter === item.id
                            ? 'bg-[#3B070C] text-[#F5EFEA] font-medium'
                            : 'text-[#6E3B40] hover:text-[#3B070C]'
                        }`}
                      >
                        {item.label}
                      </button>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={handleCopyList}
                    data-testid="organizer-copy-list-btn"
                    className="inline-flex items-center gap-1 text-[11px] font-sans text-[#6E3B40] hover:text-[#3B070C] transition-colors cursor-pointer"
                  >
                    {copiedList ? (
                      <>
                        <Check className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>{copy.copiedListBtn}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>{copy.copyListBtn}</span>
                      </>
                    )}
                  </button>
                </div>

                {/* Minimalist Search Input */}
                <div className="relative border-b border-[#DFCFC7]">
                  <Search
                    className="w-3.5 h-3.5 text-[#8E6569] absolute left-0 top-1/2 -translate-y-1/2 pointer-events-none"
                    aria-hidden="true"
                  />
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder={copy.searchPlaceholder}
                    data-testid="organizer-search-input"
                    aria-label={copy.searchPlaceholder}
                    className="w-full pl-6 pr-2 py-2 bg-transparent text-xs font-sans text-[#3B070C] placeholder:text-[#9B797C] focus:outline-none"
                  />
                </div>

                {/* Minimalist Guest Rows */}
                {filteredRsvps.length === 0 ? (
                  <p className="py-8 text-center font-sans text-xs text-[#8E6569]">
                    {copy.emptyList}
                  </p>
                ) : (
                  <div
                    className="divide-y divide-[#EAE0DA]"
                    data-testid="organizer-guest-list"
                  >
                    {filteredRsvps.map((entry) => {
                      const isEditingRow = editingGuestId === entry.id;
                      const isConfirmingDelete = confirmDeleteId === entry.id;

                      return (
                        <div
                          key={entry.id}
                          data-testid={`organizer-guest-card-${entry.id}`}
                          className="py-3.5 text-left"
                        >
                          {isEditingRow ? (
                            <div className="space-y-3 bg-white/70 p-3 border border-[#E5D7CF]">
                              <input
                                type="text"
                                value={editName}
                                onChange={(e) => setEditName(e.target.value)}
                                aria-label={rsvpCopy.nameLabel}
                                data-testid="organizer-edit-name-input"
                                maxLength={100}
                                className="w-full px-3 py-2 border border-[#D4BFB2] bg-white text-xs font-sans text-[#3B070C]"
                              />

                              <div className="grid grid-cols-2 gap-2">
                                {(['attending', 'declined'] as RsvpStatus[]).map(
                                  (statusOpt) => (
                                    <button
                                      key={statusOpt}
                                      type="button"
                                      onClick={() => setEditStatus(statusOpt)}
                                      className={`py-1.5 px-2.5 border text-xs font-sans cursor-pointer ${
                                        editStatus === statusOpt
                                          ? 'bg-[#3B070C] text-[#F5EFEA] border-[#3B070C] font-medium'
                                          : 'bg-white text-[#3B070C] border-[#D4BFB2]'
                                      }`}
                                    >
                                      {rsvpCopy.statusLabels[statusOpt]}
                                    </button>
                                  ),
                                )}
                              </div>

                              {editStatus === 'attending' && (
                                <div className="flex items-center justify-between gap-3">
                                  <span className="text-xs font-sans text-[#5D2128]">
                                    {rsvpCopy.guestCountResultLabel}
                                  </span>
                                  <input
                                    type="number"
                                    min={1}
                                    max={10}
                                    value={editCount}
                                    onChange={(e) => {
                                      const v = parseInt(e.target.value, 10);
                                      setEditCount(
                                        Number.isNaN(v)
                                          ? 1
                                          : Math.min(10, Math.max(1, v)),
                                      );
                                    }}
                                    data-testid="organizer-edit-count-input"
                                    className="w-16 text-center py-1 border border-[#D4BFB2] bg-white text-xs font-sans text-[#3B070C]"
                                  />
                                </div>
                              )}

                              <textarea
                                rows={2}
                                value={editComment}
                                onChange={(e) => setEditComment(e.target.value)}
                                placeholder={rsvpCopy.commentPlaceholder}
                                maxLength={500}
                                className="w-full px-3 py-2 border border-[#D4BFB2] bg-white text-xs font-sans text-[#3B070C] resize-none"
                              />

                              {editError && (
                                <p className="text-xs text-[#8E1B26]">{editError}</p>
                              )}

                              <div className="flex items-center justify-end gap-2">
                                <button
                                  type="button"
                                  onClick={() => setEditingGuestId(null)}
                                  className="px-3 py-1.5 text-xs font-sans text-[#6E3B40] cursor-pointer"
                                >
                                  {copy.cancelBtn}
                                </button>
                                <button
                                  type="button"
                                  disabled={savingGuest}
                                  onClick={() => void handleSaveGuest(entry.id)}
                                  data-testid="organizer-save-guest-btn"
                                  className="px-3.5 py-1.5 bg-[#3B070C] text-[#F5EFEA] text-xs font-sans font-medium cursor-pointer"
                                >
                                  {copy.saveGuestBtn}
                                </button>
                              </div>
                            </div>
                          ) : (
                            <div>
                              <div className="flex items-center justify-between gap-3">
                                <div className="min-w-0">
                                  <p className="font-sans text-sm font-medium text-[#3B070C] truncate">
                                    {entry.guestName}
                                  </p>
                                  <p className="mt-0.5 text-[11px] font-sans text-[#6E3B40]">
                                    <span>{rsvpCopy.statusLabels[entry.status]}</span>
                                    {entry.status === 'attending' && (
                                      <span>
                                        {' '}
                                        · {entry.guestCount} {copy.guestsBadge}
                                      </span>
                                    )}
                                  </p>
                                </div>

                                <div className="flex items-center gap-1 shrink-0">
                                  <button
                                    type="button"
                                    onClick={() => handleStartEditGuest(entry)}
                                    aria-label={`${copy.editBtn} ${entry.guestName}`}
                                    data-testid={`organizer-edit-guest-${entry.id}`}
                                    className="p-1.5 text-[#7B4B50] hover:text-[#3B070C] transition-colors cursor-pointer"
                                  >
                                    <Edit3 className="w-3.5 h-3.5" aria-hidden="true" />
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() =>
                                      setConfirmDeleteId(
                                        isConfirmingDelete ? null : entry.id,
                                      )
                                    }
                                    aria-label={`${copy.deleteBtn} ${entry.guestName}`}
                                    data-testid={`organizer-delete-guest-${entry.id}`}
                                    className="p-1.5 text-[#9C5C62] hover:text-[#8E1B26] transition-colors cursor-pointer"
                                  >
                                    <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                                  </button>
                                </div>
                              </div>

                              {entry.comment && (
                                <p className="mt-1.5 text-xs font-sans text-[#6E3B40] italic">
                                  &ldquo;{entry.comment}&rdquo;
                                </p>
                              )}

                              {isConfirmingDelete && (
                                <div className="mt-2 flex items-center justify-between gap-2 bg-[#FFF4F5] px-3 py-2 border border-[#E7C6CA]">
                                  <span className="text-[11px] font-sans text-[#8E1B26]">
                                    {copy.confirmDeletePrompt}
                                  </span>
                                  <div className="flex items-center gap-2">
                                    <button
                                      type="button"
                                      onClick={() => setConfirmDeleteId(null)}
                                      className="text-[11px] font-sans text-[#5D2128] cursor-pointer"
                                    >
                                      {copy.cancelBtn}
                                    </button>
                                    <button
                                      type="button"
                                      onClick={() => {
                                        setConfirmDeleteId(null);
                                        void onDeleteGuest(entry.id);
                                      }}
                                      data-testid="confirm-delete-guest-btn"
                                      className="px-2.5 py-1 bg-[#8E1B26] text-white text-[11px] font-sans cursor-pointer"
                                    >
                                      {copy.confirmDeleteYes}
                                    </button>
                                  </div>
                                </div>
                              )}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            ) : (
              <form
                onSubmit={handleSaveSettingsSubmit}
                className="mt-5 space-y-4"
                data-testid="organizer-settings-form"
              >
                <div>
                  <label
                    htmlFor="org-location-name"
                    className="block font-sans text-[11px] text-[#6E3B40] mb-1.5"
                  >
                    {copy.locationNameLabel}
                  </label>
                  <input
                    id="org-location-name"
                    type="text"
                    value={locationNameDraft}
                    onChange={(e) => {
                      setLocationNameDraft(e.target.value);
                      setSettingsSaved(false);
                    }}
                    placeholder={copy.locationNamePlaceholder}
                    maxLength={140}
                    required
                    data-testid="organizer-location-name-input"
                    className="w-full px-3 py-2.5 bg-white border border-[#DFCFC7] text-xs font-sans text-[#3B070C] focus:outline-none focus:border-[#3B070C]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="org-location-region"
                    className="block font-sans text-[11px] text-[#6E3B40] mb-1.5"
                  >
                    {copy.locationRegionLabel}
                  </label>
                  <input
                    id="org-location-region"
                    type="text"
                    value={locationRegionDraft}
                    onChange={(e) => {
                      setLocationRegionDraft(e.target.value);
                      setSettingsSaved(false);
                    }}
                    placeholder={copy.locationRegionPlaceholder}
                    maxLength={140}
                    data-testid="organizer-location-region-input"
                    className="w-full px-3 py-2.5 bg-white border border-[#DFCFC7] text-xs font-sans text-[#3B070C] focus:outline-none focus:border-[#3B070C]"
                  />
                </div>

                <div>
                  <span className="block font-sans text-[11px] text-[#6E3B40] mb-1.5">
                    {copy.heroPhotoLabel}
                  </span>

                  <div className="flex items-center gap-3.5 border border-[#DFCFC7] bg-white p-3">
                    <img
                      src={heroImageDraft || coupleMainImg}
                      alt="Hero portrait preview"
                      className="w-16 h-20 object-cover grayscale shrink-0"
                    />

                    <div className="flex-1 space-y-2 min-w-0">
                      <div className="flex flex-wrap gap-2">
                        <label className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#3B070C] text-[#F5EFEA] text-[11px] font-sans cursor-pointer hover:bg-[#5A1219] transition-colors">
                          <Upload className="w-3 h-3" aria-hidden="true" />
                          <span>{copy.uploadPhotoBtn}</span>
                          <input
                            type="file"
                            accept="image/*"
                            onChange={handlePhotoFileChange}
                            className="sr-only"
                          />
                        </label>

                        {heroImageDraft && (
                          <button
                            type="button"
                            onClick={() => {
                              setHeroImageDraft('');
                              setPhotoError(null);
                              setSettingsSaved(false);
                            }}
                            data-testid="organizer-reset-photo-btn"
                            className="inline-flex items-center gap-1 px-2.5 py-1.5 border border-[#DFCFC7] text-[11px] font-sans text-[#6E3B40] hover:text-[#3B070C] transition-colors cursor-pointer"
                          >
                            <RotateCcw className="w-3 h-3" aria-hidden="true" />
                            <span>{copy.resetPhotoBtn}</span>
                          </button>
                        )}
                      </div>

                      <div className="relative">
                        <ImageIcon
                          className="w-3.5 h-3.5 text-[#8E6569] absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none"
                          aria-hidden="true"
                        />
                        <input
                          type="url"
                          value={
                            heroImageDraft.startsWith('data:')
                              ? ''
                              : heroImageDraft
                          }
                          onChange={(e) => {
                            setHeroImageDraft(e.target.value);
                            setSettingsSaved(false);
                          }}
                          placeholder={copy.photoUrlPlaceholder}
                          data-testid="organizer-photo-url-input"
                          className="w-full pl-8 pr-2.5 py-1.5 bg-[#FBF8F5] border border-[#DFCFC7] text-[11px] font-sans text-[#3B070C]"
                        />
                      </div>
                    </div>
                  </div>

                  {photoError && (
                    <p className="mt-1.5 text-xs text-[#8E1B26]">{photoError}</p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={savingSettings}
                  data-testid="organizer-save-settings-btn"
                  className="w-full bg-[#3B070C] text-[#F5EFEA] font-sans text-[11px] font-semibold uppercase tracking-[0.2em] py-3.5 px-5 hover:bg-[#5A1219] disabled:opacity-60 transition-colors cursor-pointer"
                >
                  {copy.saveSettingsBtn}
                </button>

                {settingsSaved && (
                  <p
                    data-testid="organizer-settings-saved-msg"
                    className="text-xs font-sans text-[#245A36] text-center"
                  >
                    {copy.settingsSavedMsg}
                  </p>
                )}

                <p className="pt-2 border-t border-[#EAE0DA] font-sans text-[11px] leading-relaxed text-[#855459]">
                  {copy.cloudSyncNoteBody}
                </p>
              </form>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
