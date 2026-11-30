/**
 * City & country landing page body.
 *
 * Every city and country page renders this exact content; the `{place}`
 * token is replaced with the page's city or country name at render time.
 * The copy is taken from Recaho's restaurant billing software page and the
 * billing-software comparison page supplied in the legacy HTML export.
 */

export const billingIntro =
  "Recaho is an AI-powered, cloud-based restaurant billing software and POS system. It helps restaurants manage billing, POS, inventory, kitchen operations, CRM, accounting, analytics, and multi-outlet operations from a single platform. Built for restaurants, cafés, QSRs, cloud kitchens, bakeries, bars and multi-outlet restaurant chains, Recaho connects front-of-house, back-of-house and customer operations in one system.";

export const billingDefinition: { label: string; body: string }[] = [
  {
    label: "Purpose",
    body: "Restaurant billing software exists to speed up checkout, apply local tax rules correctly, and give every order a clean digital record instead of a handwritten slip.",
  },
  {
    label: "How It Works",
    body: "An order is entered at the counter or table, billing software applies the menu price, tax, and discounts, then prints or shares a digital invoice while updating inventory and sales reports in real time.",
  },
  {
    label: "Who Should Use It",
    body: "Any billing food business — fine dining, cafés, QSRs, cloud kitchens, bars, bakeries, food courts, and multi-outlet chains — benefits from moving off manual billing.",
  },
  {
    label: "Traditional vs Cloud Billing",
    body: "Traditional billing software runs on one local machine with no remote access. Cloud restaurant billing software like Recaho syncs data across outlets and devices in real time, and keeps billing on with offline fallback.",
  },
];

export const billingChallenges: { title: string; body: string }[] = [
  {
    title: "Slow, manual billing",
    body: "Handwritten or calculator-based billing holds up tables during peak hours. Recaho bills an order in seconds, on any counter or handheld device, so queues keep moving.",
  },
  {
    title: "Billing errors",
    body: "Manual entry leads to wrong totals and mismatched KOTs. Automated billing applies menu prices, modifiers and combos consistently, every time.",
  },
  {
    title: "Manual tax calculations",
    body: "Working out tax slabs by hand risks compliance mistakes. Recaho calculates applicable taxes automatically and keeps records ready for filing.",
  },
  {
    title: "Inventory mismatches",
    body: "Stock counted separately from sales drifts out of sync fast. Recaho ties every bill to inventory, so stock levels update automatically with each order.",
  },
  {
    title: "Limited sales visibility",
    body: "Without a central system, owners cannot see performance until end of day, or end of month. Real-time analytics show sales, item performance and outlet comparisons as they happen.",
  },
  {
    title: "Managing multiple outlets",
    body: "Running separate billing systems per outlet fragments reporting. Recaho's multi-outlet architecture centralizes menu, inventory and reports across every location.",
  },
];

export const platformModules: {
  title: string;
  body: string;
  href: string;
  items: { name: string; note: string }[];
}[] = [
  {
    title: "Recaho Mind",
    body: "AI that plans marketing, runs operations and shapes your menu automatically.",
    href: "/products/recaho-mind",
    items: [
      { name: "AI-driven marketing", note: "Automated campaigns" },
      { name: "AI-driven operations", note: "Real-time insights" },
      { name: "AI-driven menu & offers", note: "Smart pricing" },
    ],
  },
  {
    title: "Front desk operations",
    body: "Everything staff touch during service — billing, orders and accounts.",
    href: "/products/pos",
    items: [
      { name: "POS", note: "Restaurant billing software" },
      { name: "Captain App", note: "Tableside order-taking" },
      { name: "Kitchen Display (KDS)", note: "Live kitchen order screen" },
      { name: "User Management", note: "Role-based staff access" },
      { name: "Accounts", note: "Daily sales & cash reconciliation" },
    ],
  },
  {
    title: "Back-end operations",
    body: "Stock, vendors and production, tracked from purchase to plate.",
    href: "/products/inventory-management",
    items: [
      { name: "Inventory & Recipe Management", note: "Stock control & recipe costing" },
      { name: "Purchase Management", note: "Vendor purchase orders" },
      { name: "Vendor Management", note: "Supplier tracking & rates" },
      { name: "Production Management", note: "Central kitchen output tracking" },
      { name: "Label Printing", note: "Shelf-life & barcode labels" },
    ],
  },
  {
    title: "Customer engagement",
    body: "Loyalty, ordering and CRM tools that bring guests back.",
    href: "/products/crm",
    items: [
      { name: "Online Ordering Website", note: "Direct-to-customer orders" },
      { name: "QR Menu Website", note: "Digital menu & ordering" },
      { name: "CRM", note: "Guest profiles for repeat visits" },
      { name: "Loyalty & Wallet", note: "Points & prepaid balance" },
      { name: "WhatsApp & Email Marketing", note: "Automated guest outreach" },
    ],
  },
  {
    title: "Peripheral apps",
    body: "Kiosk, queue and dashboard apps that extend the front of house.",
    href: "/products/self-ordering-kiosk",
    items: [
      { name: "Self Ordering Kiosk", note: "Self-ordering for QSRs" },
      { name: "Table Reservation", note: "Bookings & waitlist management" },
      { name: "Queue Management", note: "Token-based queue display" },
      { name: "Token System", note: "Order-ready notifications" },
      { name: "KOT Performance Dashboard", note: "Kitchen speed tracking" },
    ],
  },
  {
    title: "Integrations",
    body: "Connects Recaho to the aggregators, payments and hardware you already run.",
    href: "/integrations",
    items: [
      { name: "Food Aggregators", note: "Zomato, Swiggy & ONDC sync" },
      { name: "Payments", note: "UPI, cards & wallets in one bill" },
      { name: "Communication APIs", note: "WhatsApp & SMS alerts" },
      { name: "Compliance & Accounting", note: "GST, ZATCA & Tally sync" },
      { name: "Hardware Devices", note: "Printers, scanners & POS terminals" },
    ],
  },
];

export const restaurantFormats: { name: string; body: string }[] = [
  {
    name: "Fine dining restaurants",
    body: "Fine dining runs on precise course timing — Recaho sequences KOTs course-wise and syncs table status so nothing hits the pass early or late.",
  },
  {
    name: "Cafés",
    body: "Cafés live and die on table turns — quick tabs and one-tap split billing keep queues moving during the morning and evening rush.",
  },
  {
    name: "Quick service restaurants",
    body: "Billing built for speed: counter orders are billed and sent to the kitchen in seconds, even during peak footfall.",
  },
  {
    name: "Bars, pubs & lounges",
    body: "Tab management, timed happy-hour pricing and fast last-call billing across pubs, clubs and lounges.",
  },
  {
    name: "Cloud kitchens",
    body: "Multi-brand operations — route orders from every aggregator to the right brand and station without mix-ups.",
  },
  {
    name: "Bakeries",
    body: "Weight-based pricing and combo boxes, so a loaf, a cake slice and a gift hamper bill correctly every time.",
  },
  {
    name: "Sweet shops",
    body: "Built for festival demand — take advance pre-orders, manage bulk packing and handle the seasonal surge without chaos.",
  },
  {
    name: "Pizza restaurants",
    body: "Topping-level customization, so half-and-half orders and add-on toppings bill correctly without manual overrides.",
  },
  {
    name: "Ice cream parlours",
    body: "Scoop-level pricing and combo deals keep billing accurate across flavours, sizes and toppings.",
  },
  {
    name: "Food courts",
    body: "Multiple vendors under one billing counter, with sales split correctly back to each stall.",
  },
  {
    name: "Food trucks",
    body: "Mobile-first billing that keeps working over spotty connections at markets, events and street locations.",
  },
  {
    name: "Self-ordering kiosks",
    body: "Guests browse the menu and place orders directly, cutting counter queues during rush hours.",
  },
  {
    name: "Multi-outlet chains",
    body: "Centralized menu updates and consolidated reporting keep every location in sync from one dashboard.",
  },
  {
    name: "Central warehouses",
    body: "Manage stock dispatch to every outlet and keep inventory levels accurate across the whole chain.",
  },
  {
    name: "Central kitchens",
    body: "Track production runs and dispatch schedules so every linked outlet is supplied on time.",
  },
  {
    name: "Hotels & institutional catering",
    body: "Run multiple outlets, banquets and canteens from one platform with outlet-level reporting and control.",
  },
];

export const comparisonRows: { capability: string; traditional: string; recaho: string }[] = [
  {
    capability: "Billing speed",
    traditional: "Manual entry, slower at peak hours",
    recaho: "Bills an order in seconds on any device",
  },
  {
    capability: "Cloud access",
    traditional: "Local machine only, no remote view",
    recaho: "Cloud dashboard accessible from anywhere",
  },
  {
    capability: "Offline capability",
    traditional: "Stops working if the system goes down",
    recaho: "Offline billing with automatic cloud sync",
  },
  {
    capability: "Multi-outlet support",
    traditional: "Separate systems per outlet",
    recaho: "Centralized menu, inventory & reporting",
  },
  {
    capability: "Inventory",
    traditional: "Tracked separately from billing",
    recaho: "Stock updates automatically with each bill",
  },
  {
    capability: "Analytics",
    traditional: "End-of-day or end-of-month reports",
    recaho: "Real-time sales & performance analytics",
  },
  {
    capability: "QR ordering",
    traditional: "Not supported",
    recaho: "Built-in QR code menu & ordering",
  },
  {
    capability: "Automation",
    traditional: "Manual tax calculation & reconciliation",
    recaho: "Automated tax billing & AI-driven insights",
  },
];

export const plans: {
  name: string;
  audience: string;
  body: string;
  features: string[];
  popular?: boolean;
}[] = [
  {
    name: "Standard",
    audience: "For restaurants starting out",
    body: "Perfect for new restaurants that want to focus on fast, reliable billing and get their operations running smoothly from day one.",
    features: [
      "POS billing & invoicing",
      "Basic menu management",
      "Table management",
      "Customer profiles",
      "Daily sales reports",
      "Cloud sync",
      "Single outlet",
      "Email support",
    ],
  },
  {
    name: "Pro",
    audience: "For growing restaurants",
    body: "Built for restaurants in their growth phase — streamline front-of-house and back-of-house operations with inventory, CRM, analytics and more.",
    features: [
      "Everything in Standard",
      "Full inventory management",
      "CRM & loyalty programmes",
      "Kitchen display system",
      "Advanced analytics & reports",
      "Multi-outlet management",
      "WhatsApp campaigns",
      "Recaho Mind (AI)",
      "All integrations",
      "Priority support",
    ],
    popular: true,
  },
];

export const billingFaqs: { question: string; answer: string }[] = [
  {
    question: "What is restaurant billing software and how does it work?",
    answer:
      "Restaurant billing software helps restaurants manage bills, invoices, payments, taxes and sales records. More complete systems connect billing with orders, tables, kitchen operations, reporting, inventory and other restaurant workflows. Recaho combines restaurant billing with POS ordering, table management, payments, sales dashboards, daily reports and online ordering in one platform.",
  },
  {
    question: "What features should I look for in restaurant billing software?",
    answer:
      "Important features include fast billing, order and table management, tax support, multiple payment modes, sales reports, cloud backup, offline functionality, inventory management, customer management, integrations and multi-outlet support. Recaho provides POS billing and ordering, menu management, table and user management, sales dashboards, daily reports, cloud backup, offline mode, online ordering and additional modules such as inventory, CRM, loyalty and integrations.",
  },
  {
    question: "What is the difference between restaurant billing software and POS software?",
    answer:
      "Billing software primarily manages invoices, payments, taxes and sales records. A restaurant POS extends these functions by connecting billing with orders, tables, KOTs, kitchen workflows, reporting, inventory and other operational processes. Recaho combines billing and POS capabilities so restaurants manage orders, tables, billing, payments, KOTs, reporting and other operations through one connected platform.",
  },
  {
    question: "Is restaurant billing software suitable for small restaurants and cafés?",
    answer:
      "Yes. Small restaurants and cafés need billing software that is simple to operate while supporting billing, orders, payments, tables and sales reporting, with room to add capabilities as the business grows. Recaho Standard is designed for single-outlet restaurants, cafés and QSRs, and includes POS billing and ordering, table and user management, menu management, sales dashboards, daily reports, cloud backup, multi-device access and offline mode.",
  },
  {
    question: "Does restaurant billing software support GST, multiple payment modes and digital invoices?",
    answer:
      "Restaurant billing software should support applicable tax configuration, invoicing and multiple payment methods within the billing workflow. The exact tax and invoicing capabilities depend on the software and its configuration. Recaho supports restaurant billing and invoicing workflows along with multiple payment options and tax configuration for restaurant operations.",
  },
  {
    question: "Can restaurant billing software work without the internet?",
    answer:
      "Yes. Reliable restaurant billing software should continue operating even when internet connectivity is unavailable, so restaurants can keep taking orders, generating bills and serving customers. Once connectivity returns, data synchronizes automatically with the cloud. Recaho supports offline billing with automatic sync when the connection is restored.",
  },
];

/** Replaces the `{place}` token used across this file with a city or country name. */
export function fillPlace(text: string, place: string): string {
  return text.split("{place}").join(place);
}
