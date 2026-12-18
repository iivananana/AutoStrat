# AUTOSTRAT Firestore Security Specification

## 1. Data Invariants
1. **Strict Ownership Isolation (PII Protection):** `/users/{userId}` documents contain user email and preferences and are readable and writable ONLY by the authenticated owner (`request.auth.uid == userId`).
2. **Verified Email Gate on Writes:** All persistent Firestore writes require `request.auth != null && request.auth.token.email_verified == true`.
3. **Subcollection Parent Integrity (Master Gate):** A `/users/{userId}/scenarios/{scenarioId}` document may only be created if `ownerId == request.auth.uid == userId` and `/users/{userId}` exists (`exists(...)`).
4. **Immutable Identity & Temporal Integrity:** `uid`, `ownerId`, and `createdAt` cannot be modified after creation. `createdAt == request.time` on create; `updatedAt == request.time` on create and update.
5. **Strict Schema & No Ghost Fields:** Both create (`keys().hasAll(...) && keys().hasOnly(...)`) and update (`affectedKeys().hasOnly(...)`) enforce exact allowed fields, types, and string length bounds.
6. **ID Poisoning Defense:** Document path IDs (`userId`, `scenarioId`) must satisfy `isValidId()` (`^[a-zA-Z0-9_\-]+$` and length <= 128).

## 2. Adversarial Test Payloads ("Dirty Dozen")
1. **Unauthenticated Read:** `GET /users/userA` with `auth == null` -> `PERMISSION_DENIED`.
2. **Cross-User Profile Read (PII Leak):** `GET /users/userA` with `auth.uid == 'userB'` -> `PERMISSION_DENIED`.
3. **Unverified Email Create:** `CREATE /users/userA` with `email_verified == false` -> `PERMISSION_DENIED`.
4. **Shadow/Ghost Field Injection:** `CREATE /users/userA` including `{ isAdmin: true }` -> `PERMISSION_DENIED`.
5. **Privilege Role Escalation on Update:** `UPDATE /users/userA` attempting to add `{ role: 'admin' }` -> `PERMISSION_DENIED`.
6. **Forged Timestamp on Create:** `CREATE /users/userA` with client-supplied past `createdAt` (`!= request.time`) -> `PERMISSION_DENIED`.
7. **Immutable Field Tampering:** `UPDATE /users/userA/scenarios/scen1` modifying `ownerId` or `createdAt` -> `PERMISSION_DENIED`.
8. **ID Poisoning:** `CREATE /users/userA/scenarios/../../../bad$id` or >128 chars -> `PERMISSION_DENIED`.
9. **Oversized String DoS:** `CREATE /users/userA/scenarios/scen1` with `name.size() == 5000` -> `PERMISSION_DENIED`.
10. **Cross-User Scenario List:** `LIST /users/userA/scenarios` as `userB` -> `PERMISSION_DENIED`.
11. **Orphaned Scenario Without Parent Profile:** `CREATE /users/userA/scenarios/scen1` when `/users/userA` does not exist -> `PERMISSION_DENIED`.
12. **Root Catch-All Write:** `CREATE /arbitraryCollection/doc1` -> `PERMISSION_DENIED`.
