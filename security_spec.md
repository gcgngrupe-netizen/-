# Talga Security Specification & Threat Model

## 1. Data Invariants
1. **Owner-Only PII Isolation**: Student profile documents (`/users/{userId}`) contain `email` and `displayName`. Only the authenticated, email-verified owner (`request.auth.uid == userId && request.auth.token.email_verified == true`) may `get`, `create`, or `update` their own document. Blanket `list` queries on `/users` are strictly denied.
2. **Master Gate on Quiz Attempts**: Every `/users/{userId}/quizAttempts/{attemptId}` document belongs to an existing parent `/users/{userId}` document (`exists(...)`), and its `uid` field must match both `{userId}` and `request.auth.uid`.
3. **Immutable History & Server Timestamps**: `createdAt` on `QuizAttempt` and `updatedAt` on `UserProfile` must equal `request.time`. Quiz attempts are append-only (`update` and `delete` denied).
4. **Strict Schema & Size Guards**: Every string has explicit `.size()` bounds, every ID matches `^[a-zA-Z0-9_\-]+$`, `completedTopicIds` is bounded to `<= 40` items, and shadow fields are blocked via `keys().hasAll(...) && keys().hasOnly(...)`.

## 2. Adversarial "Dirty Dozen" Payloads (Expected: PERMISSION_DENIED)
1. **Unauthenticated Read**: `get /users/student_1` with `auth = null`.
2. **Cross-Tenant Profile Read**: `get /users/student_2` signed in as `student_1`.
3. **User Collection Enumeration**: `list /users` signed in as `student_1`.
4. **Unverified Email Write**: `create /users/student_1` with `email_verified: false`.
5. **Shadow Privilege Escalation**: `create /users/student_1` including extra field `isAdmin: true` or `role: "teacher"`.
6. **Spoofed UID**: `create /users/student_1` with payload `uid: "student_2"`.
7. **Forged Timestamp**: `create /users/student_1/quizAttempts/a1` with client-supplied `createdAt` != `request.time`.
8. **Score Exceeding Total**: `create /users/student_1/quizAttempts/a1` with `score: 12, totalQuestions: 5`.
9. **Oversized ID Poisoning**: `create /users/student_1/quizAttempts/<150-char-id>` exceeding 128 chars.
10. **Unbounded Array Flood**: `update /users/student_1` with 41 items in `completedTopicIds`.
11. **Mutating Immutable Email**: `update /users/student_1` changing `email` to another address.
12. **Tampering with Quiz History**: `update` or `delete /users/student_1/quizAttempts/a1` after submission.
