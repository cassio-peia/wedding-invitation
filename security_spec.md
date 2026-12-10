# Security Specification — Ella & Luca Wedding Invitation

## Collections
- `/weddingRsvps/{rsvpId}`
  - Public wedding RSVP intake collection (guests submit RSVP without OAuth login; Organizer manages via PIN-gated UI).
  - Read (`get`): Allowed for valid document ID (`^[a-zA-Z0-9_\-]+$`, <= 128 chars).
  - Read (`list`): Scoped query requiring `status in ['attending', 'declined']` and `request.query.limit != null && request.query.limit <= 200`.
  - Create: Enforces exact field list (`hasAll` + `hasOnly`), `id == rsvpId`, non-empty `guestName` (1..100), `status` in `['attending', 'declined']`, `guestCount` int (`1..10` if attending, `0` if declined), `comment` (<= 500), `clientToken` (8..64 alphanumeric/`_`/`-`), and `createdAt == request.time && updatedAt == request.time`.
  - Update: Preserves immutable `id`, `clientToken`, `createdAt`; enforces `updatedAt == request.time`; restricts mutable keys to `['guestName', 'status', 'guestCount', 'comment', 'updatedAt']`.
  - Delete: Allowed by valid document ID when `existing().status in ['attending', 'declined']`.
- `/weddingSettings/{settingId}`
  - Shared venue location & main photo settings (`settingId == 'main'`).
  - Read (`get`), Create, Update restricted strictly to `settingId == 'main'`, bounded string sizes (`locationName` 1..140, `locationRegion` <= 140, `heroImage` <= 350000), and `updatedAt == request.time`.
- `/test/connection`
  - Read-only `get` endpoint for client connectivity verification.
- Global catch-all `/{document=**}`
  - Default-deny (`allow read, write: if false`).
