export type LanguageCode = 'en' | 'ka';

export type RsvpStatus = 'attending' | 'declined';

export interface WeddingRsvpEntry {
  id: string;
  guestName: string;
  status: RsvpStatus;
  guestCount: number;
  comment: string;
  clientToken: string;
  createdAt: string;
  updatedAt: string;
}

export interface WeddingRsvpFormInput {
  guestName: string;
  status: RsvpStatus;
  guestCount: number;
  comment: string;
}

export interface WeddingSettings {
  id: 'main';
  locationName: string;
  locationRegion: string;
  heroImage: string;
  updatedAt: string;
}

export interface WeddingRsvpStats {
  totalResponses: number;
  attendingResponses: number;
  declinedResponses: number;
  totalGuestsComing: number;
}

export type RsvpFilterType = 'all' | 'attending' | 'declined';

export interface CountdownParts {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isPast: boolean;
}

export type ActiveModalType = null | 'love-story' | 'google-maps';
