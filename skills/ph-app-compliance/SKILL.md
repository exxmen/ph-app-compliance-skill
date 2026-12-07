---
name: ph-app-compliance
description: Engineering-focused Philippine app compliance checklist and statutory trigger review. Covers RA 11967 (Internet Transactions Act / DTI), RA 7394 (Consumer Act), RA 8792 (E-Commerce Act), RA 11976 (EOPT Act / BIR e-invoicing, EIS, CAS/PTU, PHP 500 threshold), DOLE / Labor Code (PD 442, payroll, 13th month, gig/contractor flags, Telecommuting RA 11165, Safe Spaces RA 11313), BSP/SEC/IC/NTC/FDA licensing triggers, RA 10175 (Cybercrime), RA 12010 (AFASA), RA 11930 (OSAEC), and an inline RA 10173 (Data Privacy Act) quick-check.
license: MIT
metadata:
  last_verified: "2026-12-08"
---

# Philippine app compliance checklist

This skill is engineering reference material, not legal advice. It surfaces statutory triggers, product and UI requirements, and architecture gaps for software operating in or targeting users in the Philippines. Verify current Implementing Rules and Regulations (IRRs) and agency circulars against primary sources, and consult Philippine legal counsel before launch.

Use this skill when designing, building, or auditing web apps, mobile apps, SaaS platforms, e-commerce marketplaces, HRIS/payroll/gig platforms, payment flows, or user-generated content (UGC) apps in the Philippines.

## Optional companion skills

This skill works standalone. Load these optional skills if installed and deeper domain work is needed:

| Domain | Optional companion skill |
| --- | --- |
| Full RA 10173 PIA drafts and layered privacy notices | `pribado`, `personal-data-protection` |
| Philippine statutory and Supreme Court case research | `philippine-law` |
| BIR tax calculations, VAT, withholding, and SSS brackets | `ph-tax-overview`, `philippines-vat`, `ph-withholding`, `ph-sss-philhealth` |

## 1. Internet Transactions Act (RA 11967) and DTI E-Commerce Bureau

Applies to B2C/B2B e-commerce, online marketplaces, digital platforms, and e-retailers targeting Philippine consumers, including cross-border platforms. See [references/consent-and-dti.md](references/consent-and-dti.md) for the UI checklist.

- **Entity and merchant disclosures.** Display the registered business name, TIN/DTI/SEC registration details where required, business address, and active support contact channels on the storefront, checkout, and footer.
- **Price and fee transparency.** Show the total payable amount upfront, including VAT, shipping fees, platform fees, and recurring charges, before final checkout confirmation.
- **Internal redress mechanism.** Provide an accessible web or in-app flow for buyers to submit complaints, track dispute status, and receive resolution.
- **Marketplace notice-and-takedown.** Platforms hosting third-party merchants must run merchant KYC/onboarding checks, provide a notice-and-takedown workflow for illegal or counterfeit listings, and keep takedown audit logs.
- **DTI registration and Trustmark.** Check whether the platform must register with the DTI E-Commerce Bureau and display required Trustmark or registration identifiers.

## 2. Consumer Act (RA 7394) and DTI rules

- **PHP VAT-inclusive pricing.** Display consumer prices in Philippine Pesos inclusive of VAT. Never add "+12% VAT" only at the final payment step.
- **No "No Return, No Exchange" clauses.** Remove any Terms of Service, receipt footer, or checkout text stating "No Return, No Exchange" or waiving implied warranties for defective goods or services.
- **Cancellation and auto-renewal UX.** Subscription flows must state billing frequency, trial-to-paid conversion, and renewal dates upfront, and provide a direct cancellation button.
- **DTI sales promo permits.** Flag any raffle, contest, giveaway, or time-bound promotional discount. These usually require a DTI Sales Promotion Permit before launch and permit-number display in the UI.

## 3. E-Commerce Act (RA 8792)

- **Affirmative clickwrap consent.** Require an unticked checkbox or explicit action ("I agree to the Terms of Service and Privacy Policy") at signup, checkout, and contract acceptance. Never rely on passive browsewrap.
- **Tamper-evident consent logs.** Persist `user_id`, `document_type`, `document_version`, `content_sha256`, `accepted_at` (UTC and Asia/Manila), `ip_address`, and `user_agent` in an append-only table. See [references/consent-and-dti.md](references/consent-and-dti.md) for the reference SQL schema.
- **Electronic signatures.** Preserve signer attribution, document integrity (SHA-256 hash or immutable PDF), and durable retrieval for both parties.

## 4. BIR digital billing and EOPT Act (RA 11976 and RR 7-2024)

See [references/eopt-invoicing.md](references/eopt-invoicing.md) for the full field checklist and schema guidance.

- **Invoice as primary document.** Generate and label billing documents for both goods and services as an **Invoice**, not an Official Receipt as the primary VAT document.
- **Mandatory invoice fields.** Include seller registered name, TIN, business address, unique sequential serial number, date, buyer details (registered name, TIN, address for B2B or when required), line items, VAT breakdown (VATable, exempt, zero-rated, 12% VAT), and total amount.
- **PHP 500 threshold and daily batching.** Single sales under PHP 500 do not require individual issuance unless the buyer asks for one, provided daily under-PHP-500 sales are consolidated into a daily summary invoice.
- **Immutable numbering and 10-year retention.** Never hard-delete or overwrite issued invoices. Use void flags or credit/debit memos with audit logs, and retain records for 10 years.
- **CAS, PTU, and EIS triggers.** Flag system-generated invoices, POS features, or SaaS billing to verify whether BIR Permit to Use (PTU), Computerized Accounting System (CAS) registration, or Electronic Invoicing System (EIS) JSON/API transmission applies.

## 5. DOLE, Labor Code (PD 442), and workforce or gig apps

See [references/licensing-triggers.md](references/licensing-triggers.md) for payslip, misclassification, and workplace checklists.

- **Payslip itemization.** Itemize basic pay, overtime, Night Shift Differential (at least 10% for work between 10:00 PM and 6:00 AM), rest-day and holiday multipliers, 13th Month Pay (PD 851), and statutory deductions (SSS, PhilHealth, Pag-IBIG, withholding tax).
- **Dual retention windows.** Labor Code money claims prescribe in 3 years, while BIR requires 10-year retention for payroll books. Do not auto-purge payroll or timekeeping records before 10 years.
- **Worker misclassification flags.** If a gig or marketplace app labels workers "independent contractors" while enforcing fixed schedules, scripts, unilateral pricing, or disciplinary deactivation, flag `[NEEDS LEGAL REVIEW]` for employer-employee relationship and DOLE D.O. 174 risk.
- **Remote work and workplace safety.** HR apps must track equal pay and training access for remote workers (Telecommuting Act, RA 11165), provide confidential Safe Spaces Act (RA 11313) harassment reporting, and support OSH (RA 11058) incident logging.

## 6. Regulated-sector licensing triggers

Stop and flag `[NEEDS LEGAL REVIEW / LICENSE CHECK]` when an app performs any regulated activity listed in [references/licensing-triggers.md](references/licensing-triggers.md). Key regulators include **BSP** (payments, e-wallets, remittance, VASP), **SEC** (lending, BNPL, crowdfunding, securities), **IC** (insurance), **NTC** (telecom, SMS/VoIP VAS), and **FDA/DOH** (food, drugs, supplements, cosmetics, medical devices, telehealth claims).

## 7. Cybercrime (RA 10175), AFASA (RA 12010), and online safety (RA 11930)

- **Tamper-evident audit logs (RA 10175).** Log authentication events, privilege changes, and financial or admin actions in append-only storage.
- **Financial account-takeover controls (RA 12010).** Payment and wallet apps must enforce step-up MFA, velocity and anomaly checks, mule/fraud reporting workflows, and temporary dispute holds.
- **UGC and chat safety (RA 11930).** Apps with media uploads or messaging must provide user reporting, rapid moderation takedowns, CSAM screening hooks, and minor-protection defaults.

## 8. Data Privacy Act quick-check (RA 10173)

If `pribado` or `personal-data-protection` is not installed, verify these baseline controls in the codebase:

- **Lawful basis and consent.** Collect personal data only for declared, specific purposes with affirmative consent (Sec. 12) or stricter explicit consent for Sensitive Personal Information such as government IDs, health, or biometrics (Sec. 13).
- **Privacy notice and DPO.** Publish a clear privacy notice naming the Personal Information Controller (PIC), purposes, retention periods, data subject rights, and Data Protection Officer (DPO) contact details.
- **Data minimization and retention.** Collect only needed fields, encrypt sensitive columns in transit and at rest, and define deletion or anonymization jobs aligned with BIR/DOLE minimums.
- **72-hour breach notification (NPC Circular 16-03).** Maintain an incident runbook and alerting path to notify the National Privacy Commission and affected data subjects within 72 hours of knowledge of a reportable breach.

## Repo audit output format

Inspect relevant UI copy, checkout and billing flows, auth and consent schemas, HR/payroll/contractor logic, terms/privacy pages, and API routes. Report findings in this table:

| Law or agency | Code or UI surface | Status | Finding and concrete fix |
| --- | --- | --- | --- |
| RA 8792 (E-Commerce Act) | `src/app/signup/page.tsx` | Gap | Missing unticked clickwrap checkbox and `consent_logs` insert. |

Use statuses `Pass`, `Gap`, `Needs Legal Review`, or `N/A`.
