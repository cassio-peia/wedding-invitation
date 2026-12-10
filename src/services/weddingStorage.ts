import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  limit,
  onSnapshot,
  query,
  serverTimestamp,
  setDoc,
  Timestamp,
  updateDoc,
  where,
  type Unsubscribe,
} from 'firebase/firestore';
import {
  db,
  handleFirestoreError,
  OperationType,
} from '../firebase/client';
import type {
  WeddingRsvpEntry,
  WeddingRsvpFormInput,
  WeddingSettings,
} from '../types/wedding';
import {
  DEFAULT_LOCATION_NAME,
  DEFAULT_LOCATION_REGION,
  generateSafeId,
  validateWeddingRsvpInput,
} from '../utils/weddingLogic';

const RSVP_COLLECTION = 'weddingRsvps';
const SETTINGS_COLLECTION = 'weddingSettings';
const SETTINGS_DOC_ID = 'main';

const LOCAL_RSVPS_KEY = 'ella_luca_wedding_rsvps_v2';
const LOCAL_MY_RSVP_ID_KEY = 'ella_luca_my_rsvp_id_v2';
const LOCAL_SETTINGS_KEY = 'ella_luca_wedding_settings_v1';
const CLIENT_TOKEN_KEY = 'ella_luca_client_token_v1';

export function getOrCreateWeddingClientToken(): string {
  try {
    const existing = window.localStorage.getItem(CLIENT_TOKEN_KEY);
    if (existing && /^[a-zA-Z0-9_-]{8,64}$/.test(existing)) {
      return existing;
    }
    const created = generateSafeId('tok').slice(0, 32);
    window.localStorage.setItem(CLIENT_TOKEN_KEY, created);
    return created;
  } catch {
    return 'guest_token_fallback';
  }
}

export function loadLocalWeddingRsvps(): WeddingRsvpEntry[] {
  try {
    const raw = window.localStorage.getItem(LOCAL_RSVPS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (item): item is WeddingRsvpEntry =>
        Boolean(item) &&
        typeof item.id === 'string' &&
        typeof item.guestName === 'string' &&
        (item.status === 'attending' || item.status === 'declined'),
    );
  } catch {
    return [];
  }
}

export function saveLocalWeddingRsvps(entries: WeddingRsvpEntry[]): void {
  try {
    window.localStorage.setItem(LOCAL_RSVPS_KEY, JSON.stringify(entries));
  } catch {
    // Ignore storage quota errors
  }
}

export function loadMyWeddingRsvpId(): string | null {
  try {
    return window.localStorage.getItem(LOCAL_MY_RSVP_ID_KEY);
  } catch {
    return null;
  }
}

export function saveMyWeddingRsvpId(id: string | null): void {
  try {
    if (id) {
      window.localStorage.setItem(LOCAL_MY_RSVP_ID_KEY, id);
    } else {
      window.localStorage.removeItem(LOCAL_MY_RSVP_ID_KEY);
    }
  } catch {
    // Ignore storage quota errors
  }
}

export function getDefaultWeddingSettings(): WeddingSettings {
  return {
    id: 'main',
    locationName: DEFAULT_LOCATION_NAME,
    locationRegion: DEFAULT_LOCATION_REGION,
    heroImage: '',
    updatedAt: new Date().toISOString(),
  };
}

export function loadLocalWeddingSettings(): WeddingSettings {
  const defaults = getDefaultWeddingSettings();
  try {
    const raw = window.localStorage.getItem(LOCAL_SETTINGS_KEY);
    if (!raw) return defaults;
    const parsed = JSON.parse(raw) as Partial<WeddingSettings>;
    return {
      id: 'main',
      locationName:
        typeof parsed.locationName === 'string' && parsed.locationName.trim()
          ? parsed.locationName.trim().slice(0, 140)
          : defaults.locationName,
      locationRegion:
        typeof parsed.locationRegion === 'string'
          ? parsed.locationRegion.trim().slice(0, 140)
          : defaults.locationRegion,
      heroImage:
        typeof parsed.heroImage === 'string'
          ? parsed.heroImage.slice(0, 350000)
          : '',
      updatedAt:
        typeof parsed.updatedAt === 'string'
          ? parsed.updatedAt
          : defaults.updatedAt,
    };
  } catch {
    return defaults;
  }
}

export function saveLocalWeddingSettings(settings: WeddingSettings): void {
  try {
    window.localStorage.setItem(LOCAL_SETTINGS_KEY, JSON.stringify(settings));
  } catch {
    // Ignore storage quota errors
  }
}

function timestampToIso(value: unknown): string {
  if (value instanceof Timestamp) {
    return value.toDate().toISOString();
  }
  if (typeof value === 'string') return value;
  return new Date().toISOString();
}

export function subscribeWeddingRsvps(
  onData: (entries: WeddingRsvpEntry[]) => void,
  onError?: (err: unknown) => void,
): Unsubscribe {
  if (!db) {
    onData(loadLocalWeddingRsvps());
    return () => {};
  }

  const rsvpQuery = query(
    collection(db, RSVP_COLLECTION),
    where('status', 'in', ['attending', 'declined']),
    limit(200),
  );

  return onSnapshot(
    rsvpQuery,
    (snapshot) => {
      const items: WeddingRsvpEntry[] = [];
      snapshot.forEach((docSnap) => {
        const data = docSnap.data();
        if (!data || typeof data.guestName !== 'string') return;
        const status =
          data.status === 'declined' ? 'declined' : 'attending';
        const rawCount =
          typeof data.guestCount === 'number' && Number.isFinite(data.guestCount)
            ? Math.trunc(data.guestCount)
            : 1;
        const guestCount =
          status === 'declined' ? 0 : Math.min(10, Math.max(1, rawCount));

        items.push({
          id: docSnap.id,
          guestName: data.guestName,
          status,
          guestCount,
          comment: typeof data.comment === 'string' ? data.comment : '',
          clientToken:
            typeof data.clientToken === 'string' ? data.clientToken : '',
          createdAt: timestampToIso(data.createdAt),
          updatedAt: timestampToIso(data.updatedAt),
        });
      });

      items.sort(
        (a, b) =>
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
      );

      saveLocalWeddingRsvps(items);
      onData(items);
    },
    (error) => {
      handleFirestoreError(error, OperationType.LIST, RSVP_COLLECTION);
      onData(loadLocalWeddingRsvps());
      if (onError) onError(error);
    },
  );
}

export async function submitOrUpdateWeddingRsvp(
  input: WeddingRsvpFormInput,
  existingId: string | null,
  options?: { setAsMyRsvp?: boolean },
): Promise<WeddingRsvpEntry> {
  const { valid, error, normalized } = validateWeddingRsvpInput(input);
  if (!valid) {
    throw new Error(error || 'Please complete your RSVP details.');
  }

  const setAsMine = options?.setAsMyRsvp ?? true;
  const existingList = loadLocalWeddingRsvps();
  const prevMatch = existingId
    ? existingList.find((item) => item.id === existingId)
    : undefined;

  const clientToken = prevMatch?.clientToken || getOrCreateWeddingClientToken();
  const nowIso = new Date().toISOString();
  const rsvpId = existingId || generateSafeId('rsvp');

  const localEntry: WeddingRsvpEntry = {
    id: rsvpId,
    guestName: normalized.guestName,
    status: normalized.status,
    guestCount: normalized.guestCount,
    comment: normalized.comment,
    clientToken,
    createdAt: prevMatch?.createdAt || nowIso,
    updatedAt: nowIso,
  };

  const filtered = existingList.filter((item) => item.id !== rsvpId);
  saveLocalWeddingRsvps([localEntry, ...filtered]);
  if (setAsMine) {
    saveMyWeddingRsvpId(rsvpId);
  }

  if (!db) {
    return localEntry;
  }

  const docRef = doc(db, RSVP_COLLECTION, rsvpId);

  try {
    if (existingId) {
      await updateDoc(docRef, {
        guestName: normalized.guestName,
        status: normalized.status,
        guestCount: normalized.guestCount,
        comment: normalized.comment,
        updatedAt: serverTimestamp(),
      });
    } else {
      await setDoc(docRef, {
        id: rsvpId,
        guestName: normalized.guestName,
        status: normalized.status,
        guestCount: normalized.guestCount,
        comment: normalized.comment,
        clientToken,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    }
    return localEntry;
  } catch (err) {
    if (existingId) {
      try {
        await setDoc(docRef, {
          id: rsvpId,
          guestName: normalized.guestName,
          status: normalized.status,
          guestCount: normalized.guestCount,
          comment: normalized.comment,
          clientToken,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
        return localEntry;
      } catch (createErr) {
        handleFirestoreError(
          createErr,
          OperationType.CREATE,
          `${RSVP_COLLECTION}/${rsvpId}`,
        );
      }
    } else {
      handleFirestoreError(
        err,
        OperationType.CREATE,
        `${RSVP_COLLECTION}/${rsvpId}`,
      );
    }
    return localEntry;
  }
}

export async function deleteWeddingRsvp(rsvpId: string): Promise<void> {
  const updated = loadLocalWeddingRsvps().filter((item) => item.id !== rsvpId);
  saveLocalWeddingRsvps(updated);
  if (loadMyWeddingRsvpId() === rsvpId) {
    saveMyWeddingRsvpId(null);
  }

  if (!db) return;
  try {
    await deleteDoc(doc(db, RSVP_COLLECTION, rsvpId));
  } catch (err) {
    handleFirestoreError(
      err,
      OperationType.DELETE,
      `${RSVP_COLLECTION}/${rsvpId}`,
    );
  }
}

export function subscribeWeddingSettings(
  onData: (settings: WeddingSettings) => void,
  onError?: (err: unknown) => void,
): Unsubscribe {
  if (!db) {
    onData(loadLocalWeddingSettings());
    return () => {};
  }

  const settingsRef = doc(db, SETTINGS_COLLECTION, SETTINGS_DOC_ID);
  return onSnapshot(
    settingsRef,
    (docSnap) => {
      if (!docSnap.exists()) {
        onData(loadLocalWeddingSettings());
        return;
      }
      const data = docSnap.data();
      const defaults = getDefaultWeddingSettings();
      const next: WeddingSettings = {
        id: 'main',
        locationName:
          typeof data.locationName === 'string' && data.locationName.trim()
            ? data.locationName.trim().slice(0, 140)
            : defaults.locationName,
        locationRegion:
          typeof data.locationRegion === 'string'
            ? data.locationRegion.trim().slice(0, 140)
            : '',
        heroImage:
          typeof data.heroImage === 'string'
            ? data.heroImage.slice(0, 350000)
            : '',
        updatedAt: timestampToIso(data.updatedAt),
      };
      saveLocalWeddingSettings(next);
      onData(next);
    },
    (error) => {
      handleFirestoreError(
        error,
        OperationType.GET,
        `${SETTINGS_COLLECTION}/${SETTINGS_DOC_ID}`,
      );
      onData(loadLocalWeddingSettings());
      if (onError) onError(error);
    },
  );
}

export async function saveWeddingSettings(input: {
  locationName: string;
  locationRegion: string;
  heroImage: string;
}): Promise<WeddingSettings> {
  const locationName =
    input.locationName.trim().slice(0, 140) || DEFAULT_LOCATION_NAME;
  const locationRegion = input.locationRegion.trim().slice(0, 140);
  const heroImage = input.heroImage.trim().slice(0, 350000);

  const nextSettings: WeddingSettings = {
    id: 'main',
    locationName,
    locationRegion,
    heroImage,
    updatedAt: new Date().toISOString(),
  };

  saveLocalWeddingSettings(nextSettings);

  if (!db) {
    return nextSettings;
  }

  const settingsRef = doc(db, SETTINGS_COLLECTION, SETTINGS_DOC_ID);
  try {
    const existing = await getDoc(settingsRef);
    if (existing.exists()) {
      await updateDoc(settingsRef, {
        locationName,
        locationRegion,
        heroImage,
        updatedAt: serverTimestamp(),
      });
    } else {
      await setDoc(settingsRef, {
        id: SETTINGS_DOC_ID,
        locationName,
        locationRegion,
        heroImage,
        updatedAt: serverTimestamp(),
      });
    }
    return nextSettings;
  } catch (err) {
    handleFirestoreError(
      err,
      OperationType.WRITE,
      `${SETTINGS_COLLECTION}/${SETTINGS_DOC_ID}`,
    );
    return nextSettings;
  }
}

export function compressImageFileToDataUri(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Unable to read image file.'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('Invalid image file.'));
      img.onload = () => {
        const maxSide = 960;
        let width = img.naturalWidth || img.width;
        let height = img.naturalHeight || img.height;

        if (width > maxSide || height > maxSide) {
          if (width >= height) {
            height = Math.round((height * maxSide) / width);
            width = maxSide;
          } else {
            width = Math.round((width * maxSide) / height);
            height = maxSide;
          }
        }

        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          reject(new Error('Canvas compression unavailable.'));
          return;
        }
        ctx.drawImage(img, 0, 0, width, height);

        let quality = 0.8;
        let dataUri = canvas.toDataURL('image/jpeg', quality);
        while (dataUri.length > 320000 && quality > 0.35) {
          quality -= 0.12;
          dataUri = canvas.toDataURL('image/jpeg', quality);
        }

        if (dataUri.length > 345000) {
          reject(new Error('Image is still too large after compression.'));
          return;
        }
        resolve(dataUri);
      };
      img.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  });
}
