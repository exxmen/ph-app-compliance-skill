# Regulated-sector licensing and DOLE checklist

Reference for Philippine sector regulators (BSP, SEC, IC, NTC, FDA/DOH) and DOLE / Labor Code (PD 442).

## Regulated-sector licensing triggers

Flag `[NEEDS LEGAL REVIEW / LICENSE CHECK]` whenever product specs or code touch any row below:

| App capability or feature | Regulator | License or registration to verify |
| --- | --- | --- |
| E-wallet, stored value, merchant acquiring, QRPH, payment gateway, remittance, virtual asset/crypto exchange or custody | BSP | Operator of Payment System (OPS), Electronic Money Issuer (EMI), Remittance and Transfer Company, or VASP |
| Cash loans, salary advance, BNPL, microfinance, equity/debt crowdfunding, investment solicitation, tokenized yield | SEC | Lending or Financing Company Certificate of Authority, Secondary License, Crowdfunding Intermediary rules |
| Insurance quoting, policy issuance, embedded micro-insurance, claims adjudication | IC | Insurer, Broker, or Agent license and IC product approval |
| Bulk SMS aggregation, VoIP termination, public telecom or Value-Added Services | NTC | VAS or telecom authorization and anti-spam rules |
| Selling or advertising food, supplements, drugs, cosmetics, medical devices, or telehealth diagnosis/prescriptions | FDA / DOH | License to Operate (LTO), Certificate of Product Registration (CPR), and DOH telehealth guidelines |

## DOLE and Labor Code (PD 442) app checklist

Applies to HRIS, payroll, timekeeping, employee portals, and gig-worker platforms operating in the Philippines.

### 1. Payroll and payslip itemization

Verify payroll calculation code and payslip templates cover:

- **Basic pay** and **overtime** multipliers.
- **Night Shift Differential (NSD).** Minimum 10% premium for work performed between 10:00 PM and 6:00 AM.
- **Rest day and holiday pay.** Regular holiday, special non-working day, and rest-day premium calculations.
- **13th Month Pay (PD 851).** Pro-rated accrual and payout tracking (minimum 1/12 of total basic salary earned within the calendar year, paid on or before December 24).
- **Statutory deductions.** Itemized SSS, PhilHealth, Pag-IBIG, and withholding tax lines.

### 2. Retention windows (3-year vs. 10-year)

- Labor Code money claims prescribe in **3 years**.
- BIR requires **10-year** retention for payroll books and withholding records.
- Configure database retention and archival jobs to keep payroll, DTR/timekeeping, and payslip records for at least **10 years**.

### 3. Gig-worker and contractor misclassification (four-fold test and DOLE D.O. 174)

If a platform classifies riders, drivers, freelancers, or agents as "independent contractors", audit the codebase for control signals under the Supreme Court four-fold test and DOLE Department Order No. 174:

- **Power of control red flags.** Mandatory shift schedules, forced acceptance rates, algorithmic deactivation for declining tasks, mandatory uniforms/scripts, or unilateral non-negotiable pricing.
- If multiple control signals exist in code or operations, flag `[NEEDS LEGAL REVIEW]` for misclassification exposure.

### 4. Remote work and workplace safety apps

- **Telecommuting Act (RA 11165).** HR/performance apps must not penalize remote workers in pay, leave, or training eligibility compared to on-site peers.
- **Safe Spaces Act (RA 11313).** Workplace portals and chat apps should provide a confidential sexual harassment reporting channel and anti-retaliation audit trail.
- **OSH Law (RA 11058).** Workforce apps managing field or on-site staff should support workplace safety incident logging.
