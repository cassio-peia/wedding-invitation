import React, { useEffect, useState } from 'react';
import { Check, Edit3, Heart, Minus, Plus } from 'lucide-react';
import holdingHandsImg from '../assets/images/ella_luca_holding_hands_1796725096488.jpg';
import type { WeddingCopy } from '../i18n/translations';
import type {
  CountdownParts,
  LanguageCode,
  RsvpStatus,
  WeddingRsvpEntry,
  WeddingRsvpFormInput,
} from '../types/wedding';
import {
  computeWeddingCountdown,
  padCountdownUnit,
  validateWeddingRsvpInput,
} from '../utils/weddingLogic';

interface CountdownRsvpSectionProps {
  lang: LanguageCode;
  copy: WeddingCopy['countdownRsvp'];
  existingRsvp: WeddingRsvpEntry | null;
  onSubmitRsvp: (
    input: WeddingRsvpFormInput,
    editingId: string | null,
  ) => Promise<WeddingRsvpEntry>;
}

export function CountdownRsvpSection({
  lang,
  copy,
  existingRsvp,
  onSubmitRsvp,
}: CountdownRsvpSectionProps) {
  const [countdown, setCountdown] = useState<CountdownParts>(() =>
    computeWeddingCountdown(Date.now()),
  );

  const [isEditing, setIsEditing] = useState<boolean>(() => !existingRsvp);
  const [editingId, setEditingId] = useState<string | null>(
    () => existingRsvp?.id ?? null,
  );

  const [guestName, setGuestName] = useState<string>(
    () => existingRsvp?.guestName ?? '',
  );
  const [status, setStatus] = useState<RsvpStatus>(
    () => existingRsvp?.status ?? 'attending',
  );
  const [guestCount, setGuestCount] = useState<number>(() =>
    existingRsvp?.status === 'attending'
      ? Math.max(1, existingRsvp.guestCount || 1)
      : 1,
  );
  const [comment, setComment] = useState<string>(
    () => existingRsvp?.comment ?? '',
  );

  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setCountdown(computeWeddingCountdown(Date.now()));
    }, 1000);
    return () => window.clearInterval(interval);
  }, []);

  useEffect(() => {
    if (!existingRsvp && !isEditing) {
      setEditingId(null);
      setGuestName('');
      setStatus('attending');
      setGuestCount(1);
      setComment('');
      setIsEditing(true);
      return;
    }
    if (existingRsvp && !guestName && !isEditing) {
      setEditingId(existingRsvp.id);
      setGuestName(existingRsvp.guestName);
      setStatus(existingRsvp.status);
      setGuestCount(
        existingRsvp.status === 'attending'
          ? Math.max(1, existingRsvp.guestCount || 1)
          : 1,
      );
      setComment(existingRsvp.comment);
    }
  }, [existingRsvp, guestName, isEditing]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);

    const check = validateWeddingRsvpInput(
      {
        guestName,
        status,
        guestCount: status === 'attending' ? guestCount : 0,
        comment,
      },
      lang,
    );

    if (!check.valid) {
      setFormError(check.error || copy.saveErrorFallback);
      return;
    }

    setSubmitting(true);
    try {
      const saved = await onSubmitRsvp(check.normalized, editingId);
      setEditingId(saved.id);
      setIsEditing(false);
    } catch (err) {
      setFormError(
        err instanceof Error ? err.message : copy.saveErrorFallback,
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleStartEdit = () => {
    if (!existingRsvp) return;
    setEditingId(existingRsvp.id);
    setGuestName(existingRsvp.guestName);
    setStatus(existingRsvp.status);
    setGuestCount(
      existingRsvp.status === 'attending'
        ? Math.max(1, existingRsvp.guestCount || 1)
        : 1,
    );
    setComment(existingRsvp.comment);
    setFormError(null);
    setIsEditing(true);
  };

  const handleAddAnotherGuest = () => {
    setEditingId(null);
    setGuestName('');
    setStatus('attending');
    setGuestCount(1);
    setComment('');
    setFormError(null);
    setIsEditing(true);
  };

  return (
    <section
      id="rsvp-section"
      aria-label="Countdown and Wedding RSVP"
      className="w-full max-w-[460px] mx-auto px-6 pt-12 pb-10 flex flex-col items-center"
    >
      {/* Countdown Heading */}
      <h2 className="font-script-title text-[2.65rem] sm:text-[3.25rem] leading-tight text-[#F5EFEA] text-center">
        {copy.countdownTitle}
      </h2>

      {/* Live 4-Column Countdown Timer */}
      <div
        data-testid="wedding-countdown"
        className="mt-7 w-full grid grid-cols-4 gap-2 sm:gap-3 text-center"
      >
        {[
          { label: copy.days, value: padCountdownUnit(countdown.days) },
          { label: copy.hours, value: padCountdownUnit(countdown.hours) },
          { label: copy.minutes, value: padCountdownUnit(countdown.minutes) },
          { label: copy.seconds, value: padCountdownUnit(countdown.seconds) },
        ].map((unit) => (
          <div
            key={unit.label}
            className="border border-[#D8B4B8]/30 bg-[#2C0509]/70 py-3.5 px-1.5 flex flex-col items-center"
          >
            <span className="font-editorial-serif text-2xl sm:text-3xl text-[#F5EFEA] tabular-nums">
              {unit.value}
            </span>
            <span className="mt-1 font-sans text-[9px] uppercase tracking-[0.18em] text-[#D8B4B8]">
              {unit.label}
            </span>
          </div>
        ))}
      </div>

      {/* Ornate Ivory Frame Holding Hands Portrait */}
      <div className="mt-9 w-full max-w-[295px] bg-[#F5EFEA] p-3 border-2 border-[#D4BFB2] shadow-[0_20px_44px_rgba(12,2,3,0.6)]">
        <div className="border border-[#B89892]/75 p-1.5">
          <img
            src={holdingHandsImg}
            alt="Close-up monochrome portrait of Ella and Luca holding hands"
            className="w-full aspect-[3/4] object-cover grayscale"
          />
        </div>
      </div>

      {/* Simplified & Refined Editorial RSVP Form */}
      <div className="mt-12 w-full flex flex-col items-center">
        <h2 className="font-script-title text-[3rem] sm:text-[3.5rem] leading-tight text-[#F5EFEA] text-center">
          {copy.rsvpTitle}
        </h2>

        <p className="mt-4 max-w-[350px] text-center font-editorial-body text-lg sm:text-xl leading-relaxed text-[#F5EFEA]/95">
          {copy.rsvpIntro}
        </p>

        {!isEditing && existingRsvp ? (
          <div
            data-testid="rsvp-confirmation-card"
            className="mt-7 w-full ivory-paper-card border border-[#D4BFB2] p-6 sm:p-7 shadow-[0_20px_44px_rgba(14,2,3,0.55)] text-center"
          >
            <div className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-[#3B070C] text-[#F5EFEA] mb-3">
              <Heart className="w-4 h-4" aria-hidden="true" />
            </div>

            <p className="font-sans text-[10px] uppercase tracking-[0.24em] text-[#6E252D]">
              {copy.rsvpReceived}
            </p>
            <h3 className="mt-1.5 font-editorial-serif text-2xl text-[#3B070C]">
              {existingRsvp.guestName}
            </h3>

            <div className="mt-4 space-y-1.5 text-sm font-editorial-body text-[#4A141A] border-y border-[#E1D2C9] py-3.5">
              <p>
                <span className="font-sans text-[10px] uppercase tracking-[0.16em] text-[#7B353C] mr-2">
                  {copy.responseLabel}
                </span>
                <strong>{copy.statusLabels[existingRsvp.status]}</strong>
              </p>
              {existingRsvp.status === 'attending' && (
                <p>
                  <span className="font-sans text-[10px] uppercase tracking-[0.16em] text-[#7B353C] mr-2">
                    {copy.guestCountResultLabel}
                  </span>
                  <strong>
                    {existingRsvp.guestCount} {copy.guestsWord}
                  </strong>
                </p>
              )}
              {existingRsvp.comment && (
                <p className="italic text-[#5D2128] pt-1">
                  &ldquo;{existingRsvp.comment}&rdquo;
                </p>
              )}
            </div>

            <div className="mt-5 flex flex-col sm:flex-row gap-2.5">
              <button
                type="button"
                onClick={handleStartEdit}
                data-testid="rsvp-edit-button"
                className="flex-1 inline-flex items-center justify-center gap-1.5 border border-[#3B070C]/40 text-[#3B070C] font-sans text-[10px] font-semibold uppercase tracking-[0.16em] py-3 px-4 hover:bg-[#3B070C] hover:text-[#F5EFEA] transition-colors cursor-pointer"
              >
                <Edit3 className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{copy.editResponse}</span>
              </button>
              <button
                type="button"
                onClick={handleAddAnotherGuest}
                data-testid="rsvp-another-button"
                className="flex-1 inline-flex items-center justify-center gap-1.5 bg-[#3B070C] text-[#F5EFEA] font-sans text-[10px] font-semibold uppercase tracking-[0.16em] py-3 px-4 hover:bg-[#571219] transition-colors cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{copy.addAnother}</span>
              </button>
            </div>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            data-testid="rsvp-form"
            className="mt-7 w-full border border-[#D8B4B8]/25 bg-[#2A0408]/65 p-5 sm:p-7 shadow-[0_24px_48px_rgba(10,1,2,0.5)] space-y-5"
            noValidate
          >
            {/* Full Name (Required) */}
            <div>
              <label
                htmlFor="rsvp-guest-name"
                className="block font-sans text-[11px] uppercase tracking-[0.18em] text-[#E6C9CC] mb-2"
              >
                {copy.nameLabel}{' '}
                <span className="text-[#FFD6DA]" aria-hidden="true">
                  {copy.nameRequiredBadge}
                </span>
              </label>
              <input
                id="rsvp-guest-name"
                name="guestName"
                type="text"
                value={guestName}
                onChange={(e) => setGuestName(e.target.value)}
                placeholder={copy.namePlaceholder}
                maxLength={100}
                required
                className="w-full bg-[#FAF5F0] text-[#3B070C] placeholder:text-[#967073] px-4 py-3.5 rounded-[2px] border border-[#DFCFC7] font-sans text-sm focus:outline-none focus:ring-2 focus:ring-[#D8B4B8] transition-shadow"
              />
            </div>

            {/* Attendance Status (Sleek Side-by-Side Choice Cards) */}
            <fieldset>
              <legend className="block font-sans text-[11px] uppercase tracking-[0.18em] text-[#E6C9CC] mb-2">
                {copy.attendingLegend}
              </legend>
              <div className="grid grid-cols-2 gap-2.5">
                {(['attending', 'declined'] as RsvpStatus[]).map((choice) => {
                  const selected = status === choice;
                  return (
                    <button
                      key={choice}
                      type="button"
                      onClick={() => setStatus(choice)}
                      aria-pressed={selected}
                      data-testid={
                        choice === 'attending'
                          ? 'attending-accept-btn'
                          : 'attending-decline-btn'
                      }
                      className={`flex items-center justify-center gap-2 px-3 py-3.5 rounded-[2px] border text-center font-sans text-xs tracking-wide transition-all cursor-pointer ${
                        selected
                          ? 'bg-[#FAF5F0] text-[#3B070C] border-[#FAF5F0] font-semibold shadow-[0_6px_16px_rgba(0,0,0,0.28)]'
                          : 'bg-[#3B070C]/55 text-[#F5EFEA]/90 border-[#D8B4B8]/30 hover:border-[#D8B4B8]/70'
                      }`}
                    >
                      <span>{copy.statusLabels[choice]}</span>
                      {selected && (
                        <Check className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      )}
                    </button>
                  );
                })}
              </div>
            </fieldset>

            {/* Bespoke Number of Guests Stepper (No native spin arrows) */}
            {status === 'attending' && (
              <div>
                <label
                  htmlFor="rsvp-guest-count"
                  className="block font-sans text-[11px] uppercase tracking-[0.18em] text-[#E6C9CC] mb-2"
                >
                  {copy.guestCountLabel}
                </label>
                <div className="flex items-center rounded-[2px] border border-[#DFCFC7] bg-[#FAF5F0] text-[#3B070C] overflow-hidden">
                  <button
                    type="button"
                    onClick={() => setGuestCount((prev) => Math.max(1, prev - 1))}
                    disabled={guestCount <= 1}
                    aria-label={copy.guestCountMinusAria}
                    data-testid="guest-count-minus"
                    className="w-12 h-12 flex items-center justify-center text-[#3B070C] hover:bg-[#EFE4DB] disabled:opacity-35 transition-colors cursor-pointer"
                  >
                    <Minus className="w-4 h-4" aria-hidden="true" />
                  </button>
                  <div className="flex-1 flex items-center justify-center gap-1.5 border-x border-[#E5D7CF] h-12">
                    <input
                      id="rsvp-guest-count"
                      name="guestCount"
                      type="number"
                      min={1}
                      max={10}
                      value={guestCount}
                      onChange={(e) => {
                        const val = parseInt(e.target.value, 10);
                        if (Number.isNaN(val)) {
                          setGuestCount(1);
                        } else {
                          setGuestCount(Math.min(10, Math.max(1, val)));
                        }
                      }}
                      className="w-10 text-center bg-transparent font-editorial-serif text-xl font-semibold text-[#3B070C] focus:outline-none tabular-nums [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                    />
                    <span className="font-sans text-xs text-[#7B353C]">
                      {copy.guestsWord}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setGuestCount((prev) => Math.min(10, prev + 1))}
                    disabled={guestCount >= 10}
                    aria-label={copy.guestCountPlusAria}
                    data-testid="guest-count-plus"
                    className="w-12 h-12 flex items-center justify-center text-[#3B070C] hover:bg-[#EFE4DB] disabled:opacity-35 transition-colors cursor-pointer"
                  >
                    <Plus className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            )}

            {/* Optional Comment */}
            <div>
              <label
                htmlFor="rsvp-comment"
                className="block font-sans text-[11px] uppercase tracking-[0.18em] text-[#E6C9CC] mb-2"
              >
                {copy.commentLabel}
              </label>
              <textarea
                id="rsvp-comment"
                name="comment"
                rows={3}
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder={copy.commentPlaceholder}
                maxLength={500}
                className="w-full bg-[#FAF5F0] text-[#3B070C] placeholder:text-[#967073] px-4 py-3 rounded-[2px] border border-[#DFCFC7] font-sans text-sm focus:outline-none focus:ring-2 focus:ring-[#D8B4B8] resize-none"
              />
            </div>

            {formError && (
              <p
                role="alert"
                data-testid="rsvp-form-error"
                className="text-xs font-sans text-[#FFD6DA] bg-[#66121A] border border-[#D8B4B8]/40 px-3.5 py-2.5"
              >
                {formError}
              </p>
            )}

            <button
              type="submit"
              disabled={submitting}
              data-testid="rsvp-submit-button"
              className="w-full bg-[#FAF5F0] text-[#3B070C] rounded-[2px] font-sans text-xs font-semibold uppercase tracking-[0.22em] py-4 px-6 border border-[#E5D7CF] hover:bg-[#D8B4B8] disabled:opacity-60 transition-colors cursor-pointer shadow-[0_12px_24px_rgba(0,0,0,0.35)]"
            >
              {submitting ? copy.savingBtn : copy.submitBtn}
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
