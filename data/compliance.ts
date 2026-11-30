/**
 * Recaho International Tax & Regulatory Compliance Modules
 */

export type ComplianceModule = {
  slug: string;
  title: string;
  shortTitle: string;
  country: string;
  authority: string;
  tagline: string;
  metaDescription: string;
  features: { title: string; description: string }[];
};

export const complianceModules: ComplianceModule[] = [
  {
    "slug": "zatca",
    "title": "ZATCA E-Invoicing Compliance for Restaurants in Saudi Arabia",
    "shortTitle": "Saudi ZATCA E-Invoicing",
    "country": "Saudi Arabia",
    "authority": "Zakat, Tax and Customs Authority (ZATCA)",
    "tagline": "Phase 1 & Phase 2 compliant POS with real-time cryptographic stamping, UUID generation, and XML e-invoicing clearance.",
    "metaDescription": "ZATCA-compliant restaurant POS software for Saudi Arabia. Automated Phase 1 & 2 e-invoices, cryptographic stamping, QR code bills, and direct ZATCA FATOORA portal integration.",
    "features": [
      {
        "title": "ZATCA-Compliant Invoice Generation",
        "description": "Generates simplified tax invoices for B2C diners and standard tax invoices for B2B corporate events with mandatory Arabic and English fields."
      },
      {
        "title": "Cryptographic Stamping & Security",
        "description": "Implements cryptographic stamps, cryptographic hashes, and tamper-proof digital invoice sequential numbering mandated by ZATCA regulations."
      },
      {
        "title": "API-Based Phase 2 Integration",
        "description": "Direct real-time API connection to ZATCA's FATOORA portal for automated clearance and reporting of tax invoices."
      },
      {
        "title": "QR Code Generation",
        "description": "Generates compliant TLV-encoded Base64 QR codes containing seller name, VAT number, timestamp, invoice total, and VAT amount."
      },
      {
        "title": "Arabic & English Bilingual Support",
        "description": "Bilingual interface and receipt templates fully localized for Arabic hospitality teams and international diners."
      },
      {
        "title": "Penalty Avoidance & Audit Logs",
        "description": "Maintains 5-year compliant audit logs to ensure zero penalties from ZATCA inspection visits."
      }
    ]
  },
  {
    "slug": "mra-mauritius",
    "title": "MRA Electronic Billing System (EBS) Compliance for Mauritius",
    "shortTitle": "Mauritius MRA EBS",
    "country": "Mauritius",
    "authority": "Mauritius Revenue Authority (MRA)",
    "tagline": "Certified Electronic Billing System (EBS) integrated with the MRA e-Invoicing platform for seamless restaurant VAT compliance.",
    "metaDescription": "MRA-compliant restaurant POS system for Mauritius. Real-time Electronic Billing System (EBS) integration, digital fiscal receipts, and 15% VAT automation.",
    "features": [
      {
        "title": "MRA-Compliant Invoice Generation",
        "description": "Automatically formats every restaurant bill with MRA mandatory fields, VAT identification, and transaction identifiers."
      },
      {
        "title": "Real-Time EBS Platform Integration",
        "description": "Direct transmission of transaction payloads to the MRA e-Invoicing server via secure REST APIs with instant fiscal validation."
      },
      {
        "title": "Fiscal QR Codes on Guest Bills",
        "description": "Prints MRA-authorized verification QR codes allowing diners to verify fiscal validity with the MRA mobile app."
      },
      {
        "title": "Automated 15% VAT Calculation",
        "description": "Calculates standard VAT, zero-rated exports, and exempt supplies with automated end-of-day VAT reconciliations."
      },
      {
        "title": "Offline Fiscal Buffer",
        "description": "Safely buffers sales transactions locally during internet interruptions and transmits them sequentially once connection resumes."
      },
      {
        "title": "Compliance Dashboard & Reports",
        "description": "Comprehensive daily, monthly, and annual MRA summary sheets ready for accountant filing."
      }
    ]
  },
  {
    "slug": "gst-einvoice",
    "title": "India GST & E-Invoicing Compliance for Restaurants",
    "shortTitle": "India GST & E-Invoice",
    "country": "India",
    "authority": "Goods and Services Tax Network (GSTN)",
    "tagline": "Automated GST 5% & 18% billing, IRN generation via IRP portal, and reconciliation for restaurants, bars and caterers.",
    "metaDescription": "GST-compliant restaurant billing software in India. Automated 5% / 18% GST calculation, B2B IRN generation, E-Way Bill sync, and GSTR-1 / GSTR-3B audit-ready reports.",
    "features": [
      {
        "title": "Automatic IRN & QR Generation",
        "description": "Generates 64-character Invoice Reference Number (IRN) and signed QR code via approved Invoice Registration Portals (IRP) for B2B banquet and corporate billing."
      },
      {
        "title": "GST 5% & 18% Automated Split",
        "description": "Supports 5% without ITC for pure dining/takeaway, 18% with ITC for hotels and establishments with accommodation charges > \u20b97,500, and state excise for alcohol."
      },
      {
        "title": "Real-Time IRP API Integration",
        "description": "Seamless handshake with government IRP APIs for zero-delay invoice clearance."
      },
      {
        "title": "GSTR-1 & GSTR-3B Reconciliation",
        "description": "One-click export of sales registers categorized by B2B, B2C Large, B2C Small, and Nil Rated for monthly GST filing."
      },
      {
        "title": "TCS & Aggregator Reports",
        "description": "Detailed reconciliation for Swiggy & Zomato TCS deductions under Section 52 and Section 9(5)."
      },
      {
        "title": "HSN / SAC Code Cataloguing",
        "description": "Pre-configured restaurant SAC codes (996331 for dining, 996332 for takeaway, 996333 for outdoor catering)."
      }
    ]
  }
];

export function getComplianceModule(slug: string): ComplianceModule | undefined {
  return complianceModules.find((c) => c.slug === slug);
}
