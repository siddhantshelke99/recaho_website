/**
 * Recaho Master Categorized FAQ Directory
 */

export type FaqCategory = {
  category: string;
  title: string;
  description: string;
  faqs: { question: string; answer: string }[];
};

export const masterFaqDirectory: FaqCategory[] = [
  {
    "category": "General",
    "title": "About Recaho",
    "description": "Everything you need to know about the platform, availability, and business models.",
    "faqs": [
      {
        "question": "What is Recaho?",
        "answer": "Recaho is an AI-powered, cloud-based restaurant operating platform that brings POS billing, kitchen display systems (KDS), inventory management, online ordering, CRM, customer loyalty, and business analytics into a unified cloud system. Trusted by 15,000+ businesses across 18+ countries."
      },
      {
        "question": "Which types of food & beverage businesses can use Recaho?",
        "answer": "Recaho is purpose-built for fine dining restaurants, quick service restaurants (QSR), caf\u00e9s, cloud kitchens, bakeries, sweet shops, ice cream parlours, pubs & microbreweries, food courts, food trucks, and multi-outlet enterprise chains."
      },
      {
        "question": "Is Recaho available internationally outside India?",
        "answer": "Yes. Recaho operates in 18+ countries including UAE, Saudi Arabia, Qatar, Oman, Bahrain, Kuwait, Singapore, Malaysia, Australia, New Zealand, UK, Mauritius, South Africa, Nepal, Sri Lanka, Maldives, Fiji, and Ghana."
      },
      {
        "question": "Can I access Recaho reports when away from the restaurant?",
        "answer": "Yes. Recaho is cloud-hosted on AWS. You can view live sales, item velocity, staff attendance, and inventory alerts from any web browser or mobile phone at any time."
      }
    ]
  },
  {
    "category": "POS & Front of House",
    "title": "Billing, Orders & Operations",
    "description": "How order taking, billing, table management, and payment processing work.",
    "faqs": [
      {
        "question": "Does Recaho POS work without internet?",
        "answer": "Yes. Recaho features an offline billing engine that allows you to punch orders, print KOTs, and generate customer receipts without interruption. All sales synchronize with the cloud once the network is restored."
      },
      {
        "question": "What hardware devices does Recaho support?",
        "answer": "Recaho runs on standard hardware: Windows PCs, Android touch terminals (Sunmi, iMin, Posiflex), iPads, Android tablets, and smartphones. It supports all standard 58mm & 80mm thermal receipt printers (USB, Ethernet, Wi-Fi, Bluetooth) and electronic cash drawers."
      },
      {
        "question": "Can captains take orders table-side on smartphones?",
        "answer": "Yes! The Recaho Captain App runs on any Android phone or tablet. Waiters take orders at the table, punch seat numbers, modifiers, and allergy notes, and the ticket instantly prints or displays in the kitchen."
      },
      {
        "question": "Can guests split bills or pay with multiple payment methods?",
        "answer": "Yes. Recaho allows split billing by seats, equal shares, or individual items. Cash, credit cards, digital wallets, gift cards, loyalty points, and UPI can be combined in a single transaction."
      }
    ]
  },
  {
    "category": "Kitchen Operations & KDS",
    "title": "Kitchen Display & Order Routing",
    "description": "Speed up service and eliminate kitchen confusion with smart ticket routing.",
    "faqs": [
      {
        "question": "How does the Kitchen Display System (KDS) reduce wait times?",
        "answer": "Instead of paper tickets that can get lost or stained, digital KDS screens organize orders chronologically with color-coded countdown timers. Chefs can mark items as prep-started, ready, or collected with a single touch."
      },
      {
        "question": "Can orders be routed to specific kitchen stations?",
        "answer": "Yes. Item-level routing directs bar orders to the bartender, pizza orders to the wood-fired oven, grill items to the grill master, and desserts to the pastry chef automatically."
      },
      {
        "question": "What is the KOT Performance Dashboard?",
        "answer": "The KOT Performance Dashboard tracks preparation time dish-by-dish, helping restaurant operators pinpoint prep bottlenecks, assess chef efficiency, and streamline the kitchen workflow."
      }
    ]
  },
  {
    "category": "Inventory & Supply Chain",
    "title": "Stock, Recipes & Food Costing",
    "description": "Control raw ingredient usage, prevent theft, and optimize menu margins.",
    "faqs": [
      {
        "question": "How does automatic recipe-based inventory depletion work?",
        "answer": "When you configure a recipe (e.g. 1 Margherita Pizza consumes 200g dough, 80g mozzarella, 50g tomato sauce), Recaho automatically deducts raw ingredients from inventory each time that item is billed."
      },
      {
        "question": "Can I manage central kitchen and warehouse transfers?",
        "answer": "Yes. Recaho includes complete commissary and central kitchen management with store indents, dispatch notes, Goods Receipt Notes (GRN), and inter-branch transfer tracking."
      },
      {
        "question": "Does Recaho alert me when stock is running low?",
        "answer": "Yes. Set minimum threshold levels for key ingredients. The system sends automatic alerts when items reach reorder levels and can auto-generate purchase orders to vendors."
      }
    ]
  },
  {
    "category": "Online Ordering & Integrations",
    "title": "Aggregators, Payments & Delivery",
    "description": "Connect direct QR ordering, aggregators, and payment gateways into one queue.",
    "faqs": [
      {
        "question": "Does Recaho integrate with Swiggy and Zomato?",
        "answer": "Yes. Online orders from Swiggy, Zomato, Dotpe, Magicpin, and Talabat land directly into Recaho POS and your kitchen KDS. Menu changes, pricing updates, and item turn-off/on sync across all channels instantly."
      },
      {
        "question": "Can I launch a direct online ordering website with QR menus?",
        "answer": "Yes. Recaho provides a commission-free digital menu and direct ordering web app. Diners can scan a QR code at the table or order from home for pickup and delivery, paying directly to your account."
      },
      {
        "question": "Which accounting platforms does Recaho integrate with?",
        "answer": "Recaho integrates with Tally, QuickBooks, Zoho Books, and SAP, syncing daily revenue, tax ledgers, expense entries, and vendor payables automatically."
      }
    ]
  },
  {
    "category": "Security, Cloud & Support",
    "title": "Data Safety & Implementation",
    "description": "Enterprise-grade reliability, user access permissions, and ongoing support.",
    "faqs": [
      {
        "question": "Where is my restaurant data hosted and is it safe?",
        "answer": "All restaurant data is hosted in high-availability AWS data centres with SSL/TLS encryption in transit and AES-256 encryption at rest, protected by automated daily backups."
      },
      {
        "question": "Can I restrict staff access to sensitive financial reports?",
        "answer": "Yes. Role-based access control (RBAC) allows you to define distinct permissions for cashiers, captains, kitchen staff, store managers, and business owners. Sensitive actions like voiding bills or applying discounts require supervisor authorization."
      },
      {
        "question": "What support is provided after installation?",
        "answer": "Every Recaho customer receives dedicated onboarding support, staff training, and access to 24/7 technical assistance via phone, live chat, and on-ground partner engineers."
      }
    ]
  }
];
