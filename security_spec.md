# Security Specification — Law Study BD

## 1. Data Invariants
1. Every document lives strictly under `/users/{userId}` and is readable/writable **only** by the authenticated, email-verified user whose `request.auth.uid == userId`.
2. User PII (`email`, `displayName`) is stored solely in `/users/{userId}` and never exposed via blanket reads or list queries.
3. Every subcollection document stores `ownerId == request.auth.uid` (immutable after creation) and is validated via a dedicated `isValid[Entity]()` helper on both `create` and `update`.
4. All document IDs are validated by `isValidId(id)` (`^[a-zA-Z0-9_\-]+$`, max 128 chars) on single-document operations (`get`, `create`, `update`, `delete`).
5. All `allow list` rules explicitly verify `resource.data.ownerId == request.auth.uid` (never delegating security to client queries).
6. Completed `examAttempts` are terminal/immutable (`allow update: if false`).
7. Timestamps (`createdAt`, `updatedAt`) strictly require `request.time` on creation/update and immutability of `createdAt`.
8. Arrays (`options` max 4, `questionIds` max 100, `answers` max 100) have hard size caps and first-element type validation.
9. PDF binary storage rules (`/users/{userId}/pdfs/{pdfId}/{fileName}`) enforce owner-only access, `application/pdf` MIME type, and 25 MB max size.

## 2. The "Dirty Dozen" Attack Payloads (All Must Yield `PERMISSION_DENIED`)
1. Unauthenticated read of `/users/u1/studyItems/item1`.
2. Cross-user read: `u2` attempting `get` on `/users/u1`.
3. Cross-user list: `u2` attempting `list` on `/users/u1/studyItems`.
4. Email unverified write: `u1` with `email_verified: false` attempting `create` on `/users/u1/laws/l1`.
5. Identity spoofing: `u1` creating `/users/u1/notes/n1` with `ownerId: "u2"`.
6. Shadow field injection: `u1` creating `/users/u1/laws/l1` with extra field `isAdmin: true`.
7. Owner tampering on update: `u1` updating `/users/u1/laws/l1` changing `ownerId`.
8. Value poisoning on update: `u1` updating `/users/u1/studyItems/s1` setting `title` to a 5000-char string.
9. Array overflow: `u1` creating `/users/u1/studyItems/s1` with 10 MCQ `options`.
10. ID poisoning: `u1` creating `/users/u1/notes/invalid$$id$with$symbols`.
11. Timestamp forgery: `u1` creating `/users/u1/notes/n1` with a forged past `createdAt` instead of `request.time`.
12. Terminal state tampering: `u1` attempting `update` on `/users/u1/examAttempts/e1`.
