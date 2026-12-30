# ADFLECT Security Specification (Phase 0)

## 1. Data Invariants
1. **Public Lead Capture, Private PII**: Unauthenticated visitors may ONLY `create` documents in `/enquiries/{enquiryId}`. They can NEVER `get`, `list`, `update`, or `delete` any enquiry.
2. **Verified Admin RBAC**: Reading, listing, updating, and deleting `/enquiries/{enquiryId}` requires `request.auth != null`, `request.auth.token.email_verified == true`, and either the bootstrapped admin email (`mirzamudassir28@gmail.com`) or an existing document at `/admins/$(request.auth.uid)`.
3. **Initial State Integrity**: Newly created enquiries must have `status == 'new'`, cannot include `adminNotes`, and must use server timestamps (`createdAt == request.time && updatedAt == request.time`).
4. **Immutability & Field Allowlisting**: On update, `name`, `phone`, `email`, `interestedCourse`, `message`, and `createdAt` remain immutable. Admins may only update `status`, `adminNotes`, and `updatedAt`.
5. **No Self-Assigned Admin Roles**: Non-admins cannot create, read, or mutate `/admins/{adminUid}`.
6. **ID Poisoning & Volumetric Guards**: All path IDs must match `^[a-zA-Z0-9_\-]+$` and be `<= 128` chars. Every string enforces explicit min/max lengths synced verbatim with `firebase-blueprint.json`.

## 2. The "Dirty Dozen" Payloads (Expected: PERMISSION_DENIED)
1. **Shadow Field on Create**: Enquiry payload includes `"isAdmin": true` or `"verified": true`.
2. **Status Skip on Create**: Public visitor submits enquiry with `"status": "enrolled"`.
3. **Forged Timestamp on Create**: Client submits hardcoded `"createdAt": "2020-01-01T00:00:00Z"` instead of `request.time`.
4. **Public PII Read / List**: Unauthenticated user calls `getDocs(collection(db, 'enquiries'))`.
5. **Non-Admin Signed-In PII Read**: Authenticated regular Google user calls `getDoc(doc(db, 'enquiries', id))`.
6. **Unverified Admin Email Spoof**: Signed-in user with `email: 'mirzamudassir28@gmail.com'` and `email_verified: false` lists enquiries.
7. **Admin Notes Injection on Create**: Public visitor includes `"adminNotes": "Approved discount"` on create.
8. **Invalid Email / Phone Poisoning**: Visitor submits `"email": "not-an-email"` or `"phone": "abc"`.
9. **1MB Message Exhaustion**: Visitor submits `"message"` exceeding 1000 characters.
10. **ID Poisoning**: Write to `/enquiries/${'a'.repeat(200)}` or `/enquiries/bad$id`.
11. **Self-Assigned Admin Escalation**: Regular user writes `/admins/<ownUid>` with `{ role: 'admin' }`.
12. **Immutable Field Mutation**: Admin update attempts to alter `email` or `createdAt` alongside `status`.
