# Philippine app compliance skill

An engineering-focused Agent Skill for auditing web apps, mobile apps, SaaS platforms, marketplaces, and HR/payroll systems against Philippine statutory requirements.

Existing open-source skills cover Philippine data privacy (`pribado`, `personal-data-protection`), tax rates (`openaccountants`), or general legal research (`philippine-law`). None check application code, database schemas, and checkout UI against Philippine product laws such as the Internet Transactions Act, EOPT invoicing, Consumer Act rules, and DOLE labor triggers. This skill fills that gap and works standalone.

## Installation

Install globally with Bun or Node:

```sh
bunx skills add exxmen/ph-app-compliance-skill -g -y
```

```sh
npx skills add exxmen/ph-app-compliance-skill -g -y
```

## Covered statutes and regulators

| Domain | Primary law or agency | What the skill checks |
| --- | --- | --- |
| Online marketplaces and platforms | RA 11967 (Internet Transactions Act), DTI E-Commerce Bureau | Merchant disclosures, upfront total pricing, internal redress, notice-and-takedown |
| Consumer protection and promos | RA 7394 (Consumer Act), DTI rules | PHP VAT-inclusive prices, ban on "No Return, No Exchange", cancellation UX, promo permits |
| Electronic contracts and consent | RA 8792 (E-Commerce Act) | Unticked clickwrap checkboxes, consent audit logs, e-signature attribution |
| Digital billing and e-invoicing | RA 11976 (EOPT Act), BIR RR 7-2024 | Invoice as primary document, mandatory fields, PHP 500 daily batching, 10-year retention, CAS/PTU/EIS triggers |
| Payroll, timekeeping, and gig work | PD 442 (Labor Code), DOLE D.O. 174, PD 851, RA 11165, RA 11313, RA 11058 | Payslip itemization, 10% NSD, 13th month pay, 3-year vs. 10-year retention, misclassification flags |
| Regulated sectors | BSP, SEC, IC, NTC, FDA, DOH | Licensing triggers for payments, lending, insurance, telecom, and health products |
| Cybercrime, fraud, and UGC safety | RA 10175, RA 12010 (AFASA), RA 11930 (OSAEC) | Tamper-evident logs, step-up MFA and fraud holds, UGC reporting and moderation |
| Data privacy quick-check | RA 10173 (Data Privacy Act), NPC Circular 16-03 | Lawful basis, DPO/PIC notice, 72-hour breach reporting, retention limits |

## Optional companion skills

`ph-app-compliance` runs standalone. Install these optional skills for deeper domain coverage:

| Need | Skill |
| --- | --- |
| Full RA 10173 PIA and layered privacy notices | `reiinnprojects/pribado@pribado` |
| Multi-jurisdiction ASEAN privacy checklists | `altbytesg/personal-data-protection-skill@personal-data-protection` |
| Philippine statutory and Supreme Court research | `goodtreefaith/philippine-legal-skill@philippine-law` |
| BIR tax math, VAT, withholding, and SSS brackets | `openaccountants/openaccountants` (`ph-tax-overview`, `philippines-vat`, `ph-withholding`, `ph-sss-philhealth`) |

## Validation

Run the local validation script to verify frontmatter, relative links, required files, and prose rules:

```sh
bun scripts/validate.mjs
```

## Disclaimer

This skill is engineering reference material, not legal advice. Read [DISCLAIMER.md](DISCLAIMER.md) before use.
