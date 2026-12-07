# BIR EOPT Act and digital invoicing checklist

Reference for RA 11976 (Ease of Paying Taxes Act) and BIR Revenue Regulations No. 7-2024.

## Invoice as primary document

Under RA 11976, the **Invoice** (VAT Invoice or Non-VAT Invoice) is the primary commercial and tax document for both sale of goods and sale of services. Official Receipts are supplementary documents only and do not substantiate input VAT claims on their own.

- Rename customer-facing primary tax documents from "Official Receipt" to **Invoice** (or **Sales Invoice** / **Service Invoice**).
- Keep any payment confirmation receipt clearly labeled as a supplementary document or acknowledgment if a separate Invoice is issued.

## Mandatory invoice fields

Verify that invoice PDFs, HTML views, and database models store and render these fields:

1. Seller registered name, TIN (with branch code if applicable), and registered business address.
2. Document label ("VAT Invoice" or "Non-VAT Invoice" / "Invoice").
3. Unique, sequential serial number (per series/branch, no gaps or duplicates).
4. Date of transaction.
5. Buyer registered name, TIN, and registered business address (mandatory for B2B VAT claims or transactions meeting statutory thresholds).
6. Itemized description, quantity, unit cost, and total per line item.
7. Tax breakdown showing VATable sales, VAT-exempt sales, zero-rated sales, and 12% VAT amount separately.
8. Total amount payable in PHP (or with PHP equivalent and exchange rate if foreign currency).

## PHP 500 threshold and daily consolidated invoicing

- Single transactions below **PHP 500** do not require issuing an individual invoice unless the buyer requests one.
- If the app skips individual issuance for sub-PHP-500 sales, it must still aggregate all uninvoiced daily sales below PHP 500 into **one consolidated daily summary invoice** at end of day.
- Never silently drop sub-PHP-500 transactions from tax reporting ledgers.

## Immutability and 10-year retention

- **No hard deletes or silent edits.** Once an invoice is issued, treat its financial fields as immutable.
- **Corrections.** Handle cancellations or price adjustments via a void status (preserving the record) or sequential Credit/Debit Memos referencing the original invoice number.
- **Retention.** Retain invoicing tables, audit logs, and generated documents for **10 years** to satisfy BIR books-of-accounts retention rules.

## CAS, PTU, and EIS triggers

Flag `[NEEDS LEGAL / TAX REVIEW]` if the application performs any of the following in the Philippines:

| Trigger in codebase | BIR requirement to check |
| --- | --- |
| App prints or generates official BIR-substantiating invoices from software | Permit to Use (PTU) or Computerized Accounting System (CAS) / Computerized Books of Accounts registration |
| App acts as a POS or multi-merchant billing SaaS | Accreditation/PTU per BIR rules for POS/CRM software |
| Enterprise taxpayer or e-commerce exporter/mandated sector under EOPT | Electronic Invoicing System (EIS) structured JSON/API transmission to BIR |
