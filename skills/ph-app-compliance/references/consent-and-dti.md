# Consent audit logs and DTI checkout checklist

Reference for RA 8792 (E-Commerce Act), RA 11967 (Internet Transactions Act), and RA 7394 (Consumer Act).

## RA 8792 clickwrap consent schema

Store affirmative consent in an append-only table. Never overwrite prior consent rows when terms update. Insert a new row per version accepted.

```sql
CREATE TABLE consent_logs (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id         UUID NOT NULL,
  document_type   TEXT NOT NULL,        -- 'terms_of_service', 'privacy_policy', 'merchant_agreement'
  document_version TEXT NOT NULL,       -- e.g. '2026-12-01'
  content_sha256  CHAR(64) NOT NULL,    -- SHA-256 hex digest of exact document text shown
  accepted_at     TIMESTAMPTZ NOT NULL DEFAULT now(),
  ip_address      INET,
  user_agent      TEXT,
  surface         TEXT NOT NULL         -- e.g. 'web_signup', 'mobile_checkout'
);

CREATE INDEX idx_consent_logs_user_doc
  ON consent_logs (user_id, document_type, accepted_at DESC);
```

```ts
export interface ConsentRecordInput {
  userId: string;
  documentType: "terms_of_service" | "privacy_policy" | "merchant_agreement";
  documentVersion: string;
  contentSha256: string;
  ipAddress?: string;
  userAgent?: string;
  surface: string;
}
```

### UI checks for RA 8792

1. Checkbox starts unchecked on signup, checkout, and merchant onboarding forms.
2. Submit button stays disabled or server rejects the request with HTTP 400 if consent is false.
3. Exact version string and document link shown to the user match the `document_version` and `content_sha256` written to `consent_logs`.

## RA 11967 and RA 7394 pre-launch UI checklist

| Check | Statute or agency | Pass criteria |
| --- | --- | --- |
| Registered business identity | RA 11967 | Storefront/footer/checkout shows registered entity name, address, support email/phone, and applicable registration IDs. |
| Upfront total price | RA 11967, RA 7394 | Cart and checkout show PHP price inclusive of 12% VAT, shipping, and platform fees before payment submission. |
| No pre-checked paid add-ons | RA 11967, RA 7394 | Insurance, tips, extended warranties, and recurring plans are opt-in only. |
| No "No Return, No Exchange" copy | RA 7394 | Terms, receipts, and product pages do not waive statutory remedies for defective goods or services. |
| Clear subscription cancellation | RA 7394 | Account settings provide a self-serve cancel flow with visible renewal date and billing amount. |
| Complaint and redress flow | RA 11967 | Users can submit an order/platform complaint in-app or via web form and receive a ticket/tracking ID. |
| Marketplace notice-and-takedown | RA 11967 | Third-party marketplaces have a takedown request form, merchant KYC records, and an immutable takedown log. |
| DTI Sales Promotion Permit | RA 7394 | Any raffle, giveaway, or promo campaign displays its DTI permit number and validity dates before going live. |
