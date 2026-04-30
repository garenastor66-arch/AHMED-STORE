# Security Specification for Ahmed Store

## Data Invariants
1. A user cannot have a negative wallet balance.
2. An order must link to a valid user, game, and product.
3. Users can only read and write their own data (profiles, orders, transactions).
4. Charge codes can only be used once.
5. Game and Product data is read-only for public users.

## The "Dirty Dozen" Payloads (Red Team)

1. **Identity Spoofing**: Attempt to create a user profile with a different `userId`.
2. **Double Dip**: Use the same `chargeCode` twice.
3. **Price Manipulation**: Create an order with a price of 0.
4. **Balance Injection**: Manually update `walletBalance` without a valid transaction.
5. **Unauthorized Access**: User A tries to read User B's orders.
6. **Code Guessing**: Brute-forcing `chargeCodes` (Rate limiting isn't in rules, but we check existence).
7. **Phantom Product**: Creating an order for a game that doesn't exist.
8. **Admin Escalation**: User trying to write to the `games` collection.
9. **Negative Deposit**: Transaction with negative amount.
10. **State Skipping**: Updating order status from `pending` to `completed` directly (should be handled by a cloud function usually, but here we might simulate it or restrict it).
11. **Shadow Field**: Adding `isAdmin: true` to a user profile.
12. **ID Poisoning**: Document IDs with 1MB strings.

## Test Runner (Draft)
```typescript
// firestore.rules.test.ts
// ... tests for the above scenarios ...
```
