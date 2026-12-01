# Security Specification & Payload-First TDD

## 1. Data Invariants
1. **Identity Integrity**: An `/appointments/{appointmentId}` document can only be created when `request.auth != null`, `request.auth.token.email_verified == true`, and `incoming().userId == request.auth.uid`.
2. **Atomic Slot Locking**: An appointment cannot be created in `'confirmada'` status without atomically creating its corresponding `/bookedSlots/{slotId}` lock in the same batch (`existsAfter` + `getAfter` mutual verification).
3. **PII Isolation**: Contact fields (`clientName`, `clientPhone`, `clientEmail`, `notes`) exist exclusively inside `/appointments/{appointmentId}` and are readable only by the owning `userId` or a verified `isAdmin()`. `/bookedSlots/{slotId}` contains zero PII.
4. **Immutable Ownership & Schedule**: Once created, `userId`, `createdAt`, `barberId`, `date`, `time`, and `slotId` on an appointment cannot be mutated.
5. **Terminal State Locking**: Once an appointment reaches `'completada'` or `'cancelada'`, non-admin users cannot update it again. Non-admin owners can only transition `'confirmada'` -> `'cancelada'`, and must delete the corresponding `/bookedSlots/{slotId}` in the same atomic batch.
6. **Admin Spoof Protection**: Bootstrapped admin email checks strictly mandate `request.auth.token.email_verified == true`.

## 2. The "Dirty Dozen" Adversarial Payloads
1. **Identity Spoofing**: Create `/appointments/appt_1` with `userId: "victim_uid"` while authenticated as `"attacker_uid"` -> `PERMISSION_DENIED`.
2. **Shadow Field Injection**: Create `/appointments/appt_2` with all required fields plus `isAdmin: true` or `discount: 100` -> `PERMISSION_DENIED` (`hasOnly` rejects).
3. **Orphaned Appointment (No Slot Lock)**: Create `/appointments/appt_3` without atomically creating `/bookedSlots/{slotId}` -> `PERMISSION_DENIED` (`existsAfter` fails).
4. **Orphaned Slot Lock (No Appointment)**: Create `/bookedSlots/mateo_2026-12-01_1000` without atomically creating the linked appointment -> `PERMISSION_DENIED`.
5. **Double Booking Overwrite**: Attempt `update` or `create` on an already existing `/bookedSlots/mateo_2026-12-01_1000` -> `PERMISSION_DENIED` (`update` is forbidden on `bookedSlots`).
6. **PII Blanket Read / Scrape**: List `/appointments` as an unauthenticated user or non-admin authenticated user without matching `userId == request.auth.uid` -> `PERMISSION_DENIED`.
7. **Cross-User Appointment Get**: Get `/appointments/victim_appt` owned by another UID -> `PERMISSION_DENIED`.
8. **State Shortcutting (Self-Completion)**: Owner attempts to update `status` to `'completada'` instead of `'cancelada'` -> `PERMISSION_DENIED`.
9. **Terminal State Resurrection**: Owner attempts to update an already `'cancelada'` appointment back to `'confirmada'` -> `PERMISSION_DENIED`.
10. **Value Poisoning / Resource Exhaustion**: Inject a 2KB string into `notes` (limit 300) or invalid characters into `appointmentId` (e.g. `../admin`) -> `PERMISSION_DENIED`.
11. **Timestamp Forgery**: Create appointment with client-forged `createdAt` or `updatedAt` != `request.time` -> `PERMISSION_DENIED`.
12. **Unverified Admin Email Spoof**: Request with admin email claim where `email_verified: false` -> `PERMISSION_DENIED`.
