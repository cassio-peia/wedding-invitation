import test from 'node:test';
import assert from 'node:assert/strict';
import {
  computeRsvpStats,
  computeWeddingCountdown,
  filterAndSearchRsvps,
  formatGuestListForClipboard,
  padCountdownUnit,
  resolveInitialLanguage,
  shouldSkipSplashFromSearch,
  validateWeddingRsvpInput,
  verifyOrganizerPin,
  WEDDING_CEREMONY_ISO,
} from './weddingLogic.ts';
import type { WeddingRsvpEntry } from '../types/wedding.ts';

test('computeWeddingCountdown calculates exact days, hours, minutes, seconds before ceremony', () => {
  const targetMs = new Date(WEDDING_CEREMONY_ISO).getTime();
  const sampleNow = targetMs - ((12 * 86400 + 5 * 3600 + 42 * 60 + 9) * 1000);
  const result = computeWeddingCountdown(sampleNow);
  assert.deepEqual(result, {
    days: 12,
    hours: 5,
    minutes: 42,
    seconds: 9,
    isPast: false,
  });
});

test('computeWeddingCountdown clamps to zeros once ceremony time passes', () => {
  const targetMs = new Date(WEDDING_CEREMONY_ISO).getTime();
  const result = computeWeddingCountdown(targetMs + 60_000);
  assert.deepEqual(result, {
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
    isPast: true,
  });
});

test('padCountdownUnit zero-pads single digits and keeps multi-digit days', () => {
  assert.equal(padCountdownUnit(4), '04');
  assert.equal(padCountdownUnit(29), '29');
  assert.equal(padCountdownUnit(312), '312');
});

test('validateWeddingRsvpInput enforces name, clamps guestCount 1..10 when attending, and 0 when declined', () => {
  const missingNameKa = validateWeddingRsvpInput(
    { guestName: '  ', status: 'attending', guestCount: 2, comment: '' },
    'ka',
  );
  assert.equal(missingNameKa.valid, false);
  assert.ok(missingNameKa.error?.includes('გთხოვთ'));

  const validAttend = validateWeddingRsvpInput({
    guestName: '  Nino Beridze ',
    status: 'attending',
    guestCount: 3,
    comment: ' Excited! ',
  });
  assert.equal(validAttend.valid, true);
  assert.equal(validAttend.normalized.guestName, 'Nino Beridze');
  assert.equal(validAttend.normalized.guestCount, 3);
  assert.equal(validAttend.normalized.comment, 'Excited!');

  const validDecline = validateWeddingRsvpInput({
    guestName: 'Luca',
    status: 'declined',
    guestCount: 4,
    comment: 'Sorry!',
  });
  assert.equal(validDecline.valid, true);
  assert.equal(validDecline.normalized.guestCount, 0);
});

test('computeRsvpStats and filterAndSearchRsvps compute totals and match queries', () => {
  const sample: WeddingRsvpEntry[] = [
    {
      id: '1',
      guestName: 'Ana Kapanadze',
      status: 'attending',
      guestCount: 3,
      comment: 'See you at Lake Garda!',
      clientToken: 'tok_11111111',
      createdAt: '2026-01-01T00:00:00Z',
      updatedAt: '2026-01-01T00:00:00Z',
    },
    {
      id: '2',
      guestName: 'Giorgi Maisuradze',
      status: 'declined',
      guestCount: 0,
      comment: 'Warmest wishes',
      clientToken: 'tok_22222222',
      createdAt: '2026-01-02T00:00:00Z',
      updatedAt: '2026-01-02T00:00:00Z',
    },
  ];

  const stats = computeRsvpStats(sample);
  assert.deepEqual(stats, {
    totalResponses: 2,
    attendingResponses: 1,
    declinedResponses: 1,
    totalGuestsComing: 3,
  });

  assert.equal(filterAndSearchRsvps(sample, 'attending', '').length, 1);
  assert.equal(filterAndSearchRsvps(sample, 'all', 'garda').length, 1);
  assert.equal(filterAndSearchRsvps(sample, 'declined', 'giorgi').length, 1);

  const formatted = formatGuestListForClipboard(sample, 'ka');
  assert.ok(formatted.includes('Ana Kapanadze'));
  assert.ok(formatted.includes('3 ადამიანი'));
});

test('verifyOrganizerPin validates PIN 2712 cleanly', () => {
  assert.equal(verifyOrganizerPin('2712'), true);
  assert.equal(verifyOrganizerPin(' 2712 '), true);
  assert.equal(verifyOrganizerPin('1234'), false);
});

test('shouldSkipSplashFromSearch and resolveInitialLanguage work as expected', () => {
  assert.equal(shouldSkipSplashFromSearch('?autostart=1'), true);
  assert.equal(shouldSkipSplashFromSearch(''), false);
  assert.equal(resolveInitialLanguage('?lang=ka', 'en'), 'ka');
  assert.equal(resolveInitialLanguage('', 'ka'), 'ka');
  assert.equal(resolveInitialLanguage('', null), 'en');
});
