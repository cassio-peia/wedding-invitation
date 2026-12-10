import type {
  CountdownParts,
  LanguageCode,
  RsvpFilterType,
  WeddingRsvpEntry,
  WeddingRsvpFormInput,
  WeddingRsvpStats,
} from '../types/wedding';

// 29 August 2027, 4:30 PM CEST (Lake Garda, Italy)
export const WEDDING_CEREMONY_ISO = '2027-08-29T16:30:00+02:00';
export const WEDDING_DATE_DISPLAY = '29 | 08 | 2027';
export const DEFAULT_LOCATION_NAME = 'Isola del Garda';
export const DEFAULT_LOCATION_REGION = 'Lake Garda, Italy';
export const ORGANIZER_PIN = '2712';

export function computeWeddingCountdown(
  nowMs: number,
  targetIso: string = WEDDING_CEREMONY_ISO,
): CountdownParts {
  const targetMs = new Date(targetIso).getTime();
  if (!Number.isFinite(targetMs) || !Number.isFinite(nowMs)) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isPast: false };
  }

  const diffMs = targetMs - nowMs;
  if (diffMs <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isPast: true };
  }

  const totalSeconds = Math.floor(diffMs / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return { days, hours, minutes, seconds, isPast: false };
}

export function padCountdownUnit(value: number): string {
  const safe = Math.max(0, Math.floor(value));
  return safe < 10 ? `0${safe}` : String(safe);
}

export function validateWeddingRsvpInput(
  input: WeddingRsvpFormInput,
  lang: LanguageCode = 'en',
): { valid: boolean; error?: string; normalized: WeddingRsvpFormInput } {
  const guestName = input.guestName.trim().slice(0, 100);
  const comment = input.comment.trim().slice(0, 500);
  const status = input.status === 'declined' ? 'declined' : 'attending';

  const rawCount = Number.isFinite(input.guestCount)
    ? Math.trunc(input.guestCount)
    : 1;
  const guestCount =
    status === 'declined' ? 0 : Math.min(10, Math.max(1, rawCount));

  if (!guestName) {
    return {
      valid: false,
      error:
        lang === 'ka'
          ? 'გთხოვთ, აუცილებლად მიუთითოთ თქვენი სახელი და გვარი.'
          : 'Please enter your full name before submitting.',
      normalized: { guestName, status, guestCount, comment },
    };
  }

  return {
    valid: true,
    normalized: { guestName, status, guestCount, comment },
  };
}

export function computeRsvpStats(
  entries: WeddingRsvpEntry[],
): WeddingRsvpStats {
  let attendingResponses = 0;
  let declinedResponses = 0;
  let totalGuestsComing = 0;

  for (const item of entries) {
    if (item.status === 'attending') {
      attendingResponses += 1;
      totalGuestsComing += Math.max(1, Math.min(10, Math.trunc(item.guestCount || 1)));
    } else {
      declinedResponses += 1;
    }
  }

  return {
    totalResponses: entries.length,
    attendingResponses,
    declinedResponses,
    totalGuestsComing,
  };
}

export function filterAndSearchRsvps(
  entries: WeddingRsvpEntry[],
  filter: RsvpFilterType,
  searchQuery: string,
): WeddingRsvpEntry[] {
  const q = searchQuery.trim().toLowerCase();
  return entries.filter((item) => {
    if (filter !== 'all' && item.status !== filter) return false;
    if (!q) return true;
    return (
      item.guestName.toLowerCase().includes(q) ||
      item.comment.toLowerCase().includes(q)
    );
  });
}

export function formatGuestListForClipboard(
  entries: WeddingRsvpEntry[],
  lang: LanguageCode = 'ka',
): string {
  if (entries.length === 0) {
    return lang === 'ka' ? 'სია ცარიელია.' : 'Guest list is empty.';
  }
  const stats = computeRsvpStats(entries);
  const header =
    lang === 'ka'
      ? `სტუმრების სია (${stats.totalResponses} პასუხი | მოდის: ${stats.totalGuestsComing} სტუმარი)`
      : `Guest List (${stats.totalResponses} responses | Attending headcount: ${stats.totalGuestsComing})`;
  const rows = entries.map((item, idx) => {
    const statusText =
      item.status === 'attending'
        ? lang === 'ka'
          ? `მოვდივარ (${item.guestCount} ადამიანი)`
          : `Attending (${item.guestCount})`
        : lang === 'ka'
          ? 'ვერ მოვდივარ'
          : 'Declined';
    const notePart = item.comment ? ` — ${item.comment}` : '';
    return `${idx + 1}. ${item.guestName} — ${statusText}${notePart}`;
  });
  return [header, '', ...rows].join('\n');
}

export function verifyOrganizerPin(pinAttempt: string): boolean {
  return pinAttempt.trim() === ORGANIZER_PIN;
}

export function shouldSkipSplashFromSearch(search: string): boolean {
  if (!search) return false;
  try {
    const params = new URLSearchParams(search);
    const val = params.get('autostart');
    return val === '1' || val === 'true';
  } catch {
    return false;
  }
}

export function resolveInitialLanguage(
  search: string,
  storedLang?: string | null,
): LanguageCode {
  try {
    const params = new URLSearchParams(search);
    const queryLang = params.get('lang');
    if (queryLang === 'ka' || queryLang === 'en') {
      return queryLang;
    }
  } catch {
    // ignore invalid query strings
  }
  if (storedLang === 'ka' || storedLang === 'en') {
    return storedLang;
  }
  return 'en';
}

export function generateSafeId(prefix: string): string {
  const rand = Math.random().toString(36).slice(2, 10);
  const ts = Date.now().toString(36);
  return `${prefix}_${ts}_${rand}`.replace(/[^a-zA-Z0-9_-]/g, '');
}
