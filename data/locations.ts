/**
 * Recaho Global Location Directory
 * Country-wise & City-wise landing pages with verified local compliance.
 */

export type LocationInfo = {
  slug: string;
  legacySlug: string;
  name: string;
  type: "country" | "city";
  country: string;
  countryCode: string;
  region: string;
  currency: string;
  taxRule: string;
  aggregators: string[];
  paymentGateways: string[];
  title: string;
  description: string;
  heroHeading: string;
  heroSubheading: string;
  faqs: { question: string; answer: string }[];
};

export const verifiedLocations: LocationInfo[] = [
  {
    "slug": "agra",
    "legacySlug": "restaurant-management-software-in-agra",
    "name": "Agra",
    "type": "city",
    "country": "India",
    "countryCode": "IN",
    "region": "Uttar Pradesh",
    "currency": "INR",
    "taxRule": "GST 5% / 18% with E-Invoicing & E-Way Bill",
    "aggregators": [
      "Zomato",
      "Swiggy",
      "Dotpe",
      "Magicpin",
      "Direct QR Online Ordering"
    ],
    "paymentGateways": [
      "ICICI EDC",
      "Pine Labs",
      "Paytm",
      "PhonePe",
      "Razorpay",
      "UPI QR"
    ],
    "title": "Restaurant Management System in Agra \u2014 Recaho POS Billing Software",
    "description": "All-in-one restaurant POS and management system in Agra. Cloud & offline billing, inventory control, kitchen display system (KDS), online aggregator sync and GST 5% / 18% with E-Invoicing & E-Way Bill.",
    "heroHeading": "Restaurant POS & Management System in Agra",
    "heroSubheading": "Run your dining rooms, delivery channels, kitchens and multi-outlet operations in Agra with Recaho's unified restaurant operating platform. Fully compliant with GST 5% / 18% with E-Invoicing & E-Way Bill.",
    "faqs": [
      {
        "question": "Is Recaho fully compliant with restaurant tax regulations in Agra?",
        "answer": "Yes. Recaho is pre-configured for Agra with GST 5% / 18% with E-Invoicing & E-Way Bill. It automatically computes item-wise taxes, service charges, generates compliant QR receipts, and exports audit-ready tax reports."
      },
      {
        "question": "Can Recaho operate offline if internet goes down in Agra?",
        "answer": "Absolutely. Recaho features a hybrid offline billing engine. Your staff can punch orders, print KOTs, and settle customer bills without internet. Once connectivity resumes, all transactions sync automatically to the cloud."
      },
      {
        "question": "Which food delivery aggregators integrate with Recaho in Agra?",
        "answer": "In Agra, Recaho integrates with leading delivery platforms including Zomato, Swiggy, Dotpe. Aggregator orders land straight into your kitchen display (KDS) and billing queue without needing separate tablets."
      },
      {
        "question": "Can I manage multiple outlets across Agra from one central dashboard?",
        "answer": "Yes. Recaho's multi-outlet architecture enables restaurant groups and franchises to manage central menus, master recipes, warehouse-to-store transfers, and compare outlet sales performance in real time."
      },
      {
        "question": "How quickly can our restaurant in Agra go live with Recaho?",
        "answer": "Most restaurants in Agra go live within 24 to 48 hours. Our onboarding team assists with menu setup, inventory cataloguing, staff training, and printer configuration."
      }
    ]
  },
  {
    "slug": "ahmedabad",
    "legacySlug": "restaurant-management-software-in-ahmedabad",
    "name": "Ahmedabad",
    "type": "city",
    "country": "India",
    "countryCode": "IN",
    "region": "Gujarat",
    "currency": "INR",
    "taxRule": "GST 5% / 18% with E-Invoicing & E-Way Bill",
    "aggregators": [
      "Zomato",
      "Swiggy",
      "Dotpe",
      "Magicpin",
      "Direct QR Online Ordering"
    ],
    "paymentGateways": [
      "ICICI EDC",
      "Pine Labs",
      "Paytm",
      "PhonePe",
      "Razorpay",
      "UPI QR"
    ],
    "title": "Restaurant Management System in Ahmedabad \u2014 Recaho POS Billing Software",
    "description": "All-in-one restaurant POS and management system in Ahmedabad. Cloud & offline billing, inventory control, kitchen display system (KDS), online aggregator sync and GST 5% / 18% with E-Invoicing & E-Way Bill.",
    "heroHeading": "Restaurant POS & Management System in Ahmedabad",
    "heroSubheading": "Run your dining rooms, delivery channels, kitchens and multi-outlet operations in Ahmedabad with Recaho's unified restaurant operating platform. Fully compliant with GST 5% / 18% with E-Invoicing & E-Way Bill.",
    "faqs": [
      {
        "question": "Is Recaho fully compliant with restaurant tax regulations in Ahmedabad?",
        "answer": "Yes. Recaho is pre-configured for Ahmedabad with GST 5% / 18% with E-Invoicing & E-Way Bill. It automatically computes item-wise taxes, service charges, generates compliant QR receipts, and exports audit-ready tax reports."
      },
      {
        "question": "Can Recaho operate offline if internet goes down in Ahmedabad?",
        "answer": "Absolutely. Recaho features a hybrid offline billing engine. Your staff can punch orders, print KOTs, and settle customer bills without internet. Once connectivity resumes, all transactions sync automatically to the cloud."
      },
      {
        "question": "Which food delivery aggregators integrate with Recaho in Ahmedabad?",
        "answer": "In Ahmedabad, Recaho integrates with leading delivery platforms including Zomato, Swiggy, Dotpe. Aggregator orders land straight into your kitchen display (KDS) and billing queue without needing separate tablets."
      },
      {
        "question": "Can I manage multiple outlets across Ahmedabad from one central dashboard?",
        "answer": "Yes. Recaho's multi-outlet architecture enables restaurant groups and franchises to manage central menus, master recipes, warehouse-to-store transfers, and compare outlet sales performance in real time."
      },
      {
        "question": "How quickly can our restaurant in Ahmedabad go live with Recaho?",
        "answer": "Most restaurants in Ahmedabad go live within 24 to 48 hours. Our onboarding team assists with menu setup, inventory cataloguing, staff training, and printer configuration."
      }
    ]
  },
  {
    "slug": "amritsar",
    "legacySlug": "restaurant-management-software-in-amritsar",
    "name": "Amritsar",
    "type": "city",
    "country": "India",
    "countryCode": "IN",
    "region": "Punjab",
    "currency": "INR",
    "taxRule": "GST 5% / 18% with E-Invoicing & E-Way Bill",
    "aggregators": [
      "Zomato",
      "Swiggy",
      "Dotpe",
      "Magicpin",
      "Direct QR Online Ordering"
    ],
    "paymentGateways": [
      "ICICI EDC",
      "Pine Labs",
      "Paytm",
      "PhonePe",
      "Razorpay",
      "UPI QR"
    ],
    "title": "Restaurant Management System in Amritsar \u2014 Recaho POS Billing Software",
    "description": "All-in-one restaurant POS and management system in Amritsar. Cloud & offline billing, inventory control, kitchen display system (KDS), online aggregator sync and GST 5% / 18% with E-Invoicing & E-Way Bill.",
    "heroHeading": "Restaurant POS & Management System in Amritsar",
    "heroSubheading": "Run your dining rooms, delivery channels, kitchens and multi-outlet operations in Amritsar with Recaho's unified restaurant operating platform. Fully compliant with GST 5% / 18% with E-Invoicing & E-Way Bill.",
    "faqs": [
      {
        "question": "Is Recaho fully compliant with restaurant tax regulations in Amritsar?",
        "answer": "Yes. Recaho is pre-configured for Amritsar with GST 5% / 18% with E-Invoicing & E-Way Bill. It automatically computes item-wise taxes, service charges, generates compliant QR receipts, and exports audit-ready tax reports."
      },
      {
        "question": "Can Recaho operate offline if internet goes down in Amritsar?",
        "answer": "Absolutely. Recaho features a hybrid offline billing engine. Your staff can punch orders, print KOTs, and settle customer bills without internet. Once connectivity resumes, all transactions sync automatically to the cloud."
      },
      {
        "question": "Which food delivery aggregators integrate with Recaho in Amritsar?",
        "answer": "In Amritsar, Recaho integrates with leading delivery platforms including Zomato, Swiggy, Dotpe. Aggregator orders land straight into your kitchen display (KDS) and billing queue without needing separate tablets."
      },
      {
        "question": "Can I manage multiple outlets across Amritsar from one central dashboard?",
        "answer": "Yes. Recaho's multi-outlet architecture enables restaurant groups and franchises to manage central menus, master recipes, warehouse-to-store transfers, and compare outlet sales performance in real time."
      },
      {
        "question": "How quickly can our restaurant in Amritsar go live with Recaho?",
        "answer": "Most restaurants in Amritsar go live within 24 to 48 hours. Our onboarding team assists with menu setup, inventory cataloguing, staff training, and printer configuration."
      }
    ]
  },
  {
    "slug": "australia",
    "legacySlug": "restaurant-management-software-in-australia",
    "name": "Australia",
    "type": "country",
    "country": "Australia",
    "countryCode": "AU",
    "region": "Australia",
    "currency": "AUD",
    "taxRule": "ATO GST 10%",
    "aggregators": [
      "Deliveroo",
      "Uber Eats",
      "Just Eat"
    ],
    "paymentGateways": [
      "Apple Pay",
      "Google Pay",
      "Visa / Mastercard",
      "Local QR Wallets"
    ],
    "title": "Restaurant Management System in Australia \u2014 Recaho POS Billing Software",
    "description": "All-in-one restaurant POS and management system in Australia. Cloud & offline billing, inventory control, kitchen display system (KDS), online aggregator sync and ATO GST 10%.",
    "heroHeading": "Restaurant POS & Management System in Australia",
    "heroSubheading": "Run your dining rooms, delivery channels, kitchens and multi-outlet operations in Australia with Recaho's unified restaurant operating platform. Fully compliant with ATO GST 10%.",
    "faqs": [
      {
        "question": "Is Recaho fully compliant with restaurant tax regulations in Australia?",
        "answer": "Yes. Recaho is pre-configured for Australia with ATO GST 10%. It automatically computes item-wise taxes, service charges, generates compliant QR receipts, and exports audit-ready tax reports."
      },
      {
        "question": "Can Recaho operate offline if internet goes down in Australia?",
        "answer": "Absolutely. Recaho features a hybrid offline billing engine. Your staff can punch orders, print KOTs, and settle customer bills without internet. Once connectivity resumes, all transactions sync automatically to the cloud."
      },
      {
        "question": "Which food delivery aggregators integrate with Recaho in Australia?",
        "answer": "In Australia, Recaho integrates with leading delivery platforms including Deliveroo, Uber Eats, Just Eat. Aggregator orders land straight into your kitchen display (KDS) and billing queue without needing separate tablets."
      },
      {
        "question": "Can I manage multiple outlets across Australia from one central dashboard?",
        "answer": "Yes. Recaho's multi-outlet architecture enables restaurant groups and franchises to manage central menus, master recipes, warehouse-to-store transfers, and compare outlet sales performance in real time."
      },
      {
        "question": "How quickly can our restaurant in Australia go live with Recaho?",
        "answer": "Most restaurants in Australia go live within 24 to 48 hours. Our onboarding team assists with menu setup, inventory cataloguing, staff training, and printer configuration."
      }
    ]
  },
  {
    "slug": "bahrain",
    "legacySlug": "restaurant-management-software-in-bahrain",
    "name": "Bahrain",
    "type": "country",
    "country": "Bahrain",
    "countryCode": "BH",
    "region": "Bahrain",
    "currency": "BHD",
    "taxRule": "NBR VAT 10%",
    "aggregators": [
      "Talabat",
      "Deliveroo",
      "Noon Food",
      "Uber Eats"
    ],
    "paymentGateways": [
      "Apple Pay",
      "Google Pay",
      "Visa / Mastercard",
      "Local QR Wallets"
    ],
    "title": "Restaurant Management System in Bahrain \u2014 Recaho POS Billing Software",
    "description": "All-in-one restaurant POS and management system in Bahrain. Cloud & offline billing, inventory control, kitchen display system (KDS), online aggregator sync and NBR VAT 10%.",
    "heroHeading": "Restaurant POS & Management System in Bahrain",
    "heroSubheading": "Run your dining rooms, delivery channels, kitchens and multi-outlet operations in Bahrain with Recaho's unified restaurant operating platform. Fully compliant with NBR VAT 10%.",
    "faqs": [
      {
        "question": "Is Recaho fully compliant with restaurant tax regulations in Bahrain?",
        "answer": "Yes. Recaho is pre-configured for Bahrain with NBR VAT 10%. It automatically computes item-wise taxes, service charges, generates compliant QR receipts, and exports audit-ready tax reports."
      },
      {
        "question": "Can Recaho operate offline if internet goes down in Bahrain?",
        "answer": "Absolutely. Recaho features a hybrid offline billing engine. Your staff can punch orders, print KOTs, and settle customer bills without internet. Once connectivity resumes, all transactions sync automatically to the cloud."
      },
      {
        "question": "Which food delivery aggregators integrate with Recaho in Bahrain?",
        "answer": "In Bahrain, Recaho integrates with leading delivery platforms including Talabat, Deliveroo, Noon Food. Aggregator orders land straight into your kitchen display (KDS) and billing queue without needing separate tablets."
      },
      {
        "question": "Can I manage multiple outlets across Bahrain from one central dashboard?",
        "answer": "Yes. Recaho's multi-outlet architecture enables restaurant groups and franchises to manage central menus, master recipes, warehouse-to-store transfers, and compare outlet sales performance in real time."
      },
      {
        "question": "How quickly can our restaurant in Bahrain go live with Recaho?",
        "answer": "Most restaurants in Bahrain go live within 24 to 48 hours. Our onboarding team assists with menu setup, inventory cataloguing, staff training, and printer configuration."
      }
    ]
  },
  {
    "slug": "bareilly",
    "legacySlug": "restaurant-management-software-in-bareilly",
    "name": "Bareilly",
    "type": "city",
    "country": "India",
    "countryCode": "IN",
    "region": "Uttar Pradesh",
    "currency": "INR",
    "taxRule": "GST 5% / 18% with E-Invoicing & E-Way Bill",
    "aggregators": [
      "Zomato",
      "Swiggy",
      "Dotpe",
      "Magicpin",
      "Direct QR Online Ordering"
    ],
    "paymentGateways": [
      "ICICI EDC",
      "Pine Labs",
      "Paytm",
      "PhonePe",
      "Razorpay",
      "UPI QR"
    ],
    "title": "Restaurant Management System in Bareilly \u2014 Recaho POS Billing Software",
    "description": "All-in-one restaurant POS and management system in Bareilly. Cloud & offline billing, inventory control, kitchen display system (KDS), online aggregator sync and GST 5% / 18% with E-Invoicing & E-Way Bill.",
    "heroHeading": "Restaurant POS & Management System in Bareilly",
    "heroSubheading": "Run your dining rooms, delivery channels, kitchens and multi-outlet operations in Bareilly with Recaho's unified restaurant operating platform. Fully compliant with GST 5% / 18% with E-Invoicing & E-Way Bill.",
    "faqs": [
      {
        "question": "Is Recaho fully compliant with restaurant tax regulations in Bareilly?",
        "answer": "Yes. Recaho is pre-configured for Bareilly with GST 5% / 18% with E-Invoicing & E-Way Bill. It automatically computes item-wise taxes, service charges, generates compliant QR receipts, and exports audit-ready tax reports."
      },
      {
        "question": "Can Recaho operate offline if internet goes down in Bareilly?",
        "answer": "Absolutely. Recaho features a hybrid offline billing engine. Your staff can punch orders, print KOTs, and settle customer bills without internet. Once connectivity resumes, all transactions sync automatically to the cloud."
      },
      {
        "question": "Which food delivery aggregators integrate with Recaho in Bareilly?",
        "answer": "In Bareilly, Recaho integrates with leading delivery platforms including Zomato, Swiggy, Dotpe. Aggregator orders land straight into your kitchen display (KDS) and billing queue without needing separate tablets."
      },
      {
        "question": "Can I manage multiple outlets across Bareilly from one central dashboard?",
        "answer": "Yes. Recaho's multi-outlet architecture enables restaurant groups and franchises to manage central menus, master recipes, warehouse-to-store transfers, and compare outlet sales performance in real time."
      },
      {
        "question": "How quickly can our restaurant in Bareilly go live with Recaho?",
        "answer": "Most restaurants in Bareilly go live within 24 to 48 hours. Our onboarding team assists with menu setup, inventory cataloguing, staff training, and printer configuration."
      }
    ]
  },
  {
    "slug": "bhopal",
    "legacySlug": "restaurant-management-software-in-bhopal",
    "name": "Bhopal",
    "type": "city",
    "country": "India",
    "countryCode": "IN",
    "region": "Madhya Pradesh",
    "currency": "INR",
    "taxRule": "GST 5% / 18% with E-Invoicing & E-Way Bill",
    "aggregators": [
      "Zomato",
      "Swiggy",
      "Dotpe",
      "Magicpin",
      "Direct QR Online Ordering"
    ],
    "paymentGateways": [
      "ICICI EDC",
      "Pine Labs",
      "Paytm",
      "PhonePe",
      "Razorpay",
      "UPI QR"
    ],
    "title": "Restaurant Management System in Bhopal \u2014 Recaho POS Billing Software",
    "description": "All-in-one restaurant POS and management system in Bhopal. Cloud & offline billing, inventory control, kitchen display system (KDS), online aggregator sync and GST 5% / 18% with E-Invoicing & E-Way Bill.",
    "heroHeading": "Restaurant POS & Management System in Bhopal",
    "heroSubheading": "Run your dining rooms, delivery channels, kitchens and multi-outlet operations in Bhopal with Recaho's unified restaurant operating platform. Fully compliant with GST 5% / 18% with E-Invoicing & E-Way Bill.",
    "faqs": [
      {
        "question": "Is Recaho fully compliant with restaurant tax regulations in Bhopal?",
        "answer": "Yes. Recaho is pre-configured for Bhopal with GST 5% / 18% with E-Invoicing & E-Way Bill. It automatically computes item-wise taxes, service charges, generates compliant QR receipts, and exports audit-ready tax reports."
      },
      {
        "question": "Can Recaho operate offline if internet goes down in Bhopal?",
        "answer": "Absolutely. Recaho features a hybrid offline billing engine. Your staff can punch orders, print KOTs, and settle customer bills without internet. Once connectivity resumes, all transactions sync automatically to the cloud."
      },
      {
        "question": "Which food delivery aggregators integrate with Recaho in Bhopal?",
        "answer": "In Bhopal, Recaho integrates with leading delivery platforms including Zomato, Swiggy, Dotpe. Aggregator orders land straight into your kitchen display (KDS) and billing queue without needing separate tablets."
      },
      {
        "question": "Can I manage multiple outlets across Bhopal from one central dashboard?",
        "answer": "Yes. Recaho's multi-outlet architecture enables restaurant groups and franchises to manage central menus, master recipes, warehouse-to-store transfers, and compare outlet sales performance in real time."
      },
      {
        "question": "How quickly can our restaurant in Bhopal go live with Recaho?",
        "answer": "Most restaurants in Bhopal go live within 24 to 48 hours. Our onboarding team assists with menu setup, inventory cataloguing, staff training, and printer configuration."
      }
    ]
  },
  {
    "slug": "chandigarh",
    "legacySlug": "restaurant-management-software-in-chandigarh",
    "name": "Chandigarh",
    "type": "city",
    "country": "India",
    "countryCode": "IN",
    "region": "Punjab & Haryana",
    "currency": "INR",
    "taxRule": "GST 5% / 18% with E-Invoicing & E-Way Bill",
    "aggregators": [
      "Zomato",
      "Swiggy",
      "Dotpe",
      "Magicpin",
      "Direct QR Online Ordering"
    ],
    "paymentGateways": [
      "ICICI EDC",
      "Pine Labs",
      "Paytm",
      "PhonePe",
      "Razorpay",
      "UPI QR"
    ],
    "title": "Restaurant Management System in Chandigarh \u2014 Recaho POS Billing Software",
    "description": "All-in-one restaurant POS and management system in Chandigarh. Cloud & offline billing, inventory control, kitchen display system (KDS), online aggregator sync and GST 5% / 18% with E-Invoicing & E-Way Bill.",
    "heroHeading": "Restaurant POS & Management System in Chandigarh",
    "heroSubheading": "Run your dining rooms, delivery channels, kitchens and multi-outlet operations in Chandigarh with Recaho's unified restaurant operating platform. Fully compliant with GST 5% / 18% with E-Invoicing & E-Way Bill.",
    "faqs": [
      {
        "question": "Is Recaho fully compliant with restaurant tax regulations in Chandigarh?",
        "answer": "Yes. Recaho is pre-configured for Chandigarh with GST 5% / 18% with E-Invoicing & E-Way Bill. It automatically computes item-wise taxes, service charges, generates compliant QR receipts, and exports audit-ready tax reports."
      },
      {
        "question": "Can Recaho operate offline if internet goes down in Chandigarh?",
        "answer": "Absolutely. Recaho features a hybrid offline billing engine. Your staff can punch orders, print KOTs, and settle customer bills without internet. Once connectivity resumes, all transactions sync automatically to the cloud."
      },
      {
        "question": "Which food delivery aggregators integrate with Recaho in Chandigarh?",
        "answer": "In Chandigarh, Recaho integrates with leading delivery platforms including Zomato, Swiggy, Dotpe. Aggregator orders land straight into your kitchen display (KDS) and billing queue without needing separate tablets."
      },
      {
        "question": "Can I manage multiple outlets across Chandigarh from one central dashboard?",
        "answer": "Yes. Recaho's multi-outlet architecture enables restaurant groups and franchises to manage central menus, master recipes, warehouse-to-store transfers, and compare outlet sales performance in real time."
      },
      {
        "question": "How quickly can our restaurant in Chandigarh go live with Recaho?",
        "answer": "Most restaurants in Chandigarh go live within 24 to 48 hours. Our onboarding team assists with menu setup, inventory cataloguing, staff training, and printer configuration."
      }
    ]
  },
  {
    "slug": "chennai",
    "legacySlug": "restaurant-management-software-in-chennai",
    "name": "Chennai",
    "type": "city",
    "country": "India",
    "countryCode": "IN",
    "region": "Tamil Nadu",
    "currency": "INR",
    "taxRule": "GST 5% / 18% with E-Invoicing & E-Way Bill",
    "aggregators": [
      "Zomato",
      "Swiggy",
      "Dotpe",
      "Magicpin",
      "Direct QR Online Ordering"
    ],
    "paymentGateways": [
      "ICICI EDC",
      "Pine Labs",
      "Paytm",
      "PhonePe",
      "Razorpay",
      "UPI QR"
    ],
    "title": "Restaurant Management System in Chennai \u2014 Recaho POS Billing Software",
    "description": "All-in-one restaurant POS and management system in Chennai. Cloud & offline billing, inventory control, kitchen display system (KDS), online aggregator sync and GST 5% / 18% with E-Invoicing & E-Way Bill.",
    "heroHeading": "Restaurant POS & Management System in Chennai",
    "heroSubheading": "Run your dining rooms, delivery channels, kitchens and multi-outlet operations in Chennai with Recaho's unified restaurant operating platform. Fully compliant with GST 5% / 18% with E-Invoicing & E-Way Bill.",
    "faqs": [
      {
        "question": "Is Recaho fully compliant with restaurant tax regulations in Chennai?",
        "answer": "Yes. Recaho is pre-configured for Chennai with GST 5% / 18% with E-Invoicing & E-Way Bill. It automatically computes item-wise taxes, service charges, generates compliant QR receipts, and exports audit-ready tax reports."
      },
      {
        "question": "Can Recaho operate offline if internet goes down in Chennai?",
        "answer": "Absolutely. Recaho features a hybrid offline billing engine. Your staff can punch orders, print KOTs, and settle customer bills without internet. Once connectivity resumes, all transactions sync automatically to the cloud."
      },
      {
        "question": "Which food delivery aggregators integrate with Recaho in Chennai?",
        "answer": "In Chennai, Recaho integrates with leading delivery platforms including Zomato, Swiggy, Dotpe. Aggregator orders land straight into your kitchen display (KDS) and billing queue without needing separate tablets."
      },
      {
        "question": "Can I manage multiple outlets across Chennai from one central dashboard?",
        "answer": "Yes. Recaho's multi-outlet architecture enables restaurant groups and franchises to manage central menus, master recipes, warehouse-to-store transfers, and compare outlet sales performance in real time."
      },
      {
        "question": "How quickly can our restaurant in Chennai go live with Recaho?",
        "answer": "Most restaurants in Chennai go live within 24 to 48 hours. Our onboarding team assists with menu setup, inventory cataloguing, staff training, and printer configuration."
      }
    ]
  },
  {
    "slug": "coimbatore",
    "legacySlug": "restaurant-management-software-in-coimbatore",
    "name": "Coimbatore",
    "type": "city",
    "country": "India",
    "countryCode": "IN",
    "region": "Tamil Nadu",
    "currency": "INR",
    "taxRule": "GST 5% / 18% with E-Invoicing & E-Way Bill",
    "aggregators": [
      "Zomato",
      "Swiggy",
      "Dotpe",
      "Magicpin",
      "Direct QR Online Ordering"
    ],
    "paymentGateways": [
      "ICICI EDC",
      "Pine Labs",
      "Paytm",
      "PhonePe",
      "Razorpay",
      "UPI QR"
    ],
    "title": "Restaurant Management System in Coimbatore \u2014 Recaho POS Billing Software",
    "description": "All-in-one restaurant POS and management system in Coimbatore. Cloud & offline billing, inventory control, kitchen display system (KDS), online aggregator sync and GST 5% / 18% with E-Invoicing & E-Way Bill.",
    "heroHeading": "Restaurant POS & Management System in Coimbatore",
    "heroSubheading": "Run your dining rooms, delivery channels, kitchens and multi-outlet operations in Coimbatore with Recaho's unified restaurant operating platform. Fully compliant with GST 5% / 18% with E-Invoicing & E-Way Bill.",
    "faqs": [
      {
        "question": "Is Recaho fully compliant with restaurant tax regulations in Coimbatore?",
        "answer": "Yes. Recaho is pre-configured for Coimbatore with GST 5% / 18% with E-Invoicing & E-Way Bill. It automatically computes item-wise taxes, service charges, generates compliant QR receipts, and exports audit-ready tax reports."
      },
      {
        "question": "Can Recaho operate offline if internet goes down in Coimbatore?",
        "answer": "Absolutely. Recaho features a hybrid offline billing engine. Your staff can punch orders, print KOTs, and settle customer bills without internet. Once connectivity resumes, all transactions sync automatically to the cloud."
      },
      {
        "question": "Which food delivery aggregators integrate with Recaho in Coimbatore?",
        "answer": "In Coimbatore, Recaho integrates with leading delivery platforms including Zomato, Swiggy, Dotpe. Aggregator orders land straight into your kitchen display (KDS) and billing queue without needing separate tablets."
      },
      {
        "question": "Can I manage multiple outlets across Coimbatore from one central dashboard?",
        "answer": "Yes. Recaho's multi-outlet architecture enables restaurant groups and franchises to manage central menus, master recipes, warehouse-to-store transfers, and compare outlet sales performance in real time."
      },
      {
        "question": "How quickly can our restaurant in Coimbatore go live with Recaho?",
        "answer": "Most restaurants in Coimbatore go live within 24 to 48 hours. Our onboarding team assists with menu setup, inventory cataloguing, staff training, and printer configuration."
      }
    ]
  },
  {
    "slug": "delhi",
    "legacySlug": "restaurant-management-software-in-delhi",
    "name": "Delhi NCR",
    "type": "city",
    "country": "India",
    "countryCode": "IN",
    "region": "Delhi",
    "currency": "INR",
    "taxRule": "GST 5% / 18% with E-Invoicing & E-Way Bill",
    "aggregators": [
      "Zomato",
      "Swiggy",
      "Dotpe",
      "Magicpin",
      "Direct QR Online Ordering"
    ],
    "paymentGateways": [
      "ICICI EDC",
      "Pine Labs",
      "Paytm",
      "PhonePe",
      "Razorpay",
      "UPI QR"
    ],
    "title": "Restaurant Management System in Delhi \u2014 Recaho POS Billing Software",
    "description": "All-in-one restaurant POS and management system in Delhi NCR. Cloud & offline billing, inventory control, kitchen display system (KDS), online aggregator sync and GST 5% / 18% with E-Invoicing & E-Way Bill.",
    "heroHeading": "Restaurant POS & Management System in Delhi NCR",
    "heroSubheading": "Run your dining rooms, delivery channels, kitchens and multi-outlet operations in Delhi NCR with Recaho's unified restaurant operating platform. Fully compliant with GST 5% / 18% with E-Invoicing & E-Way Bill.",
    "faqs": [
      {
        "question": "Is Recaho fully compliant with restaurant tax regulations in Delhi NCR?",
        "answer": "Yes. Recaho is pre-configured for Delhi NCR with GST 5% / 18% with E-Invoicing & E-Way Bill. It automatically computes item-wise taxes, service charges, generates compliant QR receipts, and exports audit-ready tax reports."
      },
      {
        "question": "Can Recaho operate offline if internet goes down in Delhi NCR?",
        "answer": "Absolutely. Recaho features a hybrid offline billing engine. Your staff can punch orders, print KOTs, and settle customer bills without internet. Once connectivity resumes, all transactions sync automatically to the cloud."
      },
      {
        "question": "Which food delivery aggregators integrate with Recaho in Delhi NCR?",
        "answer": "In Delhi NCR, Recaho integrates with leading delivery platforms including Zomato, Swiggy, Dotpe. Aggregator orders land straight into your kitchen display (KDS) and billing queue without needing separate tablets."
      },
      {
        "question": "Can I manage multiple outlets across Delhi NCR from one central dashboard?",
        "answer": "Yes. Recaho's multi-outlet architecture enables restaurant groups and franchises to manage central menus, master recipes, warehouse-to-store transfers, and compare outlet sales performance in real time."
      },
      {
        "question": "How quickly can our restaurant in Delhi NCR go live with Recaho?",
        "answer": "Most restaurants in Delhi NCR go live within 24 to 48 hours. Our onboarding team assists with menu setup, inventory cataloguing, staff training, and printer configuration."
      }
    ]
  },
  {
    "slug": "dhanbad",
    "legacySlug": "restaurant-management-software-in-dhanbad",
    "name": "Dhanbad",
    "type": "city",
    "country": "India",
    "countryCode": "IN",
    "region": "Jharkhand",
    "currency": "INR",
    "taxRule": "GST 5% / 18% with E-Invoicing & E-Way Bill",
    "aggregators": [
      "Zomato",
      "Swiggy",
      "Dotpe",
      "Magicpin",
      "Direct QR Online Ordering"
    ],
    "paymentGateways": [
      "ICICI EDC",
      "Pine Labs",
      "Paytm",
      "PhonePe",
      "Razorpay",
      "UPI QR"
    ],
    "title": "Restaurant Management System in Dhanbad \u2014 Recaho POS Billing Software",
    "description": "All-in-one restaurant POS and management system in Dhanbad. Cloud & offline billing, inventory control, kitchen display system (KDS), online aggregator sync and GST 5% / 18% with E-Invoicing & E-Way Bill.",
    "heroHeading": "Restaurant POS & Management System in Dhanbad",
    "heroSubheading": "Run your dining rooms, delivery channels, kitchens and multi-outlet operations in Dhanbad with Recaho's unified restaurant operating platform. Fully compliant with GST 5% / 18% with E-Invoicing & E-Way Bill.",
    "faqs": [
      {
        "question": "Is Recaho fully compliant with restaurant tax regulations in Dhanbad?",
        "answer": "Yes. Recaho is pre-configured for Dhanbad with GST 5% / 18% with E-Invoicing & E-Way Bill. It automatically computes item-wise taxes, service charges, generates compliant QR receipts, and exports audit-ready tax reports."
      },
      {
        "question": "Can Recaho operate offline if internet goes down in Dhanbad?",
        "answer": "Absolutely. Recaho features a hybrid offline billing engine. Your staff can punch orders, print KOTs, and settle customer bills without internet. Once connectivity resumes, all transactions sync automatically to the cloud."
      },
      {
        "question": "Which food delivery aggregators integrate with Recaho in Dhanbad?",
        "answer": "In Dhanbad, Recaho integrates with leading delivery platforms including Zomato, Swiggy, Dotpe. Aggregator orders land straight into your kitchen display (KDS) and billing queue without needing separate tablets."
      },
      {
        "question": "Can I manage multiple outlets across Dhanbad from one central dashboard?",
        "answer": "Yes. Recaho's multi-outlet architecture enables restaurant groups and franchises to manage central menus, master recipes, warehouse-to-store transfers, and compare outlet sales performance in real time."
      },
      {
        "question": "How quickly can our restaurant in Dhanbad go live with Recaho?",
        "answer": "Most restaurants in Dhanbad go live within 24 to 48 hours. Our onboarding team assists with menu setup, inventory cataloguing, staff training, and printer configuration."
      }
    ]
  },
  {
    "slug": "dubai",
    "legacySlug": "restaurant-management-software-in-dubai",
    "name": "Dubai",
    "type": "city",
    "country": "United Arab Emirates",
    "countryCode": "AE",
    "region": "Dubai Emirate",
    "currency": "AED",
    "taxRule": "FTA VAT 5% with QR Tax Invoices",
    "aggregators": [
      "Talabat",
      "Deliveroo",
      "Noon Food",
      "Careem NOW"
    ],
    "paymentGateways": [
      "Network International",
      "Telr",
      "Apple Pay",
      "Stripe"
    ],
    "title": "Restaurant Management System in Dubai | Billing & POS Software",
    "description": "All-in-one Restaurant Management System in Dubai with fast POS billing, VAT-ready reports, inventory control & KOT for restaurants, caf\u00e9s & QSRs.",
    "heroHeading": "Restaurant POS & Management System in Dubai",
    "heroSubheading": "Run your dining rooms, delivery channels, kitchens and multi-outlet operations in Dubai with Recaho's unified restaurant operating platform. Fully compliant with FTA VAT 5% with QR Tax Invoices.",
    "faqs": [
      {
        "question": "Is Recaho fully compliant with restaurant tax regulations in Dubai?",
        "answer": "Yes. Recaho is pre-configured for Dubai with FTA VAT 5% with QR Tax Invoices. It automatically computes item-wise taxes, service charges, generates compliant QR receipts, and exports audit-ready tax reports."
      },
      {
        "question": "Can Recaho operate offline if internet goes down in Dubai?",
        "answer": "Absolutely. Recaho features a hybrid offline billing engine. Your staff can punch orders, print KOTs, and settle customer bills without internet. Once connectivity resumes, all transactions sync automatically to the cloud."
      },
      {
        "question": "Which food delivery aggregators integrate with Recaho in Dubai?",
        "answer": "In Dubai, Recaho integrates with leading delivery platforms including Talabat, Deliveroo, Noon Food. Aggregator orders land straight into your kitchen display (KDS) and billing queue without needing separate tablets."
      },
      {
        "question": "Can I manage multiple outlets across Dubai from one central dashboard?",
        "answer": "Yes. Recaho's multi-outlet architecture enables restaurant groups and franchises to manage central menus, master recipes, warehouse-to-store transfers, and compare outlet sales performance in real time."
      },
      {
        "question": "How quickly can our restaurant in Dubai go live with Recaho?",
        "answer": "Most restaurants in Dubai go live within 24 to 48 hours. Our onboarding team assists with menu setup, inventory cataloguing, staff training, and printer configuration."
      }
    ]
  },
  {
    "slug": "faridabad",
    "legacySlug": "restaurant-management-software-in-faridabad",
    "name": "Faridabad",
    "type": "city",
    "country": "India",
    "countryCode": "IN",
    "region": "Haryana",
    "currency": "INR",
    "taxRule": "GST 5% / 18% with E-Invoicing & E-Way Bill",
    "aggregators": [
      "Zomato",
      "Swiggy",
      "Dotpe",
      "Magicpin",
      "Direct QR Online Ordering"
    ],
    "paymentGateways": [
      "ICICI EDC",
      "Pine Labs",
      "Paytm",
      "PhonePe",
      "Razorpay",
      "UPI QR"
    ],
    "title": "Restaurant Management System in Faridabad \u2014 Recaho POS Billing Software",
    "description": "All-in-one restaurant POS and management system in Faridabad. Cloud & offline billing, inventory control, kitchen display system (KDS), online aggregator sync and GST 5% / 18% with E-Invoicing & E-Way Bill.",
    "heroHeading": "Restaurant POS & Management System in Faridabad",
    "heroSubheading": "Run your dining rooms, delivery channels, kitchens and multi-outlet operations in Faridabad with Recaho's unified restaurant operating platform. Fully compliant with GST 5% / 18% with E-Invoicing & E-Way Bill.",
    "faqs": [
      {
        "question": "Is Recaho fully compliant with restaurant tax regulations in Faridabad?",
        "answer": "Yes. Recaho is pre-configured for Faridabad with GST 5% / 18% with E-Invoicing & E-Way Bill. It automatically computes item-wise taxes, service charges, generates compliant QR receipts, and exports audit-ready tax reports."
      },
      {
        "question": "Can Recaho operate offline if internet goes down in Faridabad?",
        "answer": "Absolutely. Recaho features a hybrid offline billing engine. Your staff can punch orders, print KOTs, and settle customer bills without internet. Once connectivity resumes, all transactions sync automatically to the cloud."
      },
      {
        "question": "Which food delivery aggregators integrate with Recaho in Faridabad?",
        "answer": "In Faridabad, Recaho integrates with leading delivery platforms including Zomato, Swiggy, Dotpe. Aggregator orders land straight into your kitchen display (KDS) and billing queue without needing separate tablets."
      },
      {
        "question": "Can I manage multiple outlets across Faridabad from one central dashboard?",
        "answer": "Yes. Recaho's multi-outlet architecture enables restaurant groups and franchises to manage central menus, master recipes, warehouse-to-store transfers, and compare outlet sales performance in real time."
      },
      {
        "question": "How quickly can our restaurant in Faridabad go live with Recaho?",
        "answer": "Most restaurants in Faridabad go live within 24 to 48 hours. Our onboarding team assists with menu setup, inventory cataloguing, staff training, and printer configuration."
      }
    ]
  },
  {
    "slug": "ghana",
    "legacySlug": "restaurant-management-software-in-ghana",
    "name": "Ghana",
    "type": "country",
    "country": "Ghana",
    "countryCode": "GH",
    "region": "Ghana",
    "currency": "GHS",
    "taxRule": "GRA VAT & NHIL",
    "aggregators": [
      "Local Delivery Aggregators"
    ],
    "paymentGateways": [
      "Apple Pay",
      "Google Pay",
      "Visa / Mastercard",
      "Local QR Wallets"
    ],
    "title": "Restaurant Management System in Ghana \u2014 Recaho POS Billing Software",
    "description": "All-in-one restaurant POS and management system in Ghana. Cloud & offline billing, inventory control, kitchen display system (KDS), online aggregator sync and GRA VAT & NHIL.",
    "heroHeading": "Restaurant POS & Management System in Ghana",
    "heroSubheading": "Run your dining rooms, delivery channels, kitchens and multi-outlet operations in Ghana with Recaho's unified restaurant operating platform. Fully compliant with GRA VAT & NHIL.",
    "faqs": [
      {
        "question": "Is Recaho fully compliant with restaurant tax regulations in Ghana?",
        "answer": "Yes. Recaho is pre-configured for Ghana with GRA VAT & NHIL. It automatically computes item-wise taxes, service charges, generates compliant QR receipts, and exports audit-ready tax reports."
      },
      {
        "question": "Can Recaho operate offline if internet goes down in Ghana?",
        "answer": "Absolutely. Recaho features a hybrid offline billing engine. Your staff can punch orders, print KOTs, and settle customer bills without internet. Once connectivity resumes, all transactions sync automatically to the cloud."
      },
      {
        "question": "Which food delivery aggregators integrate with Recaho in Ghana?",
        "answer": "In Ghana, Recaho integrates with leading delivery platforms including Local Delivery Aggregators. Aggregator orders land straight into your kitchen display (KDS) and billing queue without needing separate tablets."
      },
      {
        "question": "Can I manage multiple outlets across Ghana from one central dashboard?",
        "answer": "Yes. Recaho's multi-outlet architecture enables restaurant groups and franchises to manage central menus, master recipes, warehouse-to-store transfers, and compare outlet sales performance in real time."
      },
      {
        "question": "How quickly can our restaurant in Ghana go live with Recaho?",
        "answer": "Most restaurants in Ghana go live within 24 to 48 hours. Our onboarding team assists with menu setup, inventory cataloguing, staff training, and printer configuration."
      }
    ]
  },
  {
    "slug": "ghaziabad",
    "legacySlug": "restaurant-management-software-in-ghaziabad",
    "name": "Ghaziabad",
    "type": "city",
    "country": "India",
    "countryCode": "IN",
    "region": "Uttar Pradesh",
    "currency": "INR",
    "taxRule": "GST 5% / 18% with E-Invoicing & E-Way Bill",
    "aggregators": [
      "Zomato",
      "Swiggy",
      "Dotpe",
      "Magicpin",
      "Direct QR Online Ordering"
    ],
    "paymentGateways": [
      "ICICI EDC",
      "Pine Labs",
      "Paytm",
      "PhonePe",
      "Razorpay",
      "UPI QR"
    ],
    "title": "Restaurant Management System in Ghaziabad \u2014 Recaho POS Billing Software",
    "description": "All-in-one restaurant POS and management system in Ghaziabad. Cloud & offline billing, inventory control, kitchen display system (KDS), online aggregator sync and GST 5% / 18% with E-Invoicing & E-Way Bill.",
    "heroHeading": "Restaurant POS & Management System in Ghaziabad",
    "heroSubheading": "Run your dining rooms, delivery channels, kitchens and multi-outlet operations in Ghaziabad with Recaho's unified restaurant operating platform. Fully compliant with GST 5% / 18% with E-Invoicing & E-Way Bill.",
    "faqs": [
      {
        "question": "Is Recaho fully compliant with restaurant tax regulations in Ghaziabad?",
        "answer": "Yes. Recaho is pre-configured for Ghaziabad with GST 5% / 18% with E-Invoicing & E-Way Bill. It automatically computes item-wise taxes, service charges, generates compliant QR receipts, and exports audit-ready tax reports."
      },
      {
        "question": "Can Recaho operate offline if internet goes down in Ghaziabad?",
        "answer": "Absolutely. Recaho features a hybrid offline billing engine. Your staff can punch orders, print KOTs, and settle customer bills without internet. Once connectivity resumes, all transactions sync automatically to the cloud."
      },
      {
        "question": "Which food delivery aggregators integrate with Recaho in Ghaziabad?",
        "answer": "In Ghaziabad, Recaho integrates with leading delivery platforms including Zomato, Swiggy, Dotpe. Aggregator orders land straight into your kitchen display (KDS) and billing queue without needing separate tablets."
      },
      {
        "question": "Can I manage multiple outlets across Ghaziabad from one central dashboard?",
        "answer": "Yes. Recaho's multi-outlet architecture enables restaurant groups and franchises to manage central menus, master recipes, warehouse-to-store transfers, and compare outlet sales performance in real time."
      },
      {
        "question": "How quickly can our restaurant in Ghaziabad go live with Recaho?",
        "answer": "Most restaurants in Ghaziabad go live within 24 to 48 hours. Our onboarding team assists with menu setup, inventory cataloguing, staff training, and printer configuration."
      }
    ]
  },
  {
    "slug": "guwahati",
    "legacySlug": "restaurant-management-software-in-guwahati",
    "name": "Guwahati",
    "type": "city",
    "country": "India",
    "countryCode": "IN",
    "region": "Assam",
    "currency": "INR",
    "taxRule": "GST 5% / 18% with E-Invoicing & E-Way Bill",
    "aggregators": [
      "Zomato",
      "Swiggy",
      "Dotpe",
      "Magicpin",
      "Direct QR Online Ordering"
    ],
    "paymentGateways": [
      "ICICI EDC",
      "Pine Labs",
      "Paytm",
      "PhonePe",
      "Razorpay",
      "UPI QR"
    ],
    "title": "Restaurant Management System in Guwahati \u2014 Recaho POS Billing Software",
    "description": "All-in-one restaurant POS and management system in Guwahati. Cloud & offline billing, inventory control, kitchen display system (KDS), online aggregator sync and GST 5% / 18% with E-Invoicing & E-Way Bill.",
    "heroHeading": "Restaurant POS & Management System in Guwahati",
    "heroSubheading": "Run your dining rooms, delivery channels, kitchens and multi-outlet operations in Guwahati with Recaho's unified restaurant operating platform. Fully compliant with GST 5% / 18% with E-Invoicing & E-Way Bill.",
    "faqs": [
      {
        "question": "Is Recaho fully compliant with restaurant tax regulations in Guwahati?",
        "answer": "Yes. Recaho is pre-configured for Guwahati with GST 5% / 18% with E-Invoicing & E-Way Bill. It automatically computes item-wise taxes, service charges, generates compliant QR receipts, and exports audit-ready tax reports."
      },
      {
        "question": "Can Recaho operate offline if internet goes down in Guwahati?",
        "answer": "Absolutely. Recaho features a hybrid offline billing engine. Your staff can punch orders, print KOTs, and settle customer bills without internet. Once connectivity resumes, all transactions sync automatically to the cloud."
      },
      {
        "question": "Which food delivery aggregators integrate with Recaho in Guwahati?",
        "answer": "In Guwahati, Recaho integrates with leading delivery platforms including Zomato, Swiggy, Dotpe. Aggregator orders land straight into your kitchen display (KDS) and billing queue without needing separate tablets."
      },
      {
        "question": "Can I manage multiple outlets across Guwahati from one central dashboard?",
        "answer": "Yes. Recaho's multi-outlet architecture enables restaurant groups and franchises to manage central menus, master recipes, warehouse-to-store transfers, and compare outlet sales performance in real time."
      },
      {
        "question": "How quickly can our restaurant in Guwahati go live with Recaho?",
        "answer": "Most restaurants in Guwahati go live within 24 to 48 hours. Our onboarding team assists with menu setup, inventory cataloguing, staff training, and printer configuration."
      }
    ]
  },
  {
    "slug": "gwalior",
    "legacySlug": "restaurant-management-software-in-gwalior-or-pos-software",
    "name": "Gwalior",
    "type": "city",
    "country": "India",
    "countryCode": "IN",
    "region": "Madhya Pradesh",
    "currency": "INR",
    "taxRule": "GST 5% / 18% with E-Invoicing & E-Way Bill",
    "aggregators": [
      "Zomato",
      "Swiggy",
      "Dotpe",
      "Magicpin",
      "Direct QR Online Ordering"
    ],
    "paymentGateways": [
      "ICICI EDC",
      "Pine Labs",
      "Paytm",
      "PhonePe",
      "Razorpay",
      "UPI QR"
    ],
    "title": "Restaurant Billing Software & POS in Gwalior | Recaho",
    "description": "All-in-one restaurant POS and management system in Gwalior. Cloud & offline billing, inventory control, kitchen display system (KDS), online aggregator sync and GST 5% / 18% with E-Invoicing & E-Way Bill.",
    "heroHeading": "Restaurant POS & Management System in Gwalior",
    "heroSubheading": "Run your dining rooms, delivery channels, kitchens and multi-outlet operations in Gwalior with Recaho's unified restaurant operating platform. Fully compliant with GST 5% / 18% with E-Invoicing & E-Way Bill.",
    "faqs": [
      {
        "question": "Is Recaho fully compliant with restaurant tax regulations in Gwalior?",
        "answer": "Yes. Recaho is pre-configured for Gwalior with GST 5% / 18% with E-Invoicing & E-Way Bill. It automatically computes item-wise taxes, service charges, generates compliant QR receipts, and exports audit-ready tax reports."
      },
      {
        "question": "Can Recaho operate offline if internet goes down in Gwalior?",
        "answer": "Absolutely. Recaho features a hybrid offline billing engine. Your staff can punch orders, print KOTs, and settle customer bills without internet. Once connectivity resumes, all transactions sync automatically to the cloud."
      },
      {
        "question": "Which food delivery aggregators integrate with Recaho in Gwalior?",
        "answer": "In Gwalior, Recaho integrates with leading delivery platforms including Zomato, Swiggy, Dotpe. Aggregator orders land straight into your kitchen display (KDS) and billing queue without needing separate tablets."
      },
      {
        "question": "Can I manage multiple outlets across Gwalior from one central dashboard?",
        "answer": "Yes. Recaho's multi-outlet architecture enables restaurant groups and franchises to manage central menus, master recipes, warehouse-to-store transfers, and compare outlet sales performance in real time."
      },
      {
        "question": "How quickly can our restaurant in Gwalior go live with Recaho?",
        "answer": "Most restaurants in Gwalior go live within 24 to 48 hours. Our onboarding team assists with menu setup, inventory cataloguing, staff training, and printer configuration."
      }
    ]
  },
  {
    "slug": "howrah",
    "legacySlug": "restaurant-management-software-in-howrah",
    "name": "Howrah",
    "type": "city",
    "country": "India",
    "countryCode": "IN",
    "region": "West Bengal",
    "currency": "INR",
    "taxRule": "GST 5% / 18% with E-Invoicing & E-Way Bill",
    "aggregators": [
      "Zomato",
      "Swiggy",
      "Dotpe",
      "Magicpin",
      "Direct QR Online Ordering"
    ],
    "paymentGateways": [
      "ICICI EDC",
      "Pine Labs",
      "Paytm",
      "PhonePe",
      "Razorpay",
      "UPI QR"
    ],
    "title": "Restaurant Management System in Howrah \u2014 Recaho POS Billing Software",
    "description": "All-in-one restaurant POS and management system in Howrah. Cloud & offline billing, inventory control, kitchen display system (KDS), online aggregator sync and GST 5% / 18% with E-Invoicing & E-Way Bill.",
    "heroHeading": "Restaurant POS & Management System in Howrah",
    "heroSubheading": "Run your dining rooms, delivery channels, kitchens and multi-outlet operations in Howrah with Recaho's unified restaurant operating platform. Fully compliant with GST 5% / 18% with E-Invoicing & E-Way Bill.",
    "faqs": [
      {
        "question": "Is Recaho fully compliant with restaurant tax regulations in Howrah?",
        "answer": "Yes. Recaho is pre-configured for Howrah with GST 5% / 18% with E-Invoicing & E-Way Bill. It automatically computes item-wise taxes, service charges, generates compliant QR receipts, and exports audit-ready tax reports."
      },
      {
        "question": "Can Recaho operate offline if internet goes down in Howrah?",
        "answer": "Absolutely. Recaho features a hybrid offline billing engine. Your staff can punch orders, print KOTs, and settle customer bills without internet. Once connectivity resumes, all transactions sync automatically to the cloud."
      },
      {
        "question": "Which food delivery aggregators integrate with Recaho in Howrah?",
        "answer": "In Howrah, Recaho integrates with leading delivery platforms including Zomato, Swiggy, Dotpe. Aggregator orders land straight into your kitchen display (KDS) and billing queue without needing separate tablets."
      },
      {
        "question": "Can I manage multiple outlets across Howrah from one central dashboard?",
        "answer": "Yes. Recaho's multi-outlet architecture enables restaurant groups and franchises to manage central menus, master recipes, warehouse-to-store transfers, and compare outlet sales performance in real time."
      },
      {
        "question": "How quickly can our restaurant in Howrah go live with Recaho?",
        "answer": "Most restaurants in Howrah go live within 24 to 48 hours. Our onboarding team assists with menu setup, inventory cataloguing, staff training, and printer configuration."
      }
    ]
  },
  {
    "slug": "hubli-dharwad",
    "legacySlug": "restaurant-management-software-in-hubli-dharwad",
    "name": "Hubli-Dharwad",
    "type": "city",
    "country": "India",
    "countryCode": "IN",
    "region": "Karnataka",
    "currency": "INR",
    "taxRule": "GST 5% / 18% with E-Invoicing & E-Way Bill",
    "aggregators": [
      "Zomato",
      "Swiggy",
      "Dotpe",
      "Magicpin",
      "Direct QR Online Ordering"
    ],
    "paymentGateways": [
      "ICICI EDC",
      "Pine Labs",
      "Paytm",
      "PhonePe",
      "Razorpay",
      "UPI QR"
    ],
    "title": "Restaurant Management System in Hubli-Dharwad \u2014 Recaho POS Billing Software",
    "description": "All-in-one restaurant POS and management system in Hubli-Dharwad. Cloud & offline billing, inventory control, kitchen display system (KDS), online aggregator sync and GST 5% / 18% with E-Invoicing & E-Way Bill.",
    "heroHeading": "Restaurant POS & Management System in Hubli-Dharwad",
    "heroSubheading": "Run your dining rooms, delivery channels, kitchens and multi-outlet operations in Hubli-Dharwad with Recaho's unified restaurant operating platform. Fully compliant with GST 5% / 18% with E-Invoicing & E-Way Bill.",
    "faqs": [
      {
        "question": "Is Recaho fully compliant with restaurant tax regulations in Hubli-Dharwad?",
        "answer": "Yes. Recaho is pre-configured for Hubli-Dharwad with GST 5% / 18% with E-Invoicing & E-Way Bill. It automatically computes item-wise taxes, service charges, generates compliant QR receipts, and exports audit-ready tax reports."
      },
      {
        "question": "Can Recaho operate offline if internet goes down in Hubli-Dharwad?",
        "answer": "Absolutely. Recaho features a hybrid offline billing engine. Your staff can punch orders, print KOTs, and settle customer bills without internet. Once connectivity resumes, all transactions sync automatically to the cloud."
      },
      {
        "question": "Which food delivery aggregators integrate with Recaho in Hubli-Dharwad?",
        "answer": "In Hubli-Dharwad, Recaho integrates with leading delivery platforms including Zomato, Swiggy, Dotpe. Aggregator orders land straight into your kitchen display (KDS) and billing queue without needing separate tablets."
      },
      {
        "question": "Can I manage multiple outlets across Hubli-Dharwad from one central dashboard?",
        "answer": "Yes. Recaho's multi-outlet architecture enables restaurant groups and franchises to manage central menus, master recipes, warehouse-to-store transfers, and compare outlet sales performance in real time."
      },
      {
        "question": "How quickly can our restaurant in Hubli-Dharwad go live with Recaho?",
        "answer": "Most restaurants in Hubli-Dharwad go live within 24 to 48 hours. Our onboarding team assists with menu setup, inventory cataloguing, staff training, and printer configuration."
      }
    ]
  },
  {
    "slug": "hyderabad",
    "legacySlug": "restaurant-management-software-in-hyderabad",
    "name": "Hyderabad",
    "type": "city",
    "country": "India",
    "countryCode": "IN",
    "region": "Telangana",
    "currency": "INR",
    "taxRule": "GST 5% / 18% with E-Invoicing & E-Way Bill",
    "aggregators": [
      "Zomato",
      "Swiggy",
      "Dotpe",
      "Magicpin",
      "Direct QR Online Ordering"
    ],
    "paymentGateways": [
      "ICICI EDC",
      "Pine Labs",
      "Paytm",
      "PhonePe",
      "Razorpay",
      "UPI QR"
    ],
    "title": "Restaurant Management System in Hyderabad \u2014 Recaho POS Billing Software",
    "description": "All-in-one restaurant POS and management system in Hyderabad. Cloud & offline billing, inventory control, kitchen display system (KDS), online aggregator sync and GST 5% / 18% with E-Invoicing & E-Way Bill.",
    "heroHeading": "Restaurant POS & Management System in Hyderabad",
    "heroSubheading": "Run your dining rooms, delivery channels, kitchens and multi-outlet operations in Hyderabad with Recaho's unified restaurant operating platform. Fully compliant with GST 5% / 18% with E-Invoicing & E-Way Bill.",
    "faqs": [
      {
        "question": "Is Recaho fully compliant with restaurant tax regulations in Hyderabad?",
        "answer": "Yes. Recaho is pre-configured for Hyderabad with GST 5% / 18% with E-Invoicing & E-Way Bill. It automatically computes item-wise taxes, service charges, generates compliant QR receipts, and exports audit-ready tax reports."
      },
      {
        "question": "Can Recaho operate offline if internet goes down in Hyderabad?",
        "answer": "Absolutely. Recaho features a hybrid offline billing engine. Your staff can punch orders, print KOTs, and settle customer bills without internet. Once connectivity resumes, all transactions sync automatically to the cloud."
      },
      {
        "question": "Which food delivery aggregators integrate with Recaho in Hyderabad?",
        "answer": "In Hyderabad, Recaho integrates with leading delivery platforms including Zomato, Swiggy, Dotpe. Aggregator orders land straight into your kitchen display (KDS) and billing queue without needing separate tablets."
      },
      {
        "question": "Can I manage multiple outlets across Hyderabad from one central dashboard?",
        "answer": "Yes. Recaho's multi-outlet architecture enables restaurant groups and franchises to manage central menus, master recipes, warehouse-to-store transfers, and compare outlet sales performance in real time."
      },
      {
        "question": "How quickly can our restaurant in Hyderabad go live with Recaho?",
        "answer": "Most restaurants in Hyderabad go live within 24 to 48 hours. Our onboarding team assists with menu setup, inventory cataloguing, staff training, and printer configuration."
      }
    ]
  },
  {
    "slug": "india",
    "legacySlug": "restaurant-management-software-in-india",
    "name": "India",
    "type": "country",
    "country": "India",
    "countryCode": "IN",
    "region": "India",
    "currency": "INR",
    "taxRule": "GST 5% / 18% with E-Invoicing & E-Way Bill",
    "aggregators": [
      "Zomato",
      "Swiggy",
      "Dotpe",
      "Magicpin",
      "ONDC",
      "Direct QR Online Ordering"
    ],
    "paymentGateways": [
      "ICICI EDC",
      "Pine Labs",
      "Paytm",
      "PhonePe",
      "Razorpay",
      "UPI QR"
    ],
    "title": "Restaurant Billing Software & POS in India \u2014 Recaho",
    "description": "All-in-one restaurant POS and management system in India. Cloud & offline billing, inventory control, kitchen display system (KDS), online aggregator sync and GST 5% / 18% with E-Invoicing & E-Way Bill.",
    "heroHeading": "Restaurant Billing Software & POS in India",
    "heroSubheading": "Run your dining rooms, delivery channels, kitchens and multi-outlet operations across India with Recaho's unified restaurant operating platform. Fully compliant with GST 5% / 18% with E-Invoicing & E-Way Bill, with offline billing for every outlet.",
    "faqs": [
      {
        "question": "Is Recaho fully compliant with GST and e-invoicing rules in India?",
        "answer": "Yes. Recaho is pre-configured for GST 5% / 18% with E-Invoicing & E-Way Bill. It automatically computes item-wise taxes and service charges, generates compliant QR receipts, and exports audit-ready tax reports."
      },
      {
        "question": "Can Recaho bill without internet in India?",
        "answer": "Absolutely. Recaho features a hybrid offline billing engine. Your staff can punch orders, print KOTs and settle customer bills without internet. Once connectivity resumes, all transactions sync automatically to the cloud."
      },
      {
        "question": "Which food delivery aggregators integrate with Recaho in India?",
        "answer": "In India, Recaho integrates with leading delivery platforms including Zomato, Swiggy, Dotpe, Magicpin and ONDC. Aggregator orders land straight into your kitchen display (KDS) and billing queue without needing separate tablets."
      },
      {
        "question": "Can I manage outlets in multiple Indian cities from one dashboard?",
        "answer": "Yes. Recaho's multi-outlet architecture lets restaurant groups and franchises manage central menus, master recipes, warehouse-to-store transfers and compare outlet sales performance across every Indian city in real time."
      },
      {
        "question": "How quickly can a restaurant in India go live with Recaho?",
        "answer": "Most restaurants in India go live within 24 to 48 hours. Our onboarding team assists with menu setup, inventory cataloguing, staff training and printer configuration."
      }
    ]
  },
  {
    "slug": "indore",
    "legacySlug": "restaurant-management-software-in-indore",
    "name": "Indore",
    "type": "city",
    "country": "India",
    "countryCode": "IN",
    "region": "Madhya Pradesh",
    "currency": "INR",
    "taxRule": "GST 5% / 18% with E-Invoicing & E-Way Bill",
    "aggregators": [
      "Zomato",
      "Swiggy",
      "Dotpe",
      "Magicpin",
      "Direct QR Online Ordering"
    ],
    "paymentGateways": [
      "ICICI EDC",
      "Pine Labs",
      "Paytm",
      "PhonePe",
      "Razorpay",
      "UPI QR"
    ],
    "title": "Restaurant Management System in Indore \u2014 Recaho POS Billing Software",
    "description": "All-in-one restaurant POS and management system in Indore. Cloud & offline billing, inventory control, kitchen display system (KDS), online aggregator sync and GST 5% / 18% with E-Invoicing & E-Way Bill.",
    "heroHeading": "Restaurant POS & Management System in Indore",
    "heroSubheading": "Run your dining rooms, delivery channels, kitchens and multi-outlet operations in Indore with Recaho's unified restaurant operating platform. Fully compliant with GST 5% / 18% with E-Invoicing & E-Way Bill.",
    "faqs": [
      {
        "question": "Is Recaho fully compliant with restaurant tax regulations in Indore?",
        "answer": "Yes. Recaho is pre-configured for Indore with GST 5% / 18% with E-Invoicing & E-Way Bill. It automatically computes item-wise taxes, service charges, generates compliant QR receipts, and exports audit-ready tax reports."
      },
      {
        "question": "Can Recaho operate offline if internet goes down in Indore?",
        "answer": "Absolutely. Recaho features a hybrid offline billing engine. Your staff can punch orders, print KOTs, and settle customer bills without internet. Once connectivity resumes, all transactions sync automatically to the cloud."
      },
      {
        "question": "Which food delivery aggregators integrate with Recaho in Indore?",
        "answer": "In Indore, Recaho integrates with leading delivery platforms including Zomato, Swiggy, Dotpe. Aggregator orders land straight into your kitchen display (KDS) and billing queue without needing separate tablets."
      },
      {
        "question": "Can I manage multiple outlets across Indore from one central dashboard?",
        "answer": "Yes. Recaho's multi-outlet architecture enables restaurant groups and franchises to manage central menus, master recipes, warehouse-to-store transfers, and compare outlet sales performance in real time."
      },
      {
        "question": "How quickly can our restaurant in Indore go live with Recaho?",
        "answer": "Most restaurants in Indore go live within 24 to 48 hours. Our onboarding team assists with menu setup, inventory cataloguing, staff training, and printer configuration."
      }
    ]
  },
  {
    "slug": "jabalpur",
    "legacySlug": "restaurant-management-software-in-jabalpur",
    "name": "Jabalpur",
    "type": "city",
    "country": "India",
    "countryCode": "IN",
    "region": "Madhya Pradesh",
    "currency": "INR",
    "taxRule": "GST 5% / 18% with E-Invoicing & E-Way Bill",
    "aggregators": [
      "Zomato",
      "Swiggy",
      "Dotpe",
      "Magicpin",
      "Direct QR Online Ordering"
    ],
    "paymentGateways": [
      "ICICI EDC",
      "Pine Labs",
      "Paytm",
      "PhonePe",
      "Razorpay",
      "UPI QR"
    ],
    "title": "Restaurant Management System in Jabalpur \u2014 Recaho POS Billing Software",
    "description": "All-in-one restaurant POS and management system in Jabalpur. Cloud & offline billing, inventory control, kitchen display system (KDS), online aggregator sync and GST 5% / 18% with E-Invoicing & E-Way Bill.",
    "heroHeading": "Restaurant POS & Management System in Jabalpur",
    "heroSubheading": "Run your dining rooms, delivery channels, kitchens and multi-outlet operations in Jabalpur with Recaho's unified restaurant operating platform. Fully compliant with GST 5% / 18% with E-Invoicing & E-Way Bill.",
    "faqs": [
      {
        "question": "Is Recaho fully compliant with restaurant tax regulations in Jabalpur?",
        "answer": "Yes. Recaho is pre-configured for Jabalpur with GST 5% / 18% with E-Invoicing & E-Way Bill. It automatically computes item-wise taxes, service charges, generates compliant QR receipts, and exports audit-ready tax reports."
      },
      {
        "question": "Can Recaho operate offline if internet goes down in Jabalpur?",
        "answer": "Absolutely. Recaho features a hybrid offline billing engine. Your staff can punch orders, print KOTs, and settle customer bills without internet. Once connectivity resumes, all transactions sync automatically to the cloud."
      },
      {
        "question": "Which food delivery aggregators integrate with Recaho in Jabalpur?",
        "answer": "In Jabalpur, Recaho integrates with leading delivery platforms including Zomato, Swiggy, Dotpe. Aggregator orders land straight into your kitchen display (KDS) and billing queue without needing separate tablets."
      },
      {
        "question": "Can I manage multiple outlets across Jabalpur from one central dashboard?",
        "answer": "Yes. Recaho's multi-outlet architecture enables restaurant groups and franchises to manage central menus, master recipes, warehouse-to-store transfers, and compare outlet sales performance in real time."
      },
      {
        "question": "How quickly can our restaurant in Jabalpur go live with Recaho?",
        "answer": "Most restaurants in Jabalpur go live within 24 to 48 hours. Our onboarding team assists with menu setup, inventory cataloguing, staff training, and printer configuration."
      }
    ]
  },
  {
    "slug": "jaipur",
    "legacySlug": "restaurant-management-software-in-jaipur",
    "name": "Jaipur",
    "type": "city",
    "country": "India",
    "countryCode": "IN",
    "region": "Rajasthan",
    "currency": "INR",
    "taxRule": "GST 5% / 18% with E-Invoicing & E-Way Bill",
    "aggregators": [
      "Zomato",
      "Swiggy",
      "Dotpe",
      "Magicpin",
      "Direct QR Online Ordering"
    ],
    "paymentGateways": [
      "ICICI EDC",
      "Pine Labs",
      "Paytm",
      "PhonePe",
      "Razorpay",
      "UPI QR"
    ],
    "title": "Restaurant Management System in Jaipur \u2014 Recaho POS Billing Software",
    "description": "All-in-one restaurant POS and management system in Jaipur. Cloud & offline billing, inventory control, kitchen display system (KDS), online aggregator sync and GST 5% / 18% with E-Invoicing & E-Way Bill.",
    "heroHeading": "Restaurant POS & Management System in Jaipur",
    "heroSubheading": "Run your dining rooms, delivery channels, kitchens and multi-outlet operations in Jaipur with Recaho's unified restaurant operating platform. Fully compliant with GST 5% / 18% with E-Invoicing & E-Way Bill.",
    "faqs": [
      {
        "question": "Is Recaho fully compliant with restaurant tax regulations in Jaipur?",
        "answer": "Yes. Recaho is pre-configured for Jaipur with GST 5% / 18% with E-Invoicing & E-Way Bill. It automatically computes item-wise taxes, service charges, generates compliant QR receipts, and exports audit-ready tax reports."
      },
      {
        "question": "Can Recaho operate offline if internet goes down in Jaipur?",
        "answer": "Absolutely. Recaho features a hybrid offline billing engine. Your staff can punch orders, print KOTs, and settle customer bills without internet. Once connectivity resumes, all transactions sync automatically to the cloud."
      },
      {
        "question": "Which food delivery aggregators integrate with Recaho in Jaipur?",
        "answer": "In Jaipur, Recaho integrates with leading delivery platforms including Zomato, Swiggy, Dotpe. Aggregator orders land straight into your kitchen display (KDS) and billing queue without needing separate tablets."
      },
      {
        "question": "Can I manage multiple outlets across Jaipur from one central dashboard?",
        "answer": "Yes. Recaho's multi-outlet architecture enables restaurant groups and franchises to manage central menus, master recipes, warehouse-to-store transfers, and compare outlet sales performance in real time."
      },
      {
        "question": "How quickly can our restaurant in Jaipur go live with Recaho?",
        "answer": "Most restaurants in Jaipur go live within 24 to 48 hours. Our onboarding team assists with menu setup, inventory cataloguing, staff training, and printer configuration."
      }
    ]
  },
  {
    "slug": "jodhpur",
    "legacySlug": "restaurant-management-software-in-jodhpur",
    "name": "Jodhpur",
    "type": "city",
    "country": "India",
    "countryCode": "IN",
    "region": "Rajasthan",
    "currency": "INR",
    "taxRule": "GST 5% / 18% with E-Invoicing & E-Way Bill",
    "aggregators": [
      "Zomato",
      "Swiggy",
      "Dotpe",
      "Magicpin",
      "Direct QR Online Ordering"
    ],
    "paymentGateways": [
      "ICICI EDC",
      "Pine Labs",
      "Paytm",
      "PhonePe",
      "Razorpay",
      "UPI QR"
    ],
    "title": "Restaurant Management System in Jodhpur \u2014 Recaho POS Billing Software",
    "description": "All-in-one restaurant POS and management system in Jodhpur. Cloud & offline billing, inventory control, kitchen display system (KDS), online aggregator sync and GST 5% / 18% with E-Invoicing & E-Way Bill.",
    "heroHeading": "Restaurant POS & Management System in Jodhpur",
    "heroSubheading": "Run your dining rooms, delivery channels, kitchens and multi-outlet operations in Jodhpur with Recaho's unified restaurant operating platform. Fully compliant with GST 5% / 18% with E-Invoicing & E-Way Bill.",
    "faqs": [
      {
        "question": "Is Recaho fully compliant with restaurant tax regulations in Jodhpur?",
        "answer": "Yes. Recaho is pre-configured for Jodhpur with GST 5% / 18% with E-Invoicing & E-Way Bill. It automatically computes item-wise taxes, service charges, generates compliant QR receipts, and exports audit-ready tax reports."
      },
      {
        "question": "Can Recaho operate offline if internet goes down in Jodhpur?",
        "answer": "Absolutely. Recaho features a hybrid offline billing engine. Your staff can punch orders, print KOTs, and settle customer bills without internet. Once connectivity resumes, all transactions sync automatically to the cloud."
      },
      {
        "question": "Which food delivery aggregators integrate with Recaho in Jodhpur?",
        "answer": "In Jodhpur, Recaho integrates with leading delivery platforms including Zomato, Swiggy, Dotpe. Aggregator orders land straight into your kitchen display (KDS) and billing queue without needing separate tablets."
      },
      {
        "question": "Can I manage multiple outlets across Jodhpur from one central dashboard?",
        "answer": "Yes. Recaho's multi-outlet architecture enables restaurant groups and franchises to manage central menus, master recipes, warehouse-to-store transfers, and compare outlet sales performance in real time."
      },
      {
        "question": "How quickly can our restaurant in Jodhpur go live with Recaho?",
        "answer": "Most restaurants in Jodhpur go live within 24 to 48 hours. Our onboarding team assists with menu setup, inventory cataloguing, staff training, and printer configuration."
      }
    ]
  },
  {
    "slug": "kalyan-dombivli",
    "legacySlug": "restaurant-management-software-in-kalyan-dombivli",
    "name": "Kalyan-Dombivli",
    "type": "city",
    "country": "India",
    "countryCode": "IN",
    "region": "Maharashtra",
    "currency": "INR",
    "taxRule": "GST 5% / 18% with E-Invoicing & E-Way Bill",
    "aggregators": [
      "Zomato",
      "Swiggy",
      "Dotpe",
      "Magicpin",
      "Direct QR Online Ordering"
    ],
    "paymentGateways": [
      "ICICI EDC",
      "Pine Labs",
      "Paytm",
      "PhonePe",
      "Razorpay",
      "UPI QR"
    ],
    "title": "Restaurant Management System in Kalyan-Dombivli \u2014 Recaho POS Billing Software",
    "description": "All-in-one restaurant POS and management system in Kalyan-Dombivli. Cloud & offline billing, inventory control, kitchen display system (KDS), online aggregator sync and GST 5% / 18% with E-Invoicing & E-Way Bill.",
    "heroHeading": "Restaurant POS & Management System in Kalyan-Dombivli",
    "heroSubheading": "Run your dining rooms, delivery channels, kitchens and multi-outlet operations in Kalyan-Dombivli with Recaho's unified restaurant operating platform. Fully compliant with GST 5% / 18% with E-Invoicing & E-Way Bill.",
    "faqs": [
      {
        "question": "Is Recaho fully compliant with restaurant tax regulations in Kalyan-Dombivli?",
        "answer": "Yes. Recaho is pre-configured for Kalyan-Dombivli with GST 5% / 18% with E-Invoicing & E-Way Bill. It automatically computes item-wise taxes, service charges, generates compliant QR receipts, and exports audit-ready tax reports."
      },
      {
        "question": "Can Recaho operate offline if internet goes down in Kalyan-Dombivli?",
        "answer": "Absolutely. Recaho features a hybrid offline billing engine. Your staff can punch orders, print KOTs, and settle customer bills without internet. Once connectivity resumes, all transactions sync automatically to the cloud."
      },
      {
        "question": "Which food delivery aggregators integrate with Recaho in Kalyan-Dombivli?",
        "answer": "In Kalyan-Dombivli, Recaho integrates with leading delivery platforms including Zomato, Swiggy, Dotpe. Aggregator orders land straight into your kitchen display (KDS) and billing queue without needing separate tablets."
      },
      {
        "question": "Can I manage multiple outlets across Kalyan-Dombivli from one central dashboard?",
        "answer": "Yes. Recaho's multi-outlet architecture enables restaurant groups and franchises to manage central menus, master recipes, warehouse-to-store transfers, and compare outlet sales performance in real time."
      },
      {
        "question": "How quickly can our restaurant in Kalyan-Dombivli go live with Recaho?",
        "answer": "Most restaurants in Kalyan-Dombivli go live within 24 to 48 hours. Our onboarding team assists with menu setup, inventory cataloguing, staff training, and printer configuration."
      }
    ]
  },
  {
    "slug": "kanpur",
    "legacySlug": "restaurant-management-software-in-kanpur",
    "name": "Kanpur",
    "type": "city",
    "country": "India",
    "countryCode": "IN",
    "region": "Uttar Pradesh",
    "currency": "INR",
    "taxRule": "GST 5% / 18% with E-Invoicing & E-Way Bill",
    "aggregators": [
      "Zomato",
      "Swiggy",
      "Dotpe",
      "Magicpin",
      "Direct QR Online Ordering"
    ],
    "paymentGateways": [
      "ICICI EDC",
      "Pine Labs",
      "Paytm",
      "PhonePe",
      "Razorpay",
      "UPI QR"
    ],
    "title": "Restaurant Management System in Kanpur \u2014 Recaho POS Billing Software",
    "description": "All-in-one restaurant POS and management system in Kanpur. Cloud & offline billing, inventory control, kitchen display system (KDS), online aggregator sync and GST 5% / 18% with E-Invoicing & E-Way Bill.",
    "heroHeading": "Restaurant POS & Management System in Kanpur",
    "heroSubheading": "Run your dining rooms, delivery channels, kitchens and multi-outlet operations in Kanpur with Recaho's unified restaurant operating platform. Fully compliant with GST 5% / 18% with E-Invoicing & E-Way Bill.",
    "faqs": [
      {
        "question": "Is Recaho fully compliant with restaurant tax regulations in Kanpur?",
        "answer": "Yes. Recaho is pre-configured for Kanpur with GST 5% / 18% with E-Invoicing & E-Way Bill. It automatically computes item-wise taxes, service charges, generates compliant QR receipts, and exports audit-ready tax reports."
      },
      {
        "question": "Can Recaho operate offline if internet goes down in Kanpur?",
        "answer": "Absolutely. Recaho features a hybrid offline billing engine. Your staff can punch orders, print KOTs, and settle customer bills without internet. Once connectivity resumes, all transactions sync automatically to the cloud."
      },
      {
        "question": "Which food delivery aggregators integrate with Recaho in Kanpur?",
        "answer": "In Kanpur, Recaho integrates with leading delivery platforms including Zomato, Swiggy, Dotpe. Aggregator orders land straight into your kitchen display (KDS) and billing queue without needing separate tablets."
      },
      {
        "question": "Can I manage multiple outlets across Kanpur from one central dashboard?",
        "answer": "Yes. Recaho's multi-outlet architecture enables restaurant groups and franchises to manage central menus, master recipes, warehouse-to-store transfers, and compare outlet sales performance in real time."
      },
      {
        "question": "How quickly can our restaurant in Kanpur go live with Recaho?",
        "answer": "Most restaurants in Kanpur go live within 24 to 48 hours. Our onboarding team assists with menu setup, inventory cataloguing, staff training, and printer configuration."
      }
    ]
  },
  {
    "slug": "kolkata",
    "legacySlug": "restaurant-management-software-in-kolkata",
    "name": "Kolkata",
    "type": "city",
    "country": "India",
    "countryCode": "IN",
    "region": "West Bengal",
    "currency": "INR",
    "taxRule": "GST 5% / 18% with E-Invoicing & E-Way Bill",
    "aggregators": [
      "Zomato",
      "Swiggy",
      "Dotpe",
      "Magicpin",
      "Direct QR Online Ordering"
    ],
    "paymentGateways": [
      "ICICI EDC",
      "Pine Labs",
      "Paytm",
      "PhonePe",
      "Razorpay",
      "UPI QR"
    ],
    "title": "Restaurant Management System in Kolkata \u2014 Recaho POS Billing Software",
    "description": "All-in-one restaurant POS and management system in Kolkata. Cloud & offline billing, inventory control, kitchen display system (KDS), online aggregator sync and GST 5% / 18% with E-Invoicing & E-Way Bill.",
    "heroHeading": "Restaurant POS & Management System in Kolkata",
    "heroSubheading": "Run your dining rooms, delivery channels, kitchens and multi-outlet operations in Kolkata with Recaho's unified restaurant operating platform. Fully compliant with GST 5% / 18% with E-Invoicing & E-Way Bill.",
    "faqs": [
      {
        "question": "Is Recaho fully compliant with restaurant tax regulations in Kolkata?",
        "answer": "Yes. Recaho is pre-configured for Kolkata with GST 5% / 18% with E-Invoicing & E-Way Bill. It automatically computes item-wise taxes, service charges, generates compliant QR receipts, and exports audit-ready tax reports."
      },
      {
        "question": "Can Recaho operate offline if internet goes down in Kolkata?",
        "answer": "Absolutely. Recaho features a hybrid offline billing engine. Your staff can punch orders, print KOTs, and settle customer bills without internet. Once connectivity resumes, all transactions sync automatically to the cloud."
      },
      {
        "question": "Which food delivery aggregators integrate with Recaho in Kolkata?",
        "answer": "In Kolkata, Recaho integrates with leading delivery platforms including Zomato, Swiggy, Dotpe. Aggregator orders land straight into your kitchen display (KDS) and billing queue without needing separate tablets."
      },
      {
        "question": "Can I manage multiple outlets across Kolkata from one central dashboard?",
        "answer": "Yes. Recaho's multi-outlet architecture enables restaurant groups and franchises to manage central menus, master recipes, warehouse-to-store transfers, and compare outlet sales performance in real time."
      },
      {
        "question": "How quickly can our restaurant in Kolkata go live with Recaho?",
        "answer": "Most restaurants in Kolkata go live within 24 to 48 hours. Our onboarding team assists with menu setup, inventory cataloguing, staff training, and printer configuration."
      }
    ]
  },
  {
    "slug": "kota",
    "legacySlug": "restaurant-management-software-in-kota",
    "name": "Kota",
    "type": "city",
    "country": "India",
    "countryCode": "IN",
    "region": "Rajasthan",
    "currency": "INR",
    "taxRule": "GST 5% / 18% with E-Invoicing & E-Way Bill",
    "aggregators": [
      "Zomato",
      "Swiggy",
      "Dotpe",
      "Magicpin",
      "Direct QR Online Ordering"
    ],
    "paymentGateways": [
      "ICICI EDC",
      "Pine Labs",
      "Paytm",
      "PhonePe",
      "Razorpay",
      "UPI QR"
    ],
    "title": "Restaurant Management System in Kota \u2014 Recaho POS Billing Software",
    "description": "All-in-one restaurant POS and management system in Kota. Cloud & offline billing, inventory control, kitchen display system (KDS), online aggregator sync and GST 5% / 18% with E-Invoicing & E-Way Bill.",
    "heroHeading": "Restaurant POS & Management System in Kota",
    "heroSubheading": "Run your dining rooms, delivery channels, kitchens and multi-outlet operations in Kota with Recaho's unified restaurant operating platform. Fully compliant with GST 5% / 18% with E-Invoicing & E-Way Bill.",
    "faqs": [
      {
        "question": "Is Recaho fully compliant with restaurant tax regulations in Kota?",
        "answer": "Yes. Recaho is pre-configured for Kota with GST 5% / 18% with E-Invoicing & E-Way Bill. It automatically computes item-wise taxes, service charges, generates compliant QR receipts, and exports audit-ready tax reports."
      },
      {
        "question": "Can Recaho operate offline if internet goes down in Kota?",
        "answer": "Absolutely. Recaho features a hybrid offline billing engine. Your staff can punch orders, print KOTs, and settle customer bills without internet. Once connectivity resumes, all transactions sync automatically to the cloud."
      },
      {
        "question": "Which food delivery aggregators integrate with Recaho in Kota?",
        "answer": "In Kota, Recaho integrates with leading delivery platforms including Zomato, Swiggy, Dotpe. Aggregator orders land straight into your kitchen display (KDS) and billing queue without needing separate tablets."
      },
      {
        "question": "Can I manage multiple outlets across Kota from one central dashboard?",
        "answer": "Yes. Recaho's multi-outlet architecture enables restaurant groups and franchises to manage central menus, master recipes, warehouse-to-store transfers, and compare outlet sales performance in real time."
      },
      {
        "question": "How quickly can our restaurant in Kota go live with Recaho?",
        "answer": "Most restaurants in Kota go live within 24 to 48 hours. Our onboarding team assists with menu setup, inventory cataloguing, staff training, and printer configuration."
      }
    ]
  },
  {
    "slug": "kuwait",
    "legacySlug": "restaurant-management-software-in-kuwait",
    "name": "Kuwait",
    "type": "country",
    "country": "Kuwait",
    "countryCode": "KW",
    "region": "Kuwait",
    "currency": "KWD",
    "taxRule": "KWT Tax & Commercial Regulations",
    "aggregators": [
      "Talabat",
      "Deliveroo",
      "Noon Food",
      "Uber Eats"
    ],
    "paymentGateways": [
      "Apple Pay",
      "Google Pay",
      "Visa / Mastercard",
      "Local QR Wallets"
    ],
    "title": "Restaurant Management System in Kuwait \u2014 Recaho POS Billing Software",
    "description": "All-in-one restaurant POS and management system in Kuwait. Cloud & offline billing, inventory control, kitchen display system (KDS), online aggregator sync and KWT Tax & Commercial Regulations.",
    "heroHeading": "Restaurant POS & Management System in Kuwait",
    "heroSubheading": "Run your dining rooms, delivery channels, kitchens and multi-outlet operations in Kuwait with Recaho's unified restaurant operating platform. Fully compliant with KWT Tax & Commercial Regulations.",
    "faqs": [
      {
        "question": "Is Recaho fully compliant with restaurant tax regulations in Kuwait?",
        "answer": "Yes. Recaho is pre-configured for Kuwait with KWT Tax & Commercial Regulations. It automatically computes item-wise taxes, service charges, generates compliant QR receipts, and exports audit-ready tax reports."
      },
      {
        "question": "Can Recaho operate offline if internet goes down in Kuwait?",
        "answer": "Absolutely. Recaho features a hybrid offline billing engine. Your staff can punch orders, print KOTs, and settle customer bills without internet. Once connectivity resumes, all transactions sync automatically to the cloud."
      },
      {
        "question": "Which food delivery aggregators integrate with Recaho in Kuwait?",
        "answer": "In Kuwait, Recaho integrates with leading delivery platforms including Talabat, Deliveroo, Noon Food. Aggregator orders land straight into your kitchen display (KDS) and billing queue without needing separate tablets."
      },
      {
        "question": "Can I manage multiple outlets across Kuwait from one central dashboard?",
        "answer": "Yes. Recaho's multi-outlet architecture enables restaurant groups and franchises to manage central menus, master recipes, warehouse-to-store transfers, and compare outlet sales performance in real time."
      },
      {
        "question": "How quickly can our restaurant in Kuwait go live with Recaho?",
        "answer": "Most restaurants in Kuwait go live within 24 to 48 hours. Our onboarding team assists with menu setup, inventory cataloguing, staff training, and printer configuration."
      }
    ]
  },
  {
    "slug": "lucknow",
    "legacySlug": "restaurant-management-software-in-lucknow",
    "name": "Lucknow",
    "type": "city",
    "country": "India",
    "countryCode": "IN",
    "region": "Uttar Pradesh",
    "currency": "INR",
    "taxRule": "GST 5% / 18% with E-Invoicing & E-Way Bill",
    "aggregators": [
      "Zomato",
      "Swiggy",
      "Dotpe",
      "Magicpin",
      "Direct QR Online Ordering"
    ],
    "paymentGateways": [
      "ICICI EDC",
      "Pine Labs",
      "Paytm",
      "PhonePe",
      "Razorpay",
      "UPI QR"
    ],
    "title": "Restaurant Management System in Lucknow \u2014 Recaho POS Billing Software",
    "description": "All-in-one restaurant POS and management system in Lucknow. Cloud & offline billing, inventory control, kitchen display system (KDS), online aggregator sync and GST 5% / 18% with E-Invoicing & E-Way Bill.",
    "heroHeading": "Restaurant POS & Management System in Lucknow",
    "heroSubheading": "Run your dining rooms, delivery channels, kitchens and multi-outlet operations in Lucknow with Recaho's unified restaurant operating platform. Fully compliant with GST 5% / 18% with E-Invoicing & E-Way Bill.",
    "faqs": [
      {
        "question": "Is Recaho fully compliant with restaurant tax regulations in Lucknow?",
        "answer": "Yes. Recaho is pre-configured for Lucknow with GST 5% / 18% with E-Invoicing & E-Way Bill. It automatically computes item-wise taxes, service charges, generates compliant QR receipts, and exports audit-ready tax reports."
      },
      {
        "question": "Can Recaho operate offline if internet goes down in Lucknow?",
        "answer": "Absolutely. Recaho features a hybrid offline billing engine. Your staff can punch orders, print KOTs, and settle customer bills without internet. Once connectivity resumes, all transactions sync automatically to the cloud."
      },
      {
        "question": "Which food delivery aggregators integrate with Recaho in Lucknow?",
        "answer": "In Lucknow, Recaho integrates with leading delivery platforms including Zomato, Swiggy, Dotpe. Aggregator orders land straight into your kitchen display (KDS) and billing queue without needing separate tablets."
      },
      {
        "question": "Can I manage multiple outlets across Lucknow from one central dashboard?",
        "answer": "Yes. Recaho's multi-outlet architecture enables restaurant groups and franchises to manage central menus, master recipes, warehouse-to-store transfers, and compare outlet sales performance in real time."
      },
      {
        "question": "How quickly can our restaurant in Lucknow go live with Recaho?",
        "answer": "Most restaurants in Lucknow go live within 24 to 48 hours. Our onboarding team assists with menu setup, inventory cataloguing, staff training, and printer configuration."
      }
    ]
  },
  {
    "slug": "ludhiana",
    "legacySlug": "restaurant-management-software-in-ludhiana",
    "name": "Ludhiana",
    "type": "city",
    "country": "India",
    "countryCode": "IN",
    "region": "Punjab",
    "currency": "INR",
    "taxRule": "GST 5% / 18% with E-Invoicing & E-Way Bill",
    "aggregators": [
      "Zomato",
      "Swiggy",
      "Dotpe",
      "Magicpin",
      "Direct QR Online Ordering"
    ],
    "paymentGateways": [
      "ICICI EDC",
      "Pine Labs",
      "Paytm",
      "PhonePe",
      "Razorpay",
      "UPI QR"
    ],
    "title": "Restaurant Management System in Ludhiana \u2014 Recaho POS Billing Software",
    "description": "All-in-one restaurant POS and management system in Ludhiana. Cloud & offline billing, inventory control, kitchen display system (KDS), online aggregator sync and GST 5% / 18% with E-Invoicing & E-Way Bill.",
    "heroHeading": "Restaurant POS & Management System in Ludhiana",
    "heroSubheading": "Run your dining rooms, delivery channels, kitchens and multi-outlet operations in Ludhiana with Recaho's unified restaurant operating platform. Fully compliant with GST 5% / 18% with E-Invoicing & E-Way Bill.",
    "faqs": [
      {
        "question": "Is Recaho fully compliant with restaurant tax regulations in Ludhiana?",
        "answer": "Yes. Recaho is pre-configured for Ludhiana with GST 5% / 18% with E-Invoicing & E-Way Bill. It automatically computes item-wise taxes, service charges, generates compliant QR receipts, and exports audit-ready tax reports."
      },
      {
        "question": "Can Recaho operate offline if internet goes down in Ludhiana?",
        "answer": "Absolutely. Recaho features a hybrid offline billing engine. Your staff can punch orders, print KOTs, and settle customer bills without internet. Once connectivity resumes, all transactions sync automatically to the cloud."
      },
      {
        "question": "Which food delivery aggregators integrate with Recaho in Ludhiana?",
        "answer": "In Ludhiana, Recaho integrates with leading delivery platforms including Zomato, Swiggy, Dotpe. Aggregator orders land straight into your kitchen display (KDS) and billing queue without needing separate tablets."
      },
      {
        "question": "Can I manage multiple outlets across Ludhiana from one central dashboard?",
        "answer": "Yes. Recaho's multi-outlet architecture enables restaurant groups and franchises to manage central menus, master recipes, warehouse-to-store transfers, and compare outlet sales performance in real time."
      },
      {
        "question": "How quickly can our restaurant in Ludhiana go live with Recaho?",
        "answer": "Most restaurants in Ludhiana go live within 24 to 48 hours. Our onboarding team assists with menu setup, inventory cataloguing, staff training, and printer configuration."
      }
    ]
  },
  {
    "slug": "madurai",
    "legacySlug": "restaurant-management-software-in-madurai",
    "name": "Madurai",
    "type": "city",
    "country": "India",
    "countryCode": "IN",
    "region": "Tamil Nadu",
    "currency": "INR",
    "taxRule": "GST 5% / 18% with E-Invoicing & E-Way Bill",
    "aggregators": [
      "Zomato",
      "Swiggy",
      "Dotpe",
      "Magicpin",
      "Direct QR Online Ordering"
    ],
    "paymentGateways": [
      "ICICI EDC",
      "Pine Labs",
      "Paytm",
      "PhonePe",
      "Razorpay",
      "UPI QR"
    ],
    "title": "Restaurant Management System in Madurai \u2014 Recaho POS Billing Software",
    "description": "All-in-one restaurant POS and management system in Madurai. Cloud & offline billing, inventory control, kitchen display system (KDS), online aggregator sync and GST 5% / 18% with E-Invoicing & E-Way Bill.",
    "heroHeading": "Restaurant POS & Management System in Madurai",
    "heroSubheading": "Run your dining rooms, delivery channels, kitchens and multi-outlet operations in Madurai with Recaho's unified restaurant operating platform. Fully compliant with GST 5% / 18% with E-Invoicing & E-Way Bill.",
    "faqs": [
      {
        "question": "Is Recaho fully compliant with restaurant tax regulations in Madurai?",
        "answer": "Yes. Recaho is pre-configured for Madurai with GST 5% / 18% with E-Invoicing & E-Way Bill. It automatically computes item-wise taxes, service charges, generates compliant QR receipts, and exports audit-ready tax reports."
      },
      {
        "question": "Can Recaho operate offline if internet goes down in Madurai?",
        "answer": "Absolutely. Recaho features a hybrid offline billing engine. Your staff can punch orders, print KOTs, and settle customer bills without internet. Once connectivity resumes, all transactions sync automatically to the cloud."
      },
      {
        "question": "Which food delivery aggregators integrate with Recaho in Madurai?",
        "answer": "In Madurai, Recaho integrates with leading delivery platforms including Zomato, Swiggy, Dotpe. Aggregator orders land straight into your kitchen display (KDS) and billing queue without needing separate tablets."
      },
      {
        "question": "Can I manage multiple outlets across Madurai from one central dashboard?",
        "answer": "Yes. Recaho's multi-outlet architecture enables restaurant groups and franchises to manage central menus, master recipes, warehouse-to-store transfers, and compare outlet sales performance in real time."
      },
      {
        "question": "How quickly can our restaurant in Madurai go live with Recaho?",
        "answer": "Most restaurants in Madurai go live within 24 to 48 hours. Our onboarding team assists with menu setup, inventory cataloguing, staff training, and printer configuration."
      }
    ]
  },
  {
    "slug": "maldives",
    "legacySlug": "restaurant-management-software-in-maldives",
    "name": "Maldives",
    "type": "country",
    "country": "Maldives",
    "countryCode": "MV",
    "region": "Maldives",
    "currency": "MVR",
    "taxRule": "MIRA TGST 16%",
    "aggregators": [
      "GrabFood",
      "Foodpanda"
    ],
    "paymentGateways": [
      "Apple Pay",
      "Google Pay",
      "Visa / Mastercard",
      "Local QR Wallets"
    ],
    "title": "Restaurant Management Software in Maldives | Recaho",
    "description": "Manage billing, POS, inventory, KOT, online orders and restaurant operations with Recaho restaurant management software built for Maldives restaurants.",
    "heroHeading": "Restaurant POS & Management System in Maldives",
    "heroSubheading": "Run your dining rooms, delivery channels, kitchens and multi-outlet operations in Maldives with Recaho's unified restaurant operating platform. Fully compliant with MIRA TGST 16%.",
    "faqs": [
      {
        "question": "Is Recaho fully compliant with restaurant tax regulations in Maldives?",
        "answer": "Yes. Recaho is pre-configured for Maldives with MIRA TGST 16%. It automatically computes item-wise taxes, service charges, generates compliant QR receipts, and exports audit-ready tax reports."
      },
      {
        "question": "Can Recaho operate offline if internet goes down in Maldives?",
        "answer": "Absolutely. Recaho features a hybrid offline billing engine. Your staff can punch orders, print KOTs, and settle customer bills without internet. Once connectivity resumes, all transactions sync automatically to the cloud."
      },
      {
        "question": "Which food delivery aggregators integrate with Recaho in Maldives?",
        "answer": "In Maldives, Recaho integrates with leading delivery platforms including GrabFood, Foodpanda. Aggregator orders land straight into your kitchen display (KDS) and billing queue without needing separate tablets."
      },
      {
        "question": "Can I manage multiple outlets across Maldives from one central dashboard?",
        "answer": "Yes. Recaho's multi-outlet architecture enables restaurant groups and franchises to manage central menus, master recipes, warehouse-to-store transfers, and compare outlet sales performance in real time."
      },
      {
        "question": "How quickly can our restaurant in Maldives go live with Recaho?",
        "answer": "Most restaurants in Maldives go live within 24 to 48 hours. Our onboarding team assists with menu setup, inventory cataloguing, staff training, and printer configuration."
      }
    ]
  },
  {
    "slug": "mauritius",
    "legacySlug": "restaurant-management-software-in-mauritius",
    "name": "Mauritius",
    "type": "country",
    "country": "Mauritius",
    "countryCode": "MU",
    "region": "Mauritius",
    "currency": "MUR",
    "taxRule": "MRA Electronic Billing System (EBS) VAT 15%",
    "aggregators": [
      "Local Delivery Aggregators"
    ],
    "paymentGateways": [
      "Apple Pay",
      "Google Pay",
      "Visa / Mastercard",
      "Local QR Wallets"
    ],
    "title": "Restaurant Management Software in Mauritius | Recaho",
    "description": "Manage billing, POS, inventory, KOT, online orders and restaurant operations with Recaho restaurant management software built for Mauritius restaurants.",
    "heroHeading": "Restaurant POS & Management System in Mauritius",
    "heroSubheading": "Run your dining rooms, delivery channels, kitchens and multi-outlet operations in Mauritius with Recaho's unified restaurant operating platform. Fully compliant with MRA Electronic Billing System (EBS) VAT 15%.",
    "faqs": [
      {
        "question": "Is Recaho fully compliant with restaurant tax regulations in Mauritius?",
        "answer": "Yes. Recaho is pre-configured for Mauritius with MRA Electronic Billing System (EBS) VAT 15%. It automatically computes item-wise taxes, service charges, generates compliant QR receipts, and exports audit-ready tax reports."
      },
      {
        "question": "Can Recaho operate offline if internet goes down in Mauritius?",
        "answer": "Absolutely. Recaho features a hybrid offline billing engine. Your staff can punch orders, print KOTs, and settle customer bills without internet. Once connectivity resumes, all transactions sync automatically to the cloud."
      },
      {
        "question": "Which food delivery aggregators integrate with Recaho in Mauritius?",
        "answer": "In Mauritius, Recaho integrates with leading delivery platforms including Local Delivery Aggregators. Aggregator orders land straight into your kitchen display (KDS) and billing queue without needing separate tablets."
      },
      {
        "question": "Can I manage multiple outlets across Mauritius from one central dashboard?",
        "answer": "Yes. Recaho's multi-outlet architecture enables restaurant groups and franchises to manage central menus, master recipes, warehouse-to-store transfers, and compare outlet sales performance in real time."
      },
      {
        "question": "How quickly can our restaurant in Mauritius go live with Recaho?",
        "answer": "Most restaurants in Mauritius go live within 24 to 48 hours. Our onboarding team assists with menu setup, inventory cataloguing, staff training, and printer configuration."
      }
    ]
  },
  {
    "slug": "meerut",
    "legacySlug": "restaurant-management-software-in-meerut",
    "name": "Meerut",
    "type": "city",
    "country": "India",
    "countryCode": "IN",
    "region": "Uttar Pradesh",
    "currency": "INR",
    "taxRule": "GST 5% / 18% with E-Invoicing & E-Way Bill",
    "aggregators": [
      "Zomato",
      "Swiggy",
      "Dotpe",
      "Magicpin",
      "Direct QR Online Ordering"
    ],
    "paymentGateways": [
      "ICICI EDC",
      "Pine Labs",
      "Paytm",
      "PhonePe",
      "Razorpay",
      "UPI QR"
    ],
    "title": "Restaurant Management System in Meerut \u2014 Recaho POS Billing Software",
    "description": "All-in-one restaurant POS and management system in Meerut. Cloud & offline billing, inventory control, kitchen display system (KDS), online aggregator sync and GST 5% / 18% with E-Invoicing & E-Way Bill.",
    "heroHeading": "Restaurant POS & Management System in Meerut",
    "heroSubheading": "Run your dining rooms, delivery channels, kitchens and multi-outlet operations in Meerut with Recaho's unified restaurant operating platform. Fully compliant with GST 5% / 18% with E-Invoicing & E-Way Bill.",
    "faqs": [
      {
        "question": "Is Recaho fully compliant with restaurant tax regulations in Meerut?",
        "answer": "Yes. Recaho is pre-configured for Meerut with GST 5% / 18% with E-Invoicing & E-Way Bill. It automatically computes item-wise taxes, service charges, generates compliant QR receipts, and exports audit-ready tax reports."
      },
      {
        "question": "Can Recaho operate offline if internet goes down in Meerut?",
        "answer": "Absolutely. Recaho features a hybrid offline billing engine. Your staff can punch orders, print KOTs, and settle customer bills without internet. Once connectivity resumes, all transactions sync automatically to the cloud."
      },
      {
        "question": "Which food delivery aggregators integrate with Recaho in Meerut?",
        "answer": "In Meerut, Recaho integrates with leading delivery platforms including Zomato, Swiggy, Dotpe. Aggregator orders land straight into your kitchen display (KDS) and billing queue without needing separate tablets."
      },
      {
        "question": "Can I manage multiple outlets across Meerut from one central dashboard?",
        "answer": "Yes. Recaho's multi-outlet architecture enables restaurant groups and franchises to manage central menus, master recipes, warehouse-to-store transfers, and compare outlet sales performance in real time."
      },
      {
        "question": "How quickly can our restaurant in Meerut go live with Recaho?",
        "answer": "Most restaurants in Meerut go live within 24 to 48 hours. Our onboarding team assists with menu setup, inventory cataloguing, staff training, and printer configuration."
      }
    ]
  },
  {
    "slug": "mumbai",
    "legacySlug": "restaurant-management-software-in-mumbai",
    "name": "Mumbai",
    "type": "city",
    "country": "India",
    "countryCode": "IN",
    "region": "Maharashtra",
    "currency": "INR",
    "taxRule": "GST 5% / 18% with E-Invoicing & E-Way Bill",
    "aggregators": [
      "Zomato",
      "Swiggy",
      "Dotpe",
      "Magicpin",
      "Direct QR Online Ordering"
    ],
    "paymentGateways": [
      "ICICI EDC",
      "Pine Labs",
      "Paytm",
      "PhonePe",
      "Razorpay",
      "UPI QR"
    ],
    "title": "Restaurant Management System in Mumbai \u2014 Recaho POS Billing Software",
    "description": "All-in-one restaurant POS and management system in Mumbai. Cloud & offline billing, inventory control, kitchen display system (KDS), online aggregator sync and GST 5% / 18% with E-Invoicing & E-Way Bill.",
    "heroHeading": "Restaurant POS & Management System in Mumbai",
    "heroSubheading": "Run your dining rooms, delivery channels, kitchens and multi-outlet operations in Mumbai with Recaho's unified restaurant operating platform. Fully compliant with GST 5% / 18% with E-Invoicing & E-Way Bill.",
    "faqs": [
      {
        "question": "Is Recaho fully compliant with restaurant tax regulations in Mumbai?",
        "answer": "Yes. Recaho is pre-configured for Mumbai with GST 5% / 18% with E-Invoicing & E-Way Bill. It automatically computes item-wise taxes, service charges, generates compliant QR receipts, and exports audit-ready tax reports."
      },
      {
        "question": "Can Recaho operate offline if internet goes down in Mumbai?",
        "answer": "Absolutely. Recaho features a hybrid offline billing engine. Your staff can punch orders, print KOTs, and settle customer bills without internet. Once connectivity resumes, all transactions sync automatically to the cloud."
      },
      {
        "question": "Which food delivery aggregators integrate with Recaho in Mumbai?",
        "answer": "In Mumbai, Recaho integrates with leading delivery platforms including Zomato, Swiggy, Dotpe. Aggregator orders land straight into your kitchen display (KDS) and billing queue without needing separate tablets."
      },
      {
        "question": "Can I manage multiple outlets across Mumbai from one central dashboard?",
        "answer": "Yes. Recaho's multi-outlet architecture enables restaurant groups and franchises to manage central menus, master recipes, warehouse-to-store transfers, and compare outlet sales performance in real time."
      },
      {
        "question": "How quickly can our restaurant in Mumbai go live with Recaho?",
        "answer": "Most restaurants in Mumbai go live within 24 to 48 hours. Our onboarding team assists with menu setup, inventory cataloguing, staff training, and printer configuration."
      }
    ]
  },
  {
    "slug": "nagpur",
    "legacySlug": "restaurant-management-software-in-nagpur",
    "name": "Nagpur",
    "type": "city",
    "country": "India",
    "countryCode": "IN",
    "region": "Maharashtra",
    "currency": "INR",
    "taxRule": "GST 5% / 18% with E-Invoicing & E-Way Bill",
    "aggregators": [
      "Zomato",
      "Swiggy",
      "Dotpe",
      "Magicpin",
      "Direct QR Online Ordering"
    ],
    "paymentGateways": [
      "ICICI EDC",
      "Pine Labs",
      "Paytm",
      "PhonePe",
      "Razorpay",
      "UPI QR"
    ],
    "title": "Restaurant Management System in Nagpur \u2014 Recaho POS Billing Software",
    "description": "All-in-one restaurant POS and management system in Nagpur. Cloud & offline billing, inventory control, kitchen display system (KDS), online aggregator sync and GST 5% / 18% with E-Invoicing & E-Way Bill.",
    "heroHeading": "Restaurant POS & Management System in Nagpur",
    "heroSubheading": "Run your dining rooms, delivery channels, kitchens and multi-outlet operations in Nagpur with Recaho's unified restaurant operating platform. Fully compliant with GST 5% / 18% with E-Invoicing & E-Way Bill.",
    "faqs": [
      {
        "question": "Is Recaho fully compliant with restaurant tax regulations in Nagpur?",
        "answer": "Yes. Recaho is pre-configured for Nagpur with GST 5% / 18% with E-Invoicing & E-Way Bill. It automatically computes item-wise taxes, service charges, generates compliant QR receipts, and exports audit-ready tax reports."
      },
      {
        "question": "Can Recaho operate offline if internet goes down in Nagpur?",
        "answer": "Absolutely. Recaho features a hybrid offline billing engine. Your staff can punch orders, print KOTs, and settle customer bills without internet. Once connectivity resumes, all transactions sync automatically to the cloud."
      },
      {
        "question": "Which food delivery aggregators integrate with Recaho in Nagpur?",
        "answer": "In Nagpur, Recaho integrates with leading delivery platforms including Zomato, Swiggy, Dotpe. Aggregator orders land straight into your kitchen display (KDS) and billing queue without needing separate tablets."
      },
      {
        "question": "Can I manage multiple outlets across Nagpur from one central dashboard?",
        "answer": "Yes. Recaho's multi-outlet architecture enables restaurant groups and franchises to manage central menus, master recipes, warehouse-to-store transfers, and compare outlet sales performance in real time."
      },
      {
        "question": "How quickly can our restaurant in Nagpur go live with Recaho?",
        "answer": "Most restaurants in Nagpur go live within 24 to 48 hours. Our onboarding team assists with menu setup, inventory cataloguing, staff training, and printer configuration."
      }
    ]
  },
  {
    "slug": "nashik",
    "legacySlug": "restaurant-management-software-in-nashik",
    "name": "Nashik",
    "type": "city",
    "country": "India",
    "countryCode": "IN",
    "region": "Maharashtra",
    "currency": "INR",
    "taxRule": "GST 5% / 18% with E-Invoicing & E-Way Bill",
    "aggregators": [
      "Zomato",
      "Swiggy",
      "Dotpe",
      "Magicpin",
      "Direct QR Online Ordering"
    ],
    "paymentGateways": [
      "ICICI EDC",
      "Pine Labs",
      "Paytm",
      "PhonePe",
      "Razorpay",
      "UPI QR"
    ],
    "title": "Restaurant Management System in Nashik \u2014 Recaho POS Billing Software",
    "description": "All-in-one restaurant POS and management system in Nashik. Cloud & offline billing, inventory control, kitchen display system (KDS), online aggregator sync and GST 5% / 18% with E-Invoicing & E-Way Bill.",
    "heroHeading": "Restaurant POS & Management System in Nashik",
    "heroSubheading": "Run your dining rooms, delivery channels, kitchens and multi-outlet operations in Nashik with Recaho's unified restaurant operating platform. Fully compliant with GST 5% / 18% with E-Invoicing & E-Way Bill.",
    "faqs": [
      {
        "question": "Is Recaho fully compliant with restaurant tax regulations in Nashik?",
        "answer": "Yes. Recaho is pre-configured for Nashik with GST 5% / 18% with E-Invoicing & E-Way Bill. It automatically computes item-wise taxes, service charges, generates compliant QR receipts, and exports audit-ready tax reports."
      },
      {
        "question": "Can Recaho operate offline if internet goes down in Nashik?",
        "answer": "Absolutely. Recaho features a hybrid offline billing engine. Your staff can punch orders, print KOTs, and settle customer bills without internet. Once connectivity resumes, all transactions sync automatically to the cloud."
      },
      {
        "question": "Which food delivery aggregators integrate with Recaho in Nashik?",
        "answer": "In Nashik, Recaho integrates with leading delivery platforms including Zomato, Swiggy, Dotpe. Aggregator orders land straight into your kitchen display (KDS) and billing queue without needing separate tablets."
      },
      {
        "question": "Can I manage multiple outlets across Nashik from one central dashboard?",
        "answer": "Yes. Recaho's multi-outlet architecture enables restaurant groups and franchises to manage central menus, master recipes, warehouse-to-store transfers, and compare outlet sales performance in real time."
      },
      {
        "question": "How quickly can our restaurant in Nashik go live with Recaho?",
        "answer": "Most restaurants in Nashik go live within 24 to 48 hours. Our onboarding team assists with menu setup, inventory cataloguing, staff training, and printer configuration."
      }
    ]
  },
  {
    "slug": "navi-mumbai",
    "legacySlug": "restaurant-management-software-in-navi-mumbai",
    "name": "Navi Mumbai",
    "type": "city",
    "country": "India",
    "countryCode": "IN",
    "region": "Maharashtra",
    "currency": "INR",
    "taxRule": "GST 5% / 18% with E-Invoicing & E-Way Bill",
    "aggregators": [
      "Zomato",
      "Swiggy",
      "Dotpe",
      "Magicpin",
      "Direct QR Online Ordering"
    ],
    "paymentGateways": [
      "ICICI EDC",
      "Pine Labs",
      "Paytm",
      "PhonePe",
      "Razorpay",
      "UPI QR"
    ],
    "title": "Restaurant Management System in Navi Mumbai \u2014 Recaho POS Billing Software",
    "description": "All-in-one restaurant POS and management system in Navi Mumbai. Cloud & offline billing, inventory control, kitchen display system (KDS), online aggregator sync and GST 5% / 18% with E-Invoicing & E-Way Bill.",
    "heroHeading": "Restaurant POS & Management System in Navi Mumbai",
    "heroSubheading": "Run your dining rooms, delivery channels, kitchens and multi-outlet operations in Navi Mumbai with Recaho's unified restaurant operating platform. Fully compliant with GST 5% / 18% with E-Invoicing & E-Way Bill.",
    "faqs": [
      {
        "question": "Is Recaho fully compliant with restaurant tax regulations in Navi Mumbai?",
        "answer": "Yes. Recaho is pre-configured for Navi Mumbai with GST 5% / 18% with E-Invoicing & E-Way Bill. It automatically computes item-wise taxes, service charges, generates compliant QR receipts, and exports audit-ready tax reports."
      },
      {
        "question": "Can Recaho operate offline if internet goes down in Navi Mumbai?",
        "answer": "Absolutely. Recaho features a hybrid offline billing engine. Your staff can punch orders, print KOTs, and settle customer bills without internet. Once connectivity resumes, all transactions sync automatically to the cloud."
      },
      {
        "question": "Which food delivery aggregators integrate with Recaho in Navi Mumbai?",
        "answer": "In Navi Mumbai, Recaho integrates with leading delivery platforms including Zomato, Swiggy, Dotpe. Aggregator orders land straight into your kitchen display (KDS) and billing queue without needing separate tablets."
      },
      {
        "question": "Can I manage multiple outlets across Navi Mumbai from one central dashboard?",
        "answer": "Yes. Recaho's multi-outlet architecture enables restaurant groups and franchises to manage central menus, master recipes, warehouse-to-store transfers, and compare outlet sales performance in real time."
      },
      {
        "question": "How quickly can our restaurant in Navi Mumbai go live with Recaho?",
        "answer": "Most restaurants in Navi Mumbai go live within 24 to 48 hours. Our onboarding team assists with menu setup, inventory cataloguing, staff training, and printer configuration."
      }
    ]
  },
  {
    "slug": "nepal",
    "legacySlug": "restaurant-management-software-in-nepal",
    "name": "Nepal",
    "type": "country",
    "country": "Nepal",
    "countryCode": "NP",
    "region": "Nepal",
    "currency": "NPR",
    "taxRule": "IRD Nepal VAT 13%",
    "aggregators": [
      "Local Delivery Aggregators"
    ],
    "paymentGateways": [
      "Apple Pay",
      "Google Pay",
      "Visa / Mastercard",
      "Local QR Wallets"
    ],
    "title": "Restaurant Management System in Nepal \u2014 Recaho POS Billing Software",
    "description": "All-in-one restaurant POS and management system in Nepal. Cloud & offline billing, inventory control, kitchen display system (KDS), online aggregator sync and IRD Nepal VAT 13%.",
    "heroHeading": "Restaurant POS & Management System in Nepal",
    "heroSubheading": "Run your dining rooms, delivery channels, kitchens and multi-outlet operations in Nepal with Recaho's unified restaurant operating platform. Fully compliant with IRD Nepal VAT 13%.",
    "faqs": [
      {
        "question": "Is Recaho fully compliant with restaurant tax regulations in Nepal?",
        "answer": "Yes. Recaho is pre-configured for Nepal with IRD Nepal VAT 13%. It automatically computes item-wise taxes, service charges, generates compliant QR receipts, and exports audit-ready tax reports."
      },
      {
        "question": "Can Recaho operate offline if internet goes down in Nepal?",
        "answer": "Absolutely. Recaho features a hybrid offline billing engine. Your staff can punch orders, print KOTs, and settle customer bills without internet. Once connectivity resumes, all transactions sync automatically to the cloud."
      },
      {
        "question": "Which food delivery aggregators integrate with Recaho in Nepal?",
        "answer": "In Nepal, Recaho integrates with leading delivery platforms including Local Delivery Aggregators. Aggregator orders land straight into your kitchen display (KDS) and billing queue without needing separate tablets."
      },
      {
        "question": "Can I manage multiple outlets across Nepal from one central dashboard?",
        "answer": "Yes. Recaho's multi-outlet architecture enables restaurant groups and franchises to manage central menus, master recipes, warehouse-to-store transfers, and compare outlet sales performance in real time."
      },
      {
        "question": "How quickly can our restaurant in Nepal go live with Recaho?",
        "answer": "Most restaurants in Nepal go live within 24 to 48 hours. Our onboarding team assists with menu setup, inventory cataloguing, staff training, and printer configuration."
      }
    ]
  },
  {
    "slug": "oman",
    "legacySlug": "restaurant-management-software-in-oman",
    "name": "Oman",
    "type": "country",
    "country": "Oman",
    "countryCode": "OM",
    "region": "Oman",
    "currency": "OMR",
    "taxRule": "OTA VAT 5%",
    "aggregators": [
      "Talabat",
      "Deliveroo",
      "Noon Food",
      "Uber Eats"
    ],
    "paymentGateways": [
      "Apple Pay",
      "Google Pay",
      "Visa / Mastercard",
      "Local QR Wallets"
    ],
    "title": "Restaurant Management Software in Oman | Recaho",
    "description": "Manage billing, POS, inventory, KOT, online orders and restaurant operations with Recaho restaurant management software built for Oman restaurants.",
    "heroHeading": "Restaurant POS & Management System in Oman",
    "heroSubheading": "Run your dining rooms, delivery channels, kitchens and multi-outlet operations in Oman with Recaho's unified restaurant operating platform. Fully compliant with OTA VAT 5%.",
    "faqs": [
      {
        "question": "Is Recaho fully compliant with restaurant tax regulations in Oman?",
        "answer": "Yes. Recaho is pre-configured for Oman with OTA VAT 5%. It automatically computes item-wise taxes, service charges, generates compliant QR receipts, and exports audit-ready tax reports."
      },
      {
        "question": "Can Recaho operate offline if internet goes down in Oman?",
        "answer": "Absolutely. Recaho features a hybrid offline billing engine. Your staff can punch orders, print KOTs, and settle customer bills without internet. Once connectivity resumes, all transactions sync automatically to the cloud."
      },
      {
        "question": "Which food delivery aggregators integrate with Recaho in Oman?",
        "answer": "In Oman, Recaho integrates with leading delivery platforms including Talabat, Deliveroo, Noon Food. Aggregator orders land straight into your kitchen display (KDS) and billing queue without needing separate tablets."
      },
      {
        "question": "Can I manage multiple outlets across Oman from one central dashboard?",
        "answer": "Yes. Recaho's multi-outlet architecture enables restaurant groups and franchises to manage central menus, master recipes, warehouse-to-store transfers, and compare outlet sales performance in real time."
      },
      {
        "question": "How quickly can our restaurant in Oman go live with Recaho?",
        "answer": "Most restaurants in Oman go live within 24 to 48 hours. Our onboarding team assists with menu setup, inventory cataloguing, staff training, and printer configuration."
      }
    ]
  },
  {
    "slug": "patna",
    "legacySlug": "restaurant-management-software-in-patna",
    "name": "Patna",
    "type": "city",
    "country": "India",
    "countryCode": "IN",
    "region": "Bihar",
    "currency": "INR",
    "taxRule": "GST 5% / 18% with E-Invoicing & E-Way Bill",
    "aggregators": [
      "Zomato",
      "Swiggy",
      "Dotpe",
      "Magicpin",
      "Direct QR Online Ordering"
    ],
    "paymentGateways": [
      "ICICI EDC",
      "Pine Labs",
      "Paytm",
      "PhonePe",
      "Razorpay",
      "UPI QR"
    ],
    "title": "Restaurant Management System in Patna \u2014 Recaho POS Billing Software",
    "description": "All-in-one restaurant POS and management system in Patna. Cloud & offline billing, inventory control, kitchen display system (KDS), online aggregator sync and GST 5% / 18% with E-Invoicing & E-Way Bill.",
    "heroHeading": "Restaurant POS & Management System in Patna",
    "heroSubheading": "Run your dining rooms, delivery channels, kitchens and multi-outlet operations in Patna with Recaho's unified restaurant operating platform. Fully compliant with GST 5% / 18% with E-Invoicing & E-Way Bill.",
    "faqs": [
      {
        "question": "Is Recaho fully compliant with restaurant tax regulations in Patna?",
        "answer": "Yes. Recaho is pre-configured for Patna with GST 5% / 18% with E-Invoicing & E-Way Bill. It automatically computes item-wise taxes, service charges, generates compliant QR receipts, and exports audit-ready tax reports."
      },
      {
        "question": "Can Recaho operate offline if internet goes down in Patna?",
        "answer": "Absolutely. Recaho features a hybrid offline billing engine. Your staff can punch orders, print KOTs, and settle customer bills without internet. Once connectivity resumes, all transactions sync automatically to the cloud."
      },
      {
        "question": "Which food delivery aggregators integrate with Recaho in Patna?",
        "answer": "In Patna, Recaho integrates with leading delivery platforms including Zomato, Swiggy, Dotpe. Aggregator orders land straight into your kitchen display (KDS) and billing queue without needing separate tablets."
      },
      {
        "question": "Can I manage multiple outlets across Patna from one central dashboard?",
        "answer": "Yes. Recaho's multi-outlet architecture enables restaurant groups and franchises to manage central menus, master recipes, warehouse-to-store transfers, and compare outlet sales performance in real time."
      },
      {
        "question": "How quickly can our restaurant in Patna go live with Recaho?",
        "answer": "Most restaurants in Patna go live within 24 to 48 hours. Our onboarding team assists with menu setup, inventory cataloguing, staff training, and printer configuration."
      }
    ]
  },
  {
    "slug": "philippines",
    "legacySlug": "restaurant-management-software-in-philippines",
    "name": "Philippines",
    "type": "country",
    "country": "Philippines",
    "countryCode": "PH",
    "region": "Philippines",
    "currency": "PHP",
    "taxRule": "BIR VAT 12% & POS Accreditation",
    "aggregators": [
      "GrabFood",
      "Foodpanda"
    ],
    "paymentGateways": [
      "Apple Pay",
      "Google Pay",
      "Visa / Mastercard",
      "Local QR Wallets"
    ],
    "title": "Restaurant Management System in Philippines \u2014 Recaho POS Billing Software",
    "description": "All-in-one restaurant POS and management system in Philippines. Cloud & offline billing, inventory control, kitchen display system (KDS), online aggregator sync and BIR VAT 12% & POS Accreditation.",
    "heroHeading": "Restaurant POS & Management System in Philippines",
    "heroSubheading": "Run your dining rooms, delivery channels, kitchens and multi-outlet operations in Philippines with Recaho's unified restaurant operating platform. Fully compliant with BIR VAT 12% & POS Accreditation.",
    "faqs": [
      {
        "question": "Is Recaho fully compliant with restaurant tax regulations in Philippines?",
        "answer": "Yes. Recaho is pre-configured for Philippines with BIR VAT 12% & POS Accreditation. It automatically computes item-wise taxes, service charges, generates compliant QR receipts, and exports audit-ready tax reports."
      },
      {
        "question": "Can Recaho operate offline if internet goes down in Philippines?",
        "answer": "Absolutely. Recaho features a hybrid offline billing engine. Your staff can punch orders, print KOTs, and settle customer bills without internet. Once connectivity resumes, all transactions sync automatically to the cloud."
      },
      {
        "question": "Which food delivery aggregators integrate with Recaho in Philippines?",
        "answer": "In Philippines, Recaho integrates with leading delivery platforms including GrabFood, Foodpanda. Aggregator orders land straight into your kitchen display (KDS) and billing queue without needing separate tablets."
      },
      {
        "question": "Can I manage multiple outlets across Philippines from one central dashboard?",
        "answer": "Yes. Recaho's multi-outlet architecture enables restaurant groups and franchises to manage central menus, master recipes, warehouse-to-store transfers, and compare outlet sales performance in real time."
      },
      {
        "question": "How quickly can our restaurant in Philippines go live with Recaho?",
        "answer": "Most restaurants in Philippines go live within 24 to 48 hours. Our onboarding team assists with menu setup, inventory cataloguing, staff training, and printer configuration."
      }
    ]
  },
  {
    "slug": "pimpri-chinchwad",
    "legacySlug": "restaurant-management-software-in-pimpri-chinchwad",
    "name": "Pimpri-Chinchwad",
    "type": "city",
    "country": "India",
    "countryCode": "IN",
    "region": "Maharashtra",
    "currency": "INR",
    "taxRule": "GST 5% / 18% with E-Invoicing & E-Way Bill",
    "aggregators": [
      "Zomato",
      "Swiggy",
      "Dotpe",
      "Magicpin",
      "Direct QR Online Ordering"
    ],
    "paymentGateways": [
      "ICICI EDC",
      "Pine Labs",
      "Paytm",
      "PhonePe",
      "Razorpay",
      "UPI QR"
    ],
    "title": "Restaurant Management System in Pimpri-Chinchwad \u2014 Recaho POS Billing Software",
    "description": "All-in-one restaurant POS and management system in Pimpri-Chinchwad. Cloud & offline billing, inventory control, kitchen display system (KDS), online aggregator sync and GST 5% / 18% with E-Invoicing & E-Way Bill.",
    "heroHeading": "Restaurant POS & Management System in Pimpri-Chinchwad",
    "heroSubheading": "Run your dining rooms, delivery channels, kitchens and multi-outlet operations in Pimpri-Chinchwad with Recaho's unified restaurant operating platform. Fully compliant with GST 5% / 18% with E-Invoicing & E-Way Bill.",
    "faqs": [
      {
        "question": "Is Recaho fully compliant with restaurant tax regulations in Pimpri-Chinchwad?",
        "answer": "Yes. Recaho is pre-configured for Pimpri-Chinchwad with GST 5% / 18% with E-Invoicing & E-Way Bill. It automatically computes item-wise taxes, service charges, generates compliant QR receipts, and exports audit-ready tax reports."
      },
      {
        "question": "Can Recaho operate offline if internet goes down in Pimpri-Chinchwad?",
        "answer": "Absolutely. Recaho features a hybrid offline billing engine. Your staff can punch orders, print KOTs, and settle customer bills without internet. Once connectivity resumes, all transactions sync automatically to the cloud."
      },
      {
        "question": "Which food delivery aggregators integrate with Recaho in Pimpri-Chinchwad?",
        "answer": "In Pimpri-Chinchwad, Recaho integrates with leading delivery platforms including Zomato, Swiggy, Dotpe. Aggregator orders land straight into your kitchen display (KDS) and billing queue without needing separate tablets."
      },
      {
        "question": "Can I manage multiple outlets across Pimpri-Chinchwad from one central dashboard?",
        "answer": "Yes. Recaho's multi-outlet architecture enables restaurant groups and franchises to manage central menus, master recipes, warehouse-to-store transfers, and compare outlet sales performance in real time."
      },
      {
        "question": "How quickly can our restaurant in Pimpri-Chinchwad go live with Recaho?",
        "answer": "Most restaurants in Pimpri-Chinchwad go live within 24 to 48 hours. Our onboarding team assists with menu setup, inventory cataloguing, staff training, and printer configuration."
      }
    ]
  },
  {
    "slug": "prayagraj",
    "legacySlug": "restaurant-management-software-in-prayagraj",
    "name": "Prayagraj",
    "type": "city",
    "country": "India",
    "countryCode": "IN",
    "region": "Uttar Pradesh",
    "currency": "INR",
    "taxRule": "GST 5% / 18% with E-Invoicing & E-Way Bill",
    "aggregators": [
      "Zomato",
      "Swiggy",
      "Dotpe",
      "Magicpin",
      "Direct QR Online Ordering"
    ],
    "paymentGateways": [
      "ICICI EDC",
      "Pine Labs",
      "Paytm",
      "PhonePe",
      "Razorpay",
      "UPI QR"
    ],
    "title": "Restaurant Management System in Prayagraj \u2014 Recaho POS Billing Software",
    "description": "All-in-one restaurant POS and management system in Prayagraj. Cloud & offline billing, inventory control, kitchen display system (KDS), online aggregator sync and GST 5% / 18% with E-Invoicing & E-Way Bill.",
    "heroHeading": "Restaurant POS & Management System in Prayagraj",
    "heroSubheading": "Run your dining rooms, delivery channels, kitchens and multi-outlet operations in Prayagraj with Recaho's unified restaurant operating platform. Fully compliant with GST 5% / 18% with E-Invoicing & E-Way Bill.",
    "faqs": [
      {
        "question": "Is Recaho fully compliant with restaurant tax regulations in Prayagraj?",
        "answer": "Yes. Recaho is pre-configured for Prayagraj with GST 5% / 18% with E-Invoicing & E-Way Bill. It automatically computes item-wise taxes, service charges, generates compliant QR receipts, and exports audit-ready tax reports."
      },
      {
        "question": "Can Recaho operate offline if internet goes down in Prayagraj?",
        "answer": "Absolutely. Recaho features a hybrid offline billing engine. Your staff can punch orders, print KOTs, and settle customer bills without internet. Once connectivity resumes, all transactions sync automatically to the cloud."
      },
      {
        "question": "Which food delivery aggregators integrate with Recaho in Prayagraj?",
        "answer": "In Prayagraj, Recaho integrates with leading delivery platforms including Zomato, Swiggy, Dotpe. Aggregator orders land straight into your kitchen display (KDS) and billing queue without needing separate tablets."
      },
      {
        "question": "Can I manage multiple outlets across Prayagraj from one central dashboard?",
        "answer": "Yes. Recaho's multi-outlet architecture enables restaurant groups and franchises to manage central menus, master recipes, warehouse-to-store transfers, and compare outlet sales performance in real time."
      },
      {
        "question": "How quickly can our restaurant in Prayagraj go live with Recaho?",
        "answer": "Most restaurants in Prayagraj go live within 24 to 48 hours. Our onboarding team assists with menu setup, inventory cataloguing, staff training, and printer configuration."
      }
    ]
  },
  {
    "slug": "pune",
    "legacySlug": "restaurant-management-software-in-pune",
    "name": "Pune",
    "type": "city",
    "country": "India",
    "countryCode": "IN",
    "region": "Maharashtra",
    "currency": "INR",
    "taxRule": "GST 5% / 18% with E-Invoicing & E-Way Bill",
    "aggregators": [
      "Zomato",
      "Swiggy",
      "Dotpe",
      "Magicpin",
      "Direct QR Online Ordering"
    ],
    "paymentGateways": [
      "ICICI EDC",
      "Pine Labs",
      "Paytm",
      "PhonePe",
      "Razorpay",
      "UPI QR"
    ],
    "title": "Restaurant Management System in Pune \u2014 Recaho POS Billing Software",
    "description": "All-in-one restaurant POS and management system in Pune. Cloud & offline billing, inventory control, kitchen display system (KDS), online aggregator sync and GST 5% / 18% with E-Invoicing & E-Way Bill.",
    "heroHeading": "Restaurant POS & Management System in Pune",
    "heroSubheading": "Run your dining rooms, delivery channels, kitchens and multi-outlet operations in Pune with Recaho's unified restaurant operating platform. Fully compliant with GST 5% / 18% with E-Invoicing & E-Way Bill.",
    "faqs": [
      {
        "question": "Is Recaho fully compliant with restaurant tax regulations in Pune?",
        "answer": "Yes. Recaho is pre-configured for Pune with GST 5% / 18% with E-Invoicing & E-Way Bill. It automatically computes item-wise taxes, service charges, generates compliant QR receipts, and exports audit-ready tax reports."
      },
      {
        "question": "Can Recaho operate offline if internet goes down in Pune?",
        "answer": "Absolutely. Recaho features a hybrid offline billing engine. Your staff can punch orders, print KOTs, and settle customer bills without internet. Once connectivity resumes, all transactions sync automatically to the cloud."
      },
      {
        "question": "Which food delivery aggregators integrate with Recaho in Pune?",
        "answer": "In Pune, Recaho integrates with leading delivery platforms including Zomato, Swiggy, Dotpe. Aggregator orders land straight into your kitchen display (KDS) and billing queue without needing separate tablets."
      },
      {
        "question": "Can I manage multiple outlets across Pune from one central dashboard?",
        "answer": "Yes. Recaho's multi-outlet architecture enables restaurant groups and franchises to manage central menus, master recipes, warehouse-to-store transfers, and compare outlet sales performance in real time."
      },
      {
        "question": "How quickly can our restaurant in Pune go live with Recaho?",
        "answer": "Most restaurants in Pune go live within 24 to 48 hours. Our onboarding team assists with menu setup, inventory cataloguing, staff training, and printer configuration."
      }
    ]
  },
  {
    "slug": "qatar",
    "legacySlug": "restaurant-management-software-in-qatar",
    "name": "Qatar",
    "type": "country",
    "country": "Qatar",
    "countryCode": "QA",
    "region": "Qatar",
    "currency": "QAR",
    "taxRule": "GTA Qatar Compliance",
    "aggregators": [
      "Talabat",
      "Deliveroo",
      "Noon Food",
      "Uber Eats"
    ],
    "paymentGateways": [
      "Apple Pay",
      "Google Pay",
      "Visa / Mastercard",
      "Local QR Wallets"
    ],
    "title": "Restaurant Management Software in Qatar | Recaho",
    "description": "Manage billing, POS, inventory, KOT, online orders and restaurant operations with Recaho restaurant management software built for Qatar restaurants.",
    "heroHeading": "Restaurant POS & Management System in Qatar",
    "heroSubheading": "Run your dining rooms, delivery channels, kitchens and multi-outlet operations in Qatar with Recaho's unified restaurant operating platform. Fully compliant with GTA Qatar Compliance.",
    "faqs": [
      {
        "question": "Is Recaho fully compliant with restaurant tax regulations in Qatar?",
        "answer": "Yes. Recaho is pre-configured for Qatar with GTA Qatar Compliance. It automatically computes item-wise taxes, service charges, generates compliant QR receipts, and exports audit-ready tax reports."
      },
      {
        "question": "Can Recaho operate offline if internet goes down in Qatar?",
        "answer": "Absolutely. Recaho features a hybrid offline billing engine. Your staff can punch orders, print KOTs, and settle customer bills without internet. Once connectivity resumes, all transactions sync automatically to the cloud."
      },
      {
        "question": "Which food delivery aggregators integrate with Recaho in Qatar?",
        "answer": "In Qatar, Recaho integrates with leading delivery platforms including Talabat, Deliveroo, Noon Food. Aggregator orders land straight into your kitchen display (KDS) and billing queue without needing separate tablets."
      },
      {
        "question": "Can I manage multiple outlets across Qatar from one central dashboard?",
        "answer": "Yes. Recaho's multi-outlet architecture enables restaurant groups and franchises to manage central menus, master recipes, warehouse-to-store transfers, and compare outlet sales performance in real time."
      },
      {
        "question": "How quickly can our restaurant in Qatar go live with Recaho?",
        "answer": "Most restaurants in Qatar go live within 24 to 48 hours. Our onboarding team assists with menu setup, inventory cataloguing, staff training, and printer configuration."
      }
    ]
  },
  {
    "slug": "raipur",
    "legacySlug": "restaurant-management-software-in-raipur",
    "name": "Raipur",
    "type": "city",
    "country": "India",
    "countryCode": "IN",
    "region": "Chhattisgarh",
    "currency": "INR",
    "taxRule": "GST 5% / 18% with E-Invoicing & E-Way Bill",
    "aggregators": [
      "Zomato",
      "Swiggy",
      "Dotpe",
      "Magicpin",
      "Direct QR Online Ordering"
    ],
    "paymentGateways": [
      "ICICI EDC",
      "Pine Labs",
      "Paytm",
      "PhonePe",
      "Razorpay",
      "UPI QR"
    ],
    "title": "Restaurant Management System in Raipur \u2014 Recaho POS Billing Software",
    "description": "All-in-one restaurant POS and management system in Raipur. Cloud & offline billing, inventory control, kitchen display system (KDS), online aggregator sync and GST 5% / 18% with E-Invoicing & E-Way Bill.",
    "heroHeading": "Restaurant POS & Management System in Raipur",
    "heroSubheading": "Run your dining rooms, delivery channels, kitchens and multi-outlet operations in Raipur with Recaho's unified restaurant operating platform. Fully compliant with GST 5% / 18% with E-Invoicing & E-Way Bill.",
    "faqs": [
      {
        "question": "Is Recaho fully compliant with restaurant tax regulations in Raipur?",
        "answer": "Yes. Recaho is pre-configured for Raipur with GST 5% / 18% with E-Invoicing & E-Way Bill. It automatically computes item-wise taxes, service charges, generates compliant QR receipts, and exports audit-ready tax reports."
      },
      {
        "question": "Can Recaho operate offline if internet goes down in Raipur?",
        "answer": "Absolutely. Recaho features a hybrid offline billing engine. Your staff can punch orders, print KOTs, and settle customer bills without internet. Once connectivity resumes, all transactions sync automatically to the cloud."
      },
      {
        "question": "Which food delivery aggregators integrate with Recaho in Raipur?",
        "answer": "In Raipur, Recaho integrates with leading delivery platforms including Zomato, Swiggy, Dotpe. Aggregator orders land straight into your kitchen display (KDS) and billing queue without needing separate tablets."
      },
      {
        "question": "Can I manage multiple outlets across Raipur from one central dashboard?",
        "answer": "Yes. Recaho's multi-outlet architecture enables restaurant groups and franchises to manage central menus, master recipes, warehouse-to-store transfers, and compare outlet sales performance in real time."
      },
      {
        "question": "How quickly can our restaurant in Raipur go live with Recaho?",
        "answer": "Most restaurants in Raipur go live within 24 to 48 hours. Our onboarding team assists with menu setup, inventory cataloguing, staff training, and printer configuration."
      }
    ]
  },
  {
    "slug": "rajkot",
    "legacySlug": "restaurant-management-software-in-rajkot",
    "name": "Rajkot",
    "type": "city",
    "country": "India",
    "countryCode": "IN",
    "region": "Gujarat",
    "currency": "INR",
    "taxRule": "GST 5% / 18% with E-Invoicing & E-Way Bill",
    "aggregators": [
      "Zomato",
      "Swiggy",
      "Dotpe",
      "Magicpin",
      "Direct QR Online Ordering"
    ],
    "paymentGateways": [
      "ICICI EDC",
      "Pine Labs",
      "Paytm",
      "PhonePe",
      "Razorpay",
      "UPI QR"
    ],
    "title": "Restaurant Management System in Rajkot \u2014 Recaho POS Billing Software",
    "description": "All-in-one restaurant POS and management system in Rajkot. Cloud & offline billing, inventory control, kitchen display system (KDS), online aggregator sync and GST 5% / 18% with E-Invoicing & E-Way Bill.",
    "heroHeading": "Restaurant POS & Management System in Rajkot",
    "heroSubheading": "Run your dining rooms, delivery channels, kitchens and multi-outlet operations in Rajkot with Recaho's unified restaurant operating platform. Fully compliant with GST 5% / 18% with E-Invoicing & E-Way Bill.",
    "faqs": [
      {
        "question": "Is Recaho fully compliant with restaurant tax regulations in Rajkot?",
        "answer": "Yes. Recaho is pre-configured for Rajkot with GST 5% / 18% with E-Invoicing & E-Way Bill. It automatically computes item-wise taxes, service charges, generates compliant QR receipts, and exports audit-ready tax reports."
      },
      {
        "question": "Can Recaho operate offline if internet goes down in Rajkot?",
        "answer": "Absolutely. Recaho features a hybrid offline billing engine. Your staff can punch orders, print KOTs, and settle customer bills without internet. Once connectivity resumes, all transactions sync automatically to the cloud."
      },
      {
        "question": "Which food delivery aggregators integrate with Recaho in Rajkot?",
        "answer": "In Rajkot, Recaho integrates with leading delivery platforms including Zomato, Swiggy, Dotpe. Aggregator orders land straight into your kitchen display (KDS) and billing queue without needing separate tablets."
      },
      {
        "question": "Can I manage multiple outlets across Rajkot from one central dashboard?",
        "answer": "Yes. Recaho's multi-outlet architecture enables restaurant groups and franchises to manage central menus, master recipes, warehouse-to-store transfers, and compare outlet sales performance in real time."
      },
      {
        "question": "How quickly can our restaurant in Rajkot go live with Recaho?",
        "answer": "Most restaurants in Rajkot go live within 24 to 48 hours. Our onboarding team assists with menu setup, inventory cataloguing, staff training, and printer configuration."
      }
    ]
  },
  {
    "slug": "sambhajinagar",
    "legacySlug": "restaurant-management-software-in-sambhajinagar",
    "name": "Chhatrapati Sambhajinagar",
    "type": "city",
    "country": "India",
    "countryCode": "IN",
    "region": "Maharashtra",
    "currency": "INR",
    "taxRule": "GST 5% / 18% with E-Invoicing & E-Way Bill",
    "aggregators": [
      "Zomato",
      "Swiggy",
      "Dotpe",
      "Magicpin",
      "Direct QR Online Ordering"
    ],
    "paymentGateways": [
      "ICICI EDC",
      "Pine Labs",
      "Paytm",
      "PhonePe",
      "Razorpay",
      "UPI QR"
    ],
    "title": "Restaurant Management System in Sambhajinagar \u2014 Recaho POS Billing Software",
    "description": "All-in-one restaurant POS and management system in Chhatrapati Sambhajinagar. Cloud & offline billing, inventory control, kitchen display system (KDS), online aggregator sync and GST 5% / 18% with E-Invoicing & E-Way Bill.",
    "heroHeading": "Restaurant POS & Management System in Chhatrapati Sambhajinagar",
    "heroSubheading": "Run your dining rooms, delivery channels, kitchens and multi-outlet operations in Chhatrapati Sambhajinagar with Recaho's unified restaurant operating platform. Fully compliant with GST 5% / 18% with E-Invoicing & E-Way Bill.",
    "faqs": [
      {
        "question": "Is Recaho fully compliant with restaurant tax regulations in Chhatrapati Sambhajinagar?",
        "answer": "Yes. Recaho is pre-configured for Chhatrapati Sambhajinagar with GST 5% / 18% with E-Invoicing & E-Way Bill. It automatically computes item-wise taxes, service charges, generates compliant QR receipts, and exports audit-ready tax reports."
      },
      {
        "question": "Can Recaho operate offline if internet goes down in Chhatrapati Sambhajinagar?",
        "answer": "Absolutely. Recaho features a hybrid offline billing engine. Your staff can punch orders, print KOTs, and settle customer bills without internet. Once connectivity resumes, all transactions sync automatically to the cloud."
      },
      {
        "question": "Which food delivery aggregators integrate with Recaho in Chhatrapati Sambhajinagar?",
        "answer": "In Chhatrapati Sambhajinagar, Recaho integrates with leading delivery platforms including Zomato, Swiggy, Dotpe. Aggregator orders land straight into your kitchen display (KDS) and billing queue without needing separate tablets."
      },
      {
        "question": "Can I manage multiple outlets across Chhatrapati Sambhajinagar from one central dashboard?",
        "answer": "Yes. Recaho's multi-outlet architecture enables restaurant groups and franchises to manage central menus, master recipes, warehouse-to-store transfers, and compare outlet sales performance in real time."
      },
      {
        "question": "How quickly can our restaurant in Chhatrapati Sambhajinagar go live with Recaho?",
        "answer": "Most restaurants in Chhatrapati Sambhajinagar go live within 24 to 48 hours. Our onboarding team assists with menu setup, inventory cataloguing, staff training, and printer configuration."
      }
    ]
  },
  {
    "slug": "saudi-arabia",
    "legacySlug": "restaurant-management-software-in-saudi-arabia",
    "name": "Saudi Arabia",
    "type": "country",
    "country": "Saudi Arabia",
    "countryCode": "SA",
    "region": "Saudi Arabia",
    "currency": "SAR",
    "taxRule": "ZATCA Phase 1 & 2 E-Invoicing & 15% VAT",
    "aggregators": [
      "Talabat",
      "Deliveroo",
      "Noon Food",
      "Uber Eats"
    ],
    "paymentGateways": [
      "Apple Pay",
      "Google Pay",
      "Visa / Mastercard",
      "Local QR Wallets"
    ],
    "title": "Restaurant Management System in Saudi Arabia \u2014 Recaho POS Billing Software",
    "description": "All-in-one restaurant POS and management system in Saudi Arabia. Cloud & offline billing, inventory control, kitchen display system (KDS), online aggregator sync and ZATCA Phase 1 & 2 E-Invoicing & 15% VAT.",
    "heroHeading": "Restaurant POS & Management System in Saudi Arabia",
    "heroSubheading": "Run your dining rooms, delivery channels, kitchens and multi-outlet operations in Saudi Arabia with Recaho's unified restaurant operating platform. Fully compliant with ZATCA Phase 1 & 2 E-Invoicing & 15% VAT.",
    "faqs": [
      {
        "question": "Is Recaho fully compliant with restaurant tax regulations in Saudi Arabia?",
        "answer": "Yes. Recaho is pre-configured for Saudi Arabia with ZATCA Phase 1 & 2 E-Invoicing & 15% VAT. It automatically computes item-wise taxes, service charges, generates compliant QR receipts, and exports audit-ready tax reports."
      },
      {
        "question": "Can Recaho operate offline if internet goes down in Saudi Arabia?",
        "answer": "Absolutely. Recaho features a hybrid offline billing engine. Your staff can punch orders, print KOTs, and settle customer bills without internet. Once connectivity resumes, all transactions sync automatically to the cloud."
      },
      {
        "question": "Which food delivery aggregators integrate with Recaho in Saudi Arabia?",
        "answer": "In Saudi Arabia, Recaho integrates with leading delivery platforms including Talabat, Deliveroo, Noon Food. Aggregator orders land straight into your kitchen display (KDS) and billing queue without needing separate tablets."
      },
      {
        "question": "Can I manage multiple outlets across Saudi Arabia from one central dashboard?",
        "answer": "Yes. Recaho's multi-outlet architecture enables restaurant groups and franchises to manage central menus, master recipes, warehouse-to-store transfers, and compare outlet sales performance in real time."
      },
      {
        "question": "How quickly can our restaurant in Saudi Arabia go live with Recaho?",
        "answer": "Most restaurants in Saudi Arabia go live within 24 to 48 hours. Our onboarding team assists with menu setup, inventory cataloguing, staff training, and printer configuration."
      }
    ]
  },
  {
    "slug": "singapore",
    "legacySlug": "restaurant-management-software-in-singapore",
    "name": "Singapore",
    "type": "country",
    "country": "Singapore",
    "countryCode": "SG",
    "region": "Singapore",
    "currency": "SGD",
    "taxRule": "IRAS GST 9%",
    "aggregators": [
      "GrabFood",
      "Foodpanda"
    ],
    "paymentGateways": [
      "Apple Pay",
      "Google Pay",
      "Visa / Mastercard",
      "Local QR Wallets"
    ],
    "title": "Restaurant Management Software in Singapore | Recaho",
    "description": "Manage billing, POS, inventory, KOT, online orders and restaurant operations with Recaho restaurant management software built for Singapore restaurants.",
    "heroHeading": "Restaurant POS & Management System in Singapore",
    "heroSubheading": "Run your dining rooms, delivery channels, kitchens and multi-outlet operations in Singapore with Recaho's unified restaurant operating platform. Fully compliant with IRAS GST 9%.",
    "faqs": [
      {
        "question": "Is Recaho fully compliant with restaurant tax regulations in Singapore?",
        "answer": "Yes. Recaho is pre-configured for Singapore with IRAS GST 9%. It automatically computes item-wise taxes, service charges, generates compliant QR receipts, and exports audit-ready tax reports."
      },
      {
        "question": "Can Recaho operate offline if internet goes down in Singapore?",
        "answer": "Absolutely. Recaho features a hybrid offline billing engine. Your staff can punch orders, print KOTs, and settle customer bills without internet. Once connectivity resumes, all transactions sync automatically to the cloud."
      },
      {
        "question": "Which food delivery aggregators integrate with Recaho in Singapore?",
        "answer": "In Singapore, Recaho integrates with leading delivery platforms including GrabFood, Foodpanda. Aggregator orders land straight into your kitchen display (KDS) and billing queue without needing separate tablets."
      },
      {
        "question": "Can I manage multiple outlets across Singapore from one central dashboard?",
        "answer": "Yes. Recaho's multi-outlet architecture enables restaurant groups and franchises to manage central menus, master recipes, warehouse-to-store transfers, and compare outlet sales performance in real time."
      },
      {
        "question": "How quickly can our restaurant in Singapore go live with Recaho?",
        "answer": "Most restaurants in Singapore go live within 24 to 48 hours. Our onboarding team assists with menu setup, inventory cataloguing, staff training, and printer configuration."
      }
    ]
  },
  {
    "slug": "solapur",
    "legacySlug": "restaurant-management-software-in-solapur",
    "name": "Solapur",
    "type": "city",
    "country": "India",
    "countryCode": "IN",
    "region": "Maharashtra",
    "currency": "INR",
    "taxRule": "GST 5% / 18% with E-Invoicing & E-Way Bill",
    "aggregators": [
      "Zomato",
      "Swiggy",
      "Dotpe",
      "Magicpin",
      "Direct QR Online Ordering"
    ],
    "paymentGateways": [
      "ICICI EDC",
      "Pine Labs",
      "Paytm",
      "PhonePe",
      "Razorpay",
      "UPI QR"
    ],
    "title": "Restaurant Management System in Solapur \u2014 Recaho POS Billing Software",
    "description": "All-in-one restaurant POS and management system in Solapur. Cloud & offline billing, inventory control, kitchen display system (KDS), online aggregator sync and GST 5% / 18% with E-Invoicing & E-Way Bill.",
    "heroHeading": "Restaurant POS & Management System in Solapur",
    "heroSubheading": "Run your dining rooms, delivery channels, kitchens and multi-outlet operations in Solapur with Recaho's unified restaurant operating platform. Fully compliant with GST 5% / 18% with E-Invoicing & E-Way Bill.",
    "faqs": [
      {
        "question": "Is Recaho fully compliant with restaurant tax regulations in Solapur?",
        "answer": "Yes. Recaho is pre-configured for Solapur with GST 5% / 18% with E-Invoicing & E-Way Bill. It automatically computes item-wise taxes, service charges, generates compliant QR receipts, and exports audit-ready tax reports."
      },
      {
        "question": "Can Recaho operate offline if internet goes down in Solapur?",
        "answer": "Absolutely. Recaho features a hybrid offline billing engine. Your staff can punch orders, print KOTs, and settle customer bills without internet. Once connectivity resumes, all transactions sync automatically to the cloud."
      },
      {
        "question": "Which food delivery aggregators integrate with Recaho in Solapur?",
        "answer": "In Solapur, Recaho integrates with leading delivery platforms including Zomato, Swiggy, Dotpe. Aggregator orders land straight into your kitchen display (KDS) and billing queue without needing separate tablets."
      },
      {
        "question": "Can I manage multiple outlets across Solapur from one central dashboard?",
        "answer": "Yes. Recaho's multi-outlet architecture enables restaurant groups and franchises to manage central menus, master recipes, warehouse-to-store transfers, and compare outlet sales performance in real time."
      },
      {
        "question": "How quickly can our restaurant in Solapur go live with Recaho?",
        "answer": "Most restaurants in Solapur go live within 24 to 48 hours. Our onboarding team assists with menu setup, inventory cataloguing, staff training, and printer configuration."
      }
    ]
  },
  {
    "slug": "south-africa",
    "legacySlug": "restaurant-management-software-in-south-africa",
    "name": "South Africa",
    "type": "country",
    "country": "South Africa",
    "countryCode": "ZA",
    "region": "South Africa",
    "currency": "ZAR",
    "taxRule": "SARS VAT 15%",
    "aggregators": [
      "Local Delivery Aggregators"
    ],
    "paymentGateways": [
      "Apple Pay",
      "Google Pay",
      "Visa / Mastercard",
      "Local QR Wallets"
    ],
    "title": "Restaurant Management System in South-Africa \u2014 Recaho POS Billing Software",
    "description": "All-in-one restaurant POS and management system in South Africa. Cloud & offline billing, inventory control, kitchen display system (KDS), online aggregator sync and SARS VAT 15%.",
    "heroHeading": "Restaurant POS & Management System in South Africa",
    "heroSubheading": "Run your dining rooms, delivery channels, kitchens and multi-outlet operations in South Africa with Recaho's unified restaurant operating platform. Fully compliant with SARS VAT 15%.",
    "faqs": [
      {
        "question": "Is Recaho fully compliant with restaurant tax regulations in South Africa?",
        "answer": "Yes. Recaho is pre-configured for South Africa with SARS VAT 15%. It automatically computes item-wise taxes, service charges, generates compliant QR receipts, and exports audit-ready tax reports."
      },
      {
        "question": "Can Recaho operate offline if internet goes down in South Africa?",
        "answer": "Absolutely. Recaho features a hybrid offline billing engine. Your staff can punch orders, print KOTs, and settle customer bills without internet. Once connectivity resumes, all transactions sync automatically to the cloud."
      },
      {
        "question": "Which food delivery aggregators integrate with Recaho in South Africa?",
        "answer": "In South Africa, Recaho integrates with leading delivery platforms including Local Delivery Aggregators. Aggregator orders land straight into your kitchen display (KDS) and billing queue without needing separate tablets."
      },
      {
        "question": "Can I manage multiple outlets across South Africa from one central dashboard?",
        "answer": "Yes. Recaho's multi-outlet architecture enables restaurant groups and franchises to manage central menus, master recipes, warehouse-to-store transfers, and compare outlet sales performance in real time."
      },
      {
        "question": "How quickly can our restaurant in South Africa go live with Recaho?",
        "answer": "Most restaurants in South Africa go live within 24 to 48 hours. Our onboarding team assists with menu setup, inventory cataloguing, staff training, and printer configuration."
      }
    ]
  },
  {
    "slug": "sri-lanka",
    "legacySlug": "restaurant-management-software-in-sri-lanka",
    "name": "Sri Lanka",
    "type": "country",
    "country": "Sri Lanka",
    "countryCode": "LK",
    "region": "Sri Lanka",
    "currency": "LKR",
    "taxRule": "IRD VAT 18%",
    "aggregators": [
      "Local Delivery Aggregators"
    ],
    "paymentGateways": [
      "Apple Pay",
      "Google Pay",
      "Visa / Mastercard",
      "Local QR Wallets"
    ],
    "title": "Restaurant Management Software in Srilanka | Recaho",
    "description": "Manage billing, POS, inventory, KOT, online orders and restaurant operations with Recaho restaurant management software built for Srilanka restaurants.",
    "heroHeading": "Restaurant POS & Management System in Sri Lanka",
    "heroSubheading": "Run your dining rooms, delivery channels, kitchens and multi-outlet operations in Sri Lanka with Recaho's unified restaurant operating platform. Fully compliant with IRD VAT 18%.",
    "faqs": [
      {
        "question": "Is Recaho fully compliant with restaurant tax regulations in Sri Lanka?",
        "answer": "Yes. Recaho is pre-configured for Sri Lanka with IRD VAT 18%. It automatically computes item-wise taxes, service charges, generates compliant QR receipts, and exports audit-ready tax reports."
      },
      {
        "question": "Can Recaho operate offline if internet goes down in Sri Lanka?",
        "answer": "Absolutely. Recaho features a hybrid offline billing engine. Your staff can punch orders, print KOTs, and settle customer bills without internet. Once connectivity resumes, all transactions sync automatically to the cloud."
      },
      {
        "question": "Which food delivery aggregators integrate with Recaho in Sri Lanka?",
        "answer": "In Sri Lanka, Recaho integrates with leading delivery platforms including Local Delivery Aggregators. Aggregator orders land straight into your kitchen display (KDS) and billing queue without needing separate tablets."
      },
      {
        "question": "Can I manage multiple outlets across Sri Lanka from one central dashboard?",
        "answer": "Yes. Recaho's multi-outlet architecture enables restaurant groups and franchises to manage central menus, master recipes, warehouse-to-store transfers, and compare outlet sales performance in real time."
      },
      {
        "question": "How quickly can our restaurant in Sri Lanka go live with Recaho?",
        "answer": "Most restaurants in Sri Lanka go live within 24 to 48 hours. Our onboarding team assists with menu setup, inventory cataloguing, staff training, and printer configuration."
      }
    ]
  },
  {
    "slug": "srinagar",
    "legacySlug": "restaurant-management-software-in-srinagar",
    "name": "Srinagar",
    "type": "city",
    "country": "India",
    "countryCode": "IN",
    "region": "Jammu & Kashmir",
    "currency": "INR",
    "taxRule": "GST 5% / 18% with E-Invoicing & E-Way Bill",
    "aggregators": [
      "Zomato",
      "Swiggy",
      "Dotpe",
      "Magicpin",
      "Direct QR Online Ordering"
    ],
    "paymentGateways": [
      "ICICI EDC",
      "Pine Labs",
      "Paytm",
      "PhonePe",
      "Razorpay",
      "UPI QR"
    ],
    "title": "Restaurant Management System in Srinagar \u2014 Recaho POS Billing Software",
    "description": "All-in-one restaurant POS and management system in Srinagar. Cloud & offline billing, inventory control, kitchen display system (KDS), online aggregator sync and GST 5% / 18% with E-Invoicing & E-Way Bill.",
    "heroHeading": "Restaurant POS & Management System in Srinagar",
    "heroSubheading": "Run your dining rooms, delivery channels, kitchens and multi-outlet operations in Srinagar with Recaho's unified restaurant operating platform. Fully compliant with GST 5% / 18% with E-Invoicing & E-Way Bill.",
    "faqs": [
      {
        "question": "Is Recaho fully compliant with restaurant tax regulations in Srinagar?",
        "answer": "Yes. Recaho is pre-configured for Srinagar with GST 5% / 18% with E-Invoicing & E-Way Bill. It automatically computes item-wise taxes, service charges, generates compliant QR receipts, and exports audit-ready tax reports."
      },
      {
        "question": "Can Recaho operate offline if internet goes down in Srinagar?",
        "answer": "Absolutely. Recaho features a hybrid offline billing engine. Your staff can punch orders, print KOTs, and settle customer bills without internet. Once connectivity resumes, all transactions sync automatically to the cloud."
      },
      {
        "question": "Which food delivery aggregators integrate with Recaho in Srinagar?",
        "answer": "In Srinagar, Recaho integrates with leading delivery platforms including Zomato, Swiggy, Dotpe. Aggregator orders land straight into your kitchen display (KDS) and billing queue without needing separate tablets."
      },
      {
        "question": "Can I manage multiple outlets across Srinagar from one central dashboard?",
        "answer": "Yes. Recaho's multi-outlet architecture enables restaurant groups and franchises to manage central menus, master recipes, warehouse-to-store transfers, and compare outlet sales performance in real time."
      },
      {
        "question": "How quickly can our restaurant in Srinagar go live with Recaho?",
        "answer": "Most restaurants in Srinagar go live within 24 to 48 hours. Our onboarding team assists with menu setup, inventory cataloguing, staff training, and printer configuration."
      }
    ]
  },
  {
    "slug": "surat",
    "legacySlug": "restaurant-management-software-in-surat",
    "name": "Surat",
    "type": "city",
    "country": "India",
    "countryCode": "IN",
    "region": "Gujarat",
    "currency": "INR",
    "taxRule": "GST 5% / 18% with E-Invoicing & E-Way Bill",
    "aggregators": [
      "Zomato",
      "Swiggy",
      "Dotpe",
      "Magicpin",
      "Direct QR Online Ordering"
    ],
    "paymentGateways": [
      "ICICI EDC",
      "Pine Labs",
      "Paytm",
      "PhonePe",
      "Razorpay",
      "UPI QR"
    ],
    "title": "Restaurant Management System in Surat \u2014 Recaho POS Billing Software",
    "description": "All-in-one restaurant POS and management system in Surat. Cloud & offline billing, inventory control, kitchen display system (KDS), online aggregator sync and GST 5% / 18% with E-Invoicing & E-Way Bill.",
    "heroHeading": "Restaurant POS & Management System in Surat",
    "heroSubheading": "Run your dining rooms, delivery channels, kitchens and multi-outlet operations in Surat with Recaho's unified restaurant operating platform. Fully compliant with GST 5% / 18% with E-Invoicing & E-Way Bill.",
    "faqs": [
      {
        "question": "Is Recaho fully compliant with restaurant tax regulations in Surat?",
        "answer": "Yes. Recaho is pre-configured for Surat with GST 5% / 18% with E-Invoicing & E-Way Bill. It automatically computes item-wise taxes, service charges, generates compliant QR receipts, and exports audit-ready tax reports."
      },
      {
        "question": "Can Recaho operate offline if internet goes down in Surat?",
        "answer": "Absolutely. Recaho features a hybrid offline billing engine. Your staff can punch orders, print KOTs, and settle customer bills without internet. Once connectivity resumes, all transactions sync automatically to the cloud."
      },
      {
        "question": "Which food delivery aggregators integrate with Recaho in Surat?",
        "answer": "In Surat, Recaho integrates with leading delivery platforms including Zomato, Swiggy, Dotpe. Aggregator orders land straight into your kitchen display (KDS) and billing queue without needing separate tablets."
      },
      {
        "question": "Can I manage multiple outlets across Surat from one central dashboard?",
        "answer": "Yes. Recaho's multi-outlet architecture enables restaurant groups and franchises to manage central menus, master recipes, warehouse-to-store transfers, and compare outlet sales performance in real time."
      },
      {
        "question": "How quickly can our restaurant in Surat go live with Recaho?",
        "answer": "Most restaurants in Surat go live within 24 to 48 hours. Our onboarding team assists with menu setup, inventory cataloguing, staff training, and printer configuration."
      }
    ]
  },
  {
    "slug": "thailand",
    "legacySlug": "restaurant-management-software-in-thailand",
    "name": "Thailand",
    "type": "country",
    "country": "Thailand",
    "countryCode": "TH",
    "region": "Thailand",
    "currency": "THB",
    "taxRule": "RD VAT 7%",
    "aggregators": [
      "GrabFood",
      "Foodpanda"
    ],
    "paymentGateways": [
      "Apple Pay",
      "Google Pay",
      "Visa / Mastercard",
      "Local QR Wallets"
    ],
    "title": "Restaurant Management System in Thailand \u2014 Recaho POS Billing Software",
    "description": "All-in-one restaurant POS and management system in Thailand. Cloud & offline billing, inventory control, kitchen display system (KDS), online aggregator sync and RD VAT 7%.",
    "heroHeading": "Restaurant POS & Management System in Thailand",
    "heroSubheading": "Run your dining rooms, delivery channels, kitchens and multi-outlet operations in Thailand with Recaho's unified restaurant operating platform. Fully compliant with RD VAT 7%.",
    "faqs": [
      {
        "question": "Is Recaho fully compliant with restaurant tax regulations in Thailand?",
        "answer": "Yes. Recaho is pre-configured for Thailand with RD VAT 7%. It automatically computes item-wise taxes, service charges, generates compliant QR receipts, and exports audit-ready tax reports."
      },
      {
        "question": "Can Recaho operate offline if internet goes down in Thailand?",
        "answer": "Absolutely. Recaho features a hybrid offline billing engine. Your staff can punch orders, print KOTs, and settle customer bills without internet. Once connectivity resumes, all transactions sync automatically to the cloud."
      },
      {
        "question": "Which food delivery aggregators integrate with Recaho in Thailand?",
        "answer": "In Thailand, Recaho integrates with leading delivery platforms including GrabFood, Foodpanda. Aggregator orders land straight into your kitchen display (KDS) and billing queue without needing separate tablets."
      },
      {
        "question": "Can I manage multiple outlets across Thailand from one central dashboard?",
        "answer": "Yes. Recaho's multi-outlet architecture enables restaurant groups and franchises to manage central menus, master recipes, warehouse-to-store transfers, and compare outlet sales performance in real time."
      },
      {
        "question": "How quickly can our restaurant in Thailand go live with Recaho?",
        "answer": "Most restaurants in Thailand go live within 24 to 48 hours. Our onboarding team assists with menu setup, inventory cataloguing, staff training, and printer configuration."
      }
    ]
  },
  {
    "slug": "thane",
    "legacySlug": "restaurant-management-software-in-thane",
    "name": "Thane",
    "type": "city",
    "country": "India",
    "countryCode": "IN",
    "region": "Maharashtra",
    "currency": "INR",
    "taxRule": "GST 5% / 18% with E-Invoicing & E-Way Bill",
    "aggregators": [
      "Zomato",
      "Swiggy",
      "Dotpe",
      "Magicpin",
      "Direct QR Online Ordering"
    ],
    "paymentGateways": [
      "ICICI EDC",
      "Pine Labs",
      "Paytm",
      "PhonePe",
      "Razorpay",
      "UPI QR"
    ],
    "title": "Restaurant Management System in Thane \u2014 Recaho POS Billing Software",
    "description": "All-in-one restaurant POS and management system in Thane. Cloud & offline billing, inventory control, kitchen display system (KDS), online aggregator sync and GST 5% / 18% with E-Invoicing & E-Way Bill.",
    "heroHeading": "Restaurant POS & Management System in Thane",
    "heroSubheading": "Run your dining rooms, delivery channels, kitchens and multi-outlet operations in Thane with Recaho's unified restaurant operating platform. Fully compliant with GST 5% / 18% with E-Invoicing & E-Way Bill.",
    "faqs": [
      {
        "question": "Is Recaho fully compliant with restaurant tax regulations in Thane?",
        "answer": "Yes. Recaho is pre-configured for Thane with GST 5% / 18% with E-Invoicing & E-Way Bill. It automatically computes item-wise taxes, service charges, generates compliant QR receipts, and exports audit-ready tax reports."
      },
      {
        "question": "Can Recaho operate offline if internet goes down in Thane?",
        "answer": "Absolutely. Recaho features a hybrid offline billing engine. Your staff can punch orders, print KOTs, and settle customer bills without internet. Once connectivity resumes, all transactions sync automatically to the cloud."
      },
      {
        "question": "Which food delivery aggregators integrate with Recaho in Thane?",
        "answer": "In Thane, Recaho integrates with leading delivery platforms including Zomato, Swiggy, Dotpe. Aggregator orders land straight into your kitchen display (KDS) and billing queue without needing separate tablets."
      },
      {
        "question": "Can I manage multiple outlets across Thane from one central dashboard?",
        "answer": "Yes. Recaho's multi-outlet architecture enables restaurant groups and franchises to manage central menus, master recipes, warehouse-to-store transfers, and compare outlet sales performance in real time."
      },
      {
        "question": "How quickly can our restaurant in Thane go live with Recaho?",
        "answer": "Most restaurants in Thane go live within 24 to 48 hours. Our onboarding team assists with menu setup, inventory cataloguing, staff training, and printer configuration."
      }
    ]
  },
  {
    "slug": "uae",
    "legacySlug": "restaurant-management-software-in-uae",
    "name": "United Arab Emirates",
    "type": "country",
    "country": "United Arab Emirates",
    "countryCode": "AE",
    "region": "United Arab Emirates",
    "currency": "AED",
    "taxRule": "FTA VAT 5% with QR Tax Invoices",
    "aggregators": [
      "Talabat",
      "Deliveroo",
      "Noon Food",
      "Uber Eats"
    ],
    "paymentGateways": [
      "Apple Pay",
      "Google Pay",
      "Visa / Mastercard",
      "Local QR Wallets"
    ],
    "title": "Restaurant Management Software in UAE | Recaho",
    "description": "Manage billing, POS, inventory, KOT, online orders and restaurant operations with Recaho restaurant management software built for UAE restaurants.",
    "heroHeading": "Restaurant POS & Management System in United Arab Emirates",
    "heroSubheading": "Run your dining rooms, delivery channels, kitchens and multi-outlet operations in United Arab Emirates with Recaho's unified restaurant operating platform. Fully compliant with FTA VAT 5% with QR Tax Invoices.",
    "faqs": [
      {
        "question": "Is Recaho fully compliant with restaurant tax regulations in United Arab Emirates?",
        "answer": "Yes. Recaho is pre-configured for United Arab Emirates with FTA VAT 5% with QR Tax Invoices. It automatically computes item-wise taxes, service charges, generates compliant QR receipts, and exports audit-ready tax reports."
      },
      {
        "question": "Can Recaho operate offline if internet goes down in United Arab Emirates?",
        "answer": "Absolutely. Recaho features a hybrid offline billing engine. Your staff can punch orders, print KOTs, and settle customer bills without internet. Once connectivity resumes, all transactions sync automatically to the cloud."
      },
      {
        "question": "Which food delivery aggregators integrate with Recaho in United Arab Emirates?",
        "answer": "In United Arab Emirates, Recaho integrates with leading delivery platforms including Talabat, Deliveroo, Noon Food. Aggregator orders land straight into your kitchen display (KDS) and billing queue without needing separate tablets."
      },
      {
        "question": "Can I manage multiple outlets across United Arab Emirates from one central dashboard?",
        "answer": "Yes. Recaho's multi-outlet architecture enables restaurant groups and franchises to manage central menus, master recipes, warehouse-to-store transfers, and compare outlet sales performance in real time."
      },
      {
        "question": "How quickly can our restaurant in United Arab Emirates go live with Recaho?",
        "answer": "Most restaurants in United Arab Emirates go live within 24 to 48 hours. Our onboarding team assists with menu setup, inventory cataloguing, staff training, and printer configuration."
      }
    ]
  },
  {
    "slug": "uk",
    "legacySlug": "restaurant-management-software-in-uk",
    "name": "United Kingdom",
    "type": "country",
    "country": "United Kingdom",
    "countryCode": "GB",
    "region": "United Kingdom",
    "currency": "GBP",
    "taxRule": "HMRC VAT 20% & Making Tax Digital",
    "aggregators": [
      "Deliveroo",
      "Uber Eats",
      "Just Eat"
    ],
    "paymentGateways": [
      "Apple Pay",
      "Google Pay",
      "Visa / Mastercard",
      "Local QR Wallets"
    ],
    "title": "Restaurant Management System in United Kingdom \u2014 Recaho POS Billing Software",
    "description": "All-in-one restaurant POS and management system in United Kingdom. Cloud & offline billing, inventory control, kitchen display system (KDS), online aggregator sync and HMRC VAT 20% & Making Tax Digital.",
    "heroHeading": "Restaurant POS & Management System in United Kingdom",
    "heroSubheading": "Run your dining rooms, delivery channels, kitchens and multi-outlet operations in United Kingdom with Recaho's unified restaurant operating platform. Fully compliant with HMRC VAT 20% & Making Tax Digital.",
    "faqs": [
      {
        "question": "Is Recaho fully compliant with restaurant tax regulations in United Kingdom?",
        "answer": "Yes. Recaho is pre-configured for United Kingdom with HMRC VAT 20% & Making Tax Digital. It automatically computes item-wise taxes, service charges, generates compliant QR receipts, and exports audit-ready tax reports."
      },
      {
        "question": "Can Recaho operate offline if internet goes down in United Kingdom?",
        "answer": "Absolutely. Recaho features a hybrid offline billing engine. Your staff can punch orders, print KOTs, and settle customer bills without internet. Once connectivity resumes, all transactions sync automatically to the cloud."
      },
      {
        "question": "Which food delivery aggregators integrate with Recaho in United Kingdom?",
        "answer": "In United Kingdom, Recaho integrates with leading delivery platforms including Deliveroo, Uber Eats, Just Eat. Aggregator orders land straight into your kitchen display (KDS) and billing queue without needing separate tablets."
      },
      {
        "question": "Can I manage multiple outlets across United Kingdom from one central dashboard?",
        "answer": "Yes. Recaho's multi-outlet architecture enables restaurant groups and franchises to manage central menus, master recipes, warehouse-to-store transfers, and compare outlet sales performance in real time."
      },
      {
        "question": "How quickly can our restaurant in United Kingdom go live with Recaho?",
        "answer": "Most restaurants in United Kingdom go live within 24 to 48 hours. Our onboarding team assists with menu setup, inventory cataloguing, staff training, and printer configuration."
      }
    ]
  },
  {
    "slug": "vadodara",
    "legacySlug": "restaurant-management-software-in-vadodara",
    "name": "Vadodara",
    "type": "city",
    "country": "India",
    "countryCode": "IN",
    "region": "Gujarat",
    "currency": "INR",
    "taxRule": "GST 5% / 18% with E-Invoicing & E-Way Bill",
    "aggregators": [
      "Zomato",
      "Swiggy",
      "Dotpe",
      "Magicpin",
      "Direct QR Online Ordering"
    ],
    "paymentGateways": [
      "ICICI EDC",
      "Pine Labs",
      "Paytm",
      "PhonePe",
      "Razorpay",
      "UPI QR"
    ],
    "title": "Restaurant Management System in Vadodara | POS & Billing Software \u2013 Recaho",
    "description": "Looking for a restaurant management system in Vadodara? Recaho offers fast POS billing, GST-compliant invoices, inventory management, KOT, and online order support for restaurants, caf\u00e9s, QSRs, bakeries, and cloud kitchens across Vadodara.",
    "heroHeading": "Restaurant POS & Management System in Vadodara",
    "heroSubheading": "Run your dining rooms, delivery channels, kitchens and multi-outlet operations in Vadodara with Recaho's unified restaurant operating platform. Fully compliant with GST 5% / 18% with E-Invoicing & E-Way Bill.",
    "faqs": [
      {
        "question": "Is Recaho fully compliant with restaurant tax regulations in Vadodara?",
        "answer": "Yes. Recaho is pre-configured for Vadodara with GST 5% / 18% with E-Invoicing & E-Way Bill. It automatically computes item-wise taxes, service charges, generates compliant QR receipts, and exports audit-ready tax reports."
      },
      {
        "question": "Can Recaho operate offline if internet goes down in Vadodara?",
        "answer": "Absolutely. Recaho features a hybrid offline billing engine. Your staff can punch orders, print KOTs, and settle customer bills without internet. Once connectivity resumes, all transactions sync automatically to the cloud."
      },
      {
        "question": "Which food delivery aggregators integrate with Recaho in Vadodara?",
        "answer": "In Vadodara, Recaho integrates with leading delivery platforms including Zomato, Swiggy, Dotpe. Aggregator orders land straight into your kitchen display (KDS) and billing queue without needing separate tablets."
      },
      {
        "question": "Can I manage multiple outlets across Vadodara from one central dashboard?",
        "answer": "Yes. Recaho's multi-outlet architecture enables restaurant groups and franchises to manage central menus, master recipes, warehouse-to-store transfers, and compare outlet sales performance in real time."
      },
      {
        "question": "How quickly can our restaurant in Vadodara go live with Recaho?",
        "answer": "Most restaurants in Vadodara go live within 24 to 48 hours. Our onboarding team assists with menu setup, inventory cataloguing, staff training, and printer configuration."
      }
    ]
  },
  {
    "slug": "varanasi",
    "legacySlug": "restaurant-management-software-in-varanasi",
    "name": "Varanasi",
    "type": "city",
    "country": "India",
    "countryCode": "IN",
    "region": "Uttar Pradesh",
    "currency": "INR",
    "taxRule": "GST 5% / 18% with E-Invoicing & E-Way Bill",
    "aggregators": [
      "Zomato",
      "Swiggy",
      "Dotpe",
      "Magicpin",
      "Direct QR Online Ordering"
    ],
    "paymentGateways": [
      "ICICI EDC",
      "Pine Labs",
      "Paytm",
      "PhonePe",
      "Razorpay",
      "UPI QR"
    ],
    "title": "Restaurant Management System in Varanasi \u2014 Recaho POS Billing Software",
    "description": "All-in-one restaurant POS and management system in Varanasi. Cloud & offline billing, inventory control, kitchen display system (KDS), online aggregator sync and GST 5% / 18% with E-Invoicing & E-Way Bill.",
    "heroHeading": "Restaurant POS & Management System in Varanasi",
    "heroSubheading": "Run your dining rooms, delivery channels, kitchens and multi-outlet operations in Varanasi with Recaho's unified restaurant operating platform. Fully compliant with GST 5% / 18% with E-Invoicing & E-Way Bill.",
    "faqs": [
      {
        "question": "Is Recaho fully compliant with restaurant tax regulations in Varanasi?",
        "answer": "Yes. Recaho is pre-configured for Varanasi with GST 5% / 18% with E-Invoicing & E-Way Bill. It automatically computes item-wise taxes, service charges, generates compliant QR receipts, and exports audit-ready tax reports."
      },
      {
        "question": "Can Recaho operate offline if internet goes down in Varanasi?",
        "answer": "Absolutely. Recaho features a hybrid offline billing engine. Your staff can punch orders, print KOTs, and settle customer bills without internet. Once connectivity resumes, all transactions sync automatically to the cloud."
      },
      {
        "question": "Which food delivery aggregators integrate with Recaho in Varanasi?",
        "answer": "In Varanasi, Recaho integrates with leading delivery platforms including Zomato, Swiggy, Dotpe. Aggregator orders land straight into your kitchen display (KDS) and billing queue without needing separate tablets."
      },
      {
        "question": "Can I manage multiple outlets across Varanasi from one central dashboard?",
        "answer": "Yes. Recaho's multi-outlet architecture enables restaurant groups and franchises to manage central menus, master recipes, warehouse-to-store transfers, and compare outlet sales performance in real time."
      },
      {
        "question": "How quickly can our restaurant in Varanasi go live with Recaho?",
        "answer": "Most restaurants in Varanasi go live within 24 to 48 hours. Our onboarding team assists with menu setup, inventory cataloguing, staff training, and printer configuration."
      }
    ]
  },
  {
    "slug": "vasai-virar",
    "legacySlug": "restaurant-management-software-in-vasai-virar",
    "name": "Vasai-Virar",
    "type": "city",
    "country": "India",
    "countryCode": "IN",
    "region": "Maharashtra",
    "currency": "INR",
    "taxRule": "GST 5% / 18% with E-Invoicing & E-Way Bill",
    "aggregators": [
      "Zomato",
      "Swiggy",
      "Dotpe",
      "Magicpin",
      "Direct QR Online Ordering"
    ],
    "paymentGateways": [
      "ICICI EDC",
      "Pine Labs",
      "Paytm",
      "PhonePe",
      "Razorpay",
      "UPI QR"
    ],
    "title": "Restaurant Management System in Vasai-Virar \u2014 Recaho POS Billing Software",
    "description": "All-in-one restaurant POS and management system in Vasai-Virar. Cloud & offline billing, inventory control, kitchen display system (KDS), online aggregator sync and GST 5% / 18% with E-Invoicing & E-Way Bill.",
    "heroHeading": "Restaurant POS & Management System in Vasai-Virar",
    "heroSubheading": "Run your dining rooms, delivery channels, kitchens and multi-outlet operations in Vasai-Virar with Recaho's unified restaurant operating platform. Fully compliant with GST 5% / 18% with E-Invoicing & E-Way Bill.",
    "faqs": [
      {
        "question": "Is Recaho fully compliant with restaurant tax regulations in Vasai-Virar?",
        "answer": "Yes. Recaho is pre-configured for Vasai-Virar with GST 5% / 18% with E-Invoicing & E-Way Bill. It automatically computes item-wise taxes, service charges, generates compliant QR receipts, and exports audit-ready tax reports."
      },
      {
        "question": "Can Recaho operate offline if internet goes down in Vasai-Virar?",
        "answer": "Absolutely. Recaho features a hybrid offline billing engine. Your staff can punch orders, print KOTs, and settle customer bills without internet. Once connectivity resumes, all transactions sync automatically to the cloud."
      },
      {
        "question": "Which food delivery aggregators integrate with Recaho in Vasai-Virar?",
        "answer": "In Vasai-Virar, Recaho integrates with leading delivery platforms including Zomato, Swiggy, Dotpe. Aggregator orders land straight into your kitchen display (KDS) and billing queue without needing separate tablets."
      },
      {
        "question": "Can I manage multiple outlets across Vasai-Virar from one central dashboard?",
        "answer": "Yes. Recaho's multi-outlet architecture enables restaurant groups and franchises to manage central menus, master recipes, warehouse-to-store transfers, and compare outlet sales performance in real time."
      },
      {
        "question": "How quickly can our restaurant in Vasai-Virar go live with Recaho?",
        "answer": "Most restaurants in Vasai-Virar go live within 24 to 48 hours. Our onboarding team assists with menu setup, inventory cataloguing, staff training, and printer configuration."
      }
    ]
  },
  {
    "slug": "visakhapatnam",
    "legacySlug": "restaurant-management-software-in-visakhapatnam",
    "name": "Visakhapatnam",
    "type": "city",
    "country": "India",
    "countryCode": "IN",
    "region": "Andhra Pradesh",
    "currency": "INR",
    "taxRule": "GST 5% / 18% with E-Invoicing & E-Way Bill",
    "aggregators": [
      "Zomato",
      "Swiggy",
      "Dotpe",
      "Magicpin",
      "Direct QR Online Ordering"
    ],
    "paymentGateways": [
      "ICICI EDC",
      "Pine Labs",
      "Paytm",
      "PhonePe",
      "Razorpay",
      "UPI QR"
    ],
    "title": "Restaurant Management System in Visakhapatnam \u2014 Recaho POS Billing Software",
    "description": "All-in-one restaurant POS and management system in Visakhapatnam. Cloud & offline billing, inventory control, kitchen display system (KDS), online aggregator sync and GST 5% / 18% with E-Invoicing & E-Way Bill.",
    "heroHeading": "Restaurant POS & Management System in Visakhapatnam",
    "heroSubheading": "Run your dining rooms, delivery channels, kitchens and multi-outlet operations in Visakhapatnam with Recaho's unified restaurant operating platform. Fully compliant with GST 5% / 18% with E-Invoicing & E-Way Bill.",
    "faqs": [
      {
        "question": "Is Recaho fully compliant with restaurant tax regulations in Visakhapatnam?",
        "answer": "Yes. Recaho is pre-configured for Visakhapatnam with GST 5% / 18% with E-Invoicing & E-Way Bill. It automatically computes item-wise taxes, service charges, generates compliant QR receipts, and exports audit-ready tax reports."
      },
      {
        "question": "Can Recaho operate offline if internet goes down in Visakhapatnam?",
        "answer": "Absolutely. Recaho features a hybrid offline billing engine. Your staff can punch orders, print KOTs, and settle customer bills without internet. Once connectivity resumes, all transactions sync automatically to the cloud."
      },
      {
        "question": "Which food delivery aggregators integrate with Recaho in Visakhapatnam?",
        "answer": "In Visakhapatnam, Recaho integrates with leading delivery platforms including Zomato, Swiggy, Dotpe. Aggregator orders land straight into your kitchen display (KDS) and billing queue without needing separate tablets."
      },
      {
        "question": "Can I manage multiple outlets across Visakhapatnam from one central dashboard?",
        "answer": "Yes. Recaho's multi-outlet architecture enables restaurant groups and franchises to manage central menus, master recipes, warehouse-to-store transfers, and compare outlet sales performance in real time."
      },
      {
        "question": "How quickly can our restaurant in Visakhapatnam go live with Recaho?",
        "answer": "Most restaurants in Visakhapatnam go live within 24 to 48 hours. Our onboarding team assists with menu setup, inventory cataloguing, staff training, and printer configuration."
      }
    ]
  },
  {
    "slug": "ahmednagar",
    "legacySlug": "restaurant-management-software-in-ahmednagar",
    "name": "Ahmednagar",
    "type": "city",
    "country": "India",
    "countryCode": "IN",
    "region": "Maharashtra",
    "currency": "INR",
    "taxRule": "GST 5% / 18% with E-Invoicing & E-Way Bill",
    "aggregators": [
      "Zomato",
      "Swiggy",
      "Dotpe",
      "Magicpin",
      "Direct QR Online Ordering"
    ],
    "paymentGateways": [
      "ICICI EDC",
      "Pine Labs",
      "Paytm",
      "PhonePe",
      "Razorpay",
      "UPI QR"
    ],
    "title": "Restaurant Management System in Ahmednagar \u2014 Recaho POS Billing Software",
    "description": "All-in-one restaurant POS and management system in Ahmednagar. Cloud & offline billing, inventory control, kitchen display system (KDS), online aggregator sync and GST 5% / 18% with E-Invoicing & E-Way Bill.",
    "heroHeading": "Restaurant POS & Management System in Ahmednagar",
    "heroSubheading": "Run your dining rooms, delivery channels, kitchens and multi-outlet operations in Ahmednagar with Recaho's unified restaurant operating platform. Fully compliant with GST 5% / 18% with E-Invoicing & E-Way Bill.",
    "faqs": [
      {
        "question": "Is Recaho fully compliant with restaurant tax regulations in Ahmednagar?",
        "answer": "Yes. Recaho is pre-configured for Ahmednagar with GST 5% / 18% with E-Invoicing & E-Way Bill. It automatically computes item-wise taxes, service charges, generates compliant QR receipts, and exports audit-ready tax reports."
      },
      {
        "question": "Can Recaho operate offline if internet goes down in Ahmednagar?",
        "answer": "Absolutely. Recaho features a hybrid offline billing engine. Your staff can punch orders, print KOTs, and settle customer bills without internet. Once connectivity resumes, all transactions sync automatically to the cloud."
      },
      {
        "question": "Which food delivery aggregators integrate with Recaho in Ahmednagar?",
        "answer": "In Ahmednagar, Recaho integrates with leading delivery platforms including Zomato, Swiggy, Dotpe. Aggregator orders land straight into your kitchen display (KDS) and billing queue without needing separate tablets."
      },
      {
        "question": "Can I manage multiple outlets across Ahmednagar from one central dashboard?",
        "answer": "Yes. Recaho's multi-outlet architecture enables restaurant groups and franchises to manage central menus, master recipes, warehouse-to-store transfers, and compare outlet sales performance in real time."
      },
      {
        "question": "How quickly can our restaurant in Ahmednagar go live with Recaho?",
        "answer": "Most restaurants in Ahmednagar go live within 24 to 48 hours. Our onboarding team assists with menu setup, inventory cataloguing, staff training, and printer configuration."
      }
    ]
  },
  {
    "slug": "aligarh",
    "legacySlug": "restaurant-management-software-in-aligarh",
    "name": "Aligarh",
    "type": "city",
    "country": "India",
    "countryCode": "IN",
    "region": "Uttar Pradesh",
    "currency": "INR",
    "taxRule": "GST 5% / 18% with E-Invoicing & E-Way Bill",
    "aggregators": [
      "Zomato",
      "Swiggy",
      "Dotpe",
      "Magicpin",
      "Direct QR Online Ordering"
    ],
    "paymentGateways": [
      "ICICI EDC",
      "Pine Labs",
      "Paytm",
      "PhonePe",
      "Razorpay",
      "UPI QR"
    ],
    "title": "Restaurant Management System in Aligarh \u2014 Recaho POS Billing Software",
    "description": "All-in-one restaurant POS and management system in Aligarh. Cloud & offline billing, inventory control, kitchen display system (KDS), online aggregator sync and GST 5% / 18% with E-Invoicing & E-Way Bill.",
    "heroHeading": "Restaurant POS & Management System in Aligarh",
    "heroSubheading": "Run your dining rooms, delivery channels, kitchens and multi-outlet operations in Aligarh with Recaho's unified restaurant operating platform. Fully compliant with GST 5% / 18% with E-Invoicing & E-Way Bill.",
    "faqs": [
      {
        "question": "Is Recaho fully compliant with restaurant tax regulations in Aligarh?",
        "answer": "Yes. Recaho is pre-configured for Aligarh with GST 5% / 18% with E-Invoicing & E-Way Bill. It automatically computes item-wise taxes, service charges, generates compliant QR receipts, and exports audit-ready tax reports."
      },
      {
        "question": "Can Recaho operate offline if internet goes down in Aligarh?",
        "answer": "Absolutely. Recaho features a hybrid offline billing engine. Your staff can punch orders, print KOTs, and settle customer bills without internet. Once connectivity resumes, all transactions sync automatically to the cloud."
      },
      {
        "question": "Which food delivery aggregators integrate with Recaho in Aligarh?",
        "answer": "In Aligarh, Recaho integrates with leading delivery platforms including Zomato, Swiggy, Dotpe. Aggregator orders land straight into your kitchen display (KDS) and billing queue without needing separate tablets."
      },
      {
        "question": "Can I manage multiple outlets across Aligarh from one central dashboard?",
        "answer": "Yes. Recaho's multi-outlet architecture enables restaurant groups and franchises to manage central menus, master recipes, warehouse-to-store transfers, and compare outlet sales performance in real time."
      },
      {
        "question": "How quickly can our restaurant in Aligarh go live with Recaho?",
        "answer": "Most restaurants in Aligarh go live within 24 to 48 hours. Our onboarding team assists with menu setup, inventory cataloguing, staff training, and printer configuration."
      }
    ]
  },
  {
    "slug": "ambala",
    "legacySlug": "restaurant-management-software-in-ambala",
    "name": "Ambala",
    "type": "city",
    "country": "India",
    "countryCode": "IN",
    "region": "Haryana",
    "currency": "INR",
    "taxRule": "GST 5% / 18% with E-Invoicing & E-Way Bill",
    "aggregators": [
      "Zomato",
      "Swiggy",
      "Dotpe",
      "Magicpin",
      "Direct QR Online Ordering"
    ],
    "paymentGateways": [
      "ICICI EDC",
      "Pine Labs",
      "Paytm",
      "PhonePe",
      "Razorpay",
      "UPI QR"
    ],
    "title": "Restaurant Management System in Ambala \u2014 Recaho POS Billing Software",
    "description": "All-in-one restaurant POS and management system in Ambala. Cloud & offline billing, inventory control, kitchen display system (KDS), online aggregator sync and GST 5% / 18% with E-Invoicing & E-Way Bill.",
    "heroHeading": "Restaurant POS & Management System in Ambala",
    "heroSubheading": "Run your dining rooms, delivery channels, kitchens and multi-outlet operations in Ambala with Recaho's unified restaurant operating platform. Fully compliant with GST 5% / 18% with E-Invoicing & E-Way Bill.",
    "faqs": [
      {
        "question": "Is Recaho fully compliant with restaurant tax regulations in Ambala?",
        "answer": "Yes. Recaho is pre-configured for Ambala with GST 5% / 18% with E-Invoicing & E-Way Bill. It automatically computes item-wise taxes, service charges, generates compliant QR receipts, and exports audit-ready tax reports."
      },
      {
        "question": "Can Recaho operate offline if internet goes down in Ambala?",
        "answer": "Absolutely. Recaho features a hybrid offline billing engine. Your staff can punch orders, print KOTs, and settle customer bills without internet. Once connectivity resumes, all transactions sync automatically to the cloud."
      },
      {
        "question": "Which food delivery aggregators integrate with Recaho in Ambala?",
        "answer": "In Ambala, Recaho integrates with leading delivery platforms including Zomato, Swiggy, Dotpe. Aggregator orders land straight into your kitchen display (KDS) and billing queue without needing separate tablets."
      },
      {
        "question": "Can I manage multiple outlets across Ambala from one central dashboard?",
        "answer": "Yes. Recaho's multi-outlet architecture enables restaurant groups and franchises to manage central menus, master recipes, warehouse-to-store transfers, and compare outlet sales performance in real time."
      },
      {
        "question": "How quickly can our restaurant in Ambala go live with Recaho?",
        "answer": "Most restaurants in Ambala go live within 24 to 48 hours. Our onboarding team assists with menu setup, inventory cataloguing, staff training, and printer configuration."
      }
    ]
  },
  {
    "slug": "bengaluru",
    "legacySlug": "restaurant-management-software-in-bengaluru",
    "name": "Bengaluru",
    "type": "city",
    "country": "India",
    "countryCode": "IN",
    "region": "Karnataka",
    "currency": "INR",
    "taxRule": "GST 5% / 18% with E-Invoicing & E-Way Bill",
    "aggregators": [
      "Zomato",
      "Swiggy",
      "Dotpe",
      "Magicpin",
      "Direct QR Online Ordering"
    ],
    "paymentGateways": [
      "ICICI EDC",
      "Pine Labs",
      "Paytm",
      "PhonePe",
      "Razorpay",
      "UPI QR"
    ],
    "title": "Restaurant Management System in Bengaluru \u2014 Recaho POS Billing Software",
    "description": "All-in-one restaurant POS and management system in Bengaluru. Cloud & offline billing, inventory control, kitchen display system (KDS), online aggregator sync and GST 5% / 18% with E-Invoicing & E-Way Bill.",
    "heroHeading": "Restaurant POS & Management System in Bengaluru",
    "heroSubheading": "Run your dining rooms, delivery channels, kitchens and multi-outlet operations in Bengaluru with Recaho's unified restaurant operating platform. Fully compliant with GST 5% / 18% with E-Invoicing & E-Way Bill.",
    "faqs": [
      {
        "question": "Is Recaho fully compliant with restaurant tax regulations in Bengaluru?",
        "answer": "Yes. Recaho is pre-configured for Bengaluru with GST 5% / 18% with E-Invoicing & E-Way Bill. It automatically computes item-wise taxes, service charges, generates compliant QR receipts, and exports audit-ready tax reports."
      },
      {
        "question": "Can Recaho operate offline if internet goes down in Bengaluru?",
        "answer": "Absolutely. Recaho features a hybrid offline billing engine. Your staff can punch orders, print KOTs, and settle customer bills without internet. Once connectivity resumes, all transactions sync automatically to the cloud."
      },
      {
        "question": "Which food delivery aggregators integrate with Recaho in Bengaluru?",
        "answer": "In Bengaluru, Recaho integrates with leading delivery platforms including Zomato, Swiggy, Dotpe. Aggregator orders land straight into your kitchen display (KDS) and billing queue without needing separate tablets."
      },
      {
        "question": "Can I manage multiple outlets across Bengaluru from one central dashboard?",
        "answer": "Yes. Recaho's multi-outlet architecture enables restaurant groups and franchises to manage central menus, master recipes, warehouse-to-store transfers, and compare outlet sales performance in real time."
      },
      {
        "question": "How quickly can our restaurant in Bengaluru go live with Recaho?",
        "answer": "Most restaurants in Bengaluru go live within 24 to 48 hours. Our onboarding team assists with menu setup, inventory cataloguing, staff training, and printer configuration."
      }
    ]
  },
  {
    "slug": "candolim",
    "legacySlug": "restaurant-management-software-in-candolim",
    "name": "Candolim (Goa)",
    "type": "city",
    "country": "India",
    "countryCode": "IN",
    "region": "Goa",
    "currency": "INR",
    "taxRule": "GST 5% / 18% with E-Invoicing & E-Way Bill",
    "aggregators": [
      "Zomato",
      "Swiggy",
      "Dotpe",
      "Magicpin",
      "Direct QR Online Ordering"
    ],
    "paymentGateways": [
      "ICICI EDC",
      "Pine Labs",
      "Paytm",
      "PhonePe",
      "Razorpay",
      "UPI QR"
    ],
    "title": "Restaurant Management System in Candolim \u2014 Recaho POS Billing Software",
    "description": "All-in-one restaurant POS and management system in Candolim (Goa). Cloud & offline billing, inventory control, kitchen display system (KDS), online aggregator sync and GST 5% / 18% with E-Invoicing & E-Way Bill.",
    "heroHeading": "Restaurant POS & Management System in Candolim (Goa)",
    "heroSubheading": "Run your dining rooms, delivery channels, kitchens and multi-outlet operations in Candolim (Goa) with Recaho's unified restaurant operating platform. Fully compliant with GST 5% / 18% with E-Invoicing & E-Way Bill.",
    "faqs": [
      {
        "question": "Is Recaho fully compliant with restaurant tax regulations in Candolim (Goa)?",
        "answer": "Yes. Recaho is pre-configured for Candolim (Goa) with GST 5% / 18% with E-Invoicing & E-Way Bill. It automatically computes item-wise taxes, service charges, generates compliant QR receipts, and exports audit-ready tax reports."
      },
      {
        "question": "Can Recaho operate offline if internet goes down in Candolim (Goa)?",
        "answer": "Absolutely. Recaho features a hybrid offline billing engine. Your staff can punch orders, print KOTs, and settle customer bills without internet. Once connectivity resumes, all transactions sync automatically to the cloud."
      },
      {
        "question": "Which food delivery aggregators integrate with Recaho in Candolim (Goa)?",
        "answer": "In Candolim (Goa), Recaho integrates with leading delivery platforms including Zomato, Swiggy, Dotpe. Aggregator orders land straight into your kitchen display (KDS) and billing queue without needing separate tablets."
      },
      {
        "question": "Can I manage multiple outlets across Candolim (Goa) from one central dashboard?",
        "answer": "Yes. Recaho's multi-outlet architecture enables restaurant groups and franchises to manage central menus, master recipes, warehouse-to-store transfers, and compare outlet sales performance in real time."
      },
      {
        "question": "How quickly can our restaurant in Candolim (Goa) go live with Recaho?",
        "answer": "Most restaurants in Candolim (Goa) go live within 24 to 48 hours. Our onboarding team assists with menu setup, inventory cataloguing, staff training, and printer configuration."
      }
    ]
  },
  {
    "slug": "fiji",
    "legacySlug": "restaurant-management-software-in-fiji",
    "name": "Fiji",
    "type": "country",
    "country": "Fiji",
    "countryCode": "FJ",
    "region": "Fiji",
    "currency": "FJD",
    "taxRule": "FRCS VAT 15%",
    "aggregators": [
      "Local Delivery Aggregators"
    ],
    "paymentGateways": [
      "Apple Pay",
      "Google Pay",
      "Visa / Mastercard",
      "Local QR Wallets"
    ],
    "title": "Restaurant Management System in Fiji \u2014 Recaho POS Billing Software",
    "description": "All-in-one restaurant POS and management system in Fiji. Cloud & offline billing, inventory control, kitchen display system (KDS), online aggregator sync and FRCS VAT 15%.",
    "heroHeading": "Restaurant POS & Management System in Fiji",
    "heroSubheading": "Run your dining rooms, delivery channels, kitchens and multi-outlet operations in Fiji with Recaho's unified restaurant operating platform. Fully compliant with FRCS VAT 15%.",
    "faqs": [
      {
        "question": "Is Recaho fully compliant with restaurant tax regulations in Fiji?",
        "answer": "Yes. Recaho is pre-configured for Fiji with FRCS VAT 15%. It automatically computes item-wise taxes, service charges, generates compliant QR receipts, and exports audit-ready tax reports."
      },
      {
        "question": "Can Recaho operate offline if internet goes down in Fiji?",
        "answer": "Absolutely. Recaho features a hybrid offline billing engine. Your staff can punch orders, print KOTs, and settle customer bills without internet. Once connectivity resumes, all transactions sync automatically to the cloud."
      },
      {
        "question": "Which food delivery aggregators integrate with Recaho in Fiji?",
        "answer": "In Fiji, Recaho integrates with leading delivery platforms including Local Delivery Aggregators. Aggregator orders land straight into your kitchen display (KDS) and billing queue without needing separate tablets."
      },
      {
        "question": "Can I manage multiple outlets across Fiji from one central dashboard?",
        "answer": "Yes. Recaho's multi-outlet architecture enables restaurant groups and franchises to manage central menus, master recipes, warehouse-to-store transfers, and compare outlet sales performance in real time."
      },
      {
        "question": "How quickly can our restaurant in Fiji go live with Recaho?",
        "answer": "Most restaurants in Fiji go live within 24 to 48 hours. Our onboarding team assists with menu setup, inventory cataloguing, staff training, and printer configuration."
      }
    ]
  },
  {
    "slug": "jammu",
    "legacySlug": "restaurant-management-software-in-jammu",
    "name": "Jammu",
    "type": "city",
    "country": "India",
    "countryCode": "IN",
    "region": "Jammu & Kashmir",
    "currency": "INR",
    "taxRule": "GST 5% / 18% with E-Invoicing & E-Way Bill",
    "aggregators": [
      "Zomato",
      "Swiggy",
      "Dotpe",
      "Magicpin",
      "Direct QR Online Ordering"
    ],
    "paymentGateways": [
      "ICICI EDC",
      "Pine Labs",
      "Paytm",
      "PhonePe",
      "Razorpay",
      "UPI QR"
    ],
    "title": "Restaurant Management System in Jammu \u2014 Recaho POS Billing Software",
    "description": "All-in-one restaurant POS and management system in Jammu. Cloud & offline billing, inventory control, kitchen display system (KDS), online aggregator sync and GST 5% / 18% with E-Invoicing & E-Way Bill.",
    "heroHeading": "Restaurant POS & Management System in Jammu",
    "heroSubheading": "Run your dining rooms, delivery channels, kitchens and multi-outlet operations in Jammu with Recaho's unified restaurant operating platform. Fully compliant with GST 5% / 18% with E-Invoicing & E-Way Bill.",
    "faqs": [
      {
        "question": "Is Recaho fully compliant with restaurant tax regulations in Jammu?",
        "answer": "Yes. Recaho is pre-configured for Jammu with GST 5% / 18% with E-Invoicing & E-Way Bill. It automatically computes item-wise taxes, service charges, generates compliant QR receipts, and exports audit-ready tax reports."
      },
      {
        "question": "Can Recaho operate offline if internet goes down in Jammu?",
        "answer": "Absolutely. Recaho features a hybrid offline billing engine. Your staff can punch orders, print KOTs, and settle customer bills without internet. Once connectivity resumes, all transactions sync automatically to the cloud."
      },
      {
        "question": "Which food delivery aggregators integrate with Recaho in Jammu?",
        "answer": "In Jammu, Recaho integrates with leading delivery platforms including Zomato, Swiggy, Dotpe. Aggregator orders land straight into your kitchen display (KDS) and billing queue without needing separate tablets."
      },
      {
        "question": "Can I manage multiple outlets across Jammu from one central dashboard?",
        "answer": "Yes. Recaho's multi-outlet architecture enables restaurant groups and franchises to manage central menus, master recipes, warehouse-to-store transfers, and compare outlet sales performance in real time."
      },
      {
        "question": "How quickly can our restaurant in Jammu go live with Recaho?",
        "answer": "Most restaurants in Jammu go live within 24 to 48 hours. Our onboarding team assists with menu setup, inventory cataloguing, staff training, and printer configuration."
      }
    ]
  },
  {
    "slug": "karimnagar",
    "legacySlug": "restaurant-management-software-in-karimnagar",
    "name": "Karimnagar",
    "type": "city",
    "country": "India",
    "countryCode": "IN",
    "region": "Telangana",
    "currency": "INR",
    "taxRule": "GST 5% / 18% with E-Invoicing & E-Way Bill",
    "aggregators": [
      "Zomato",
      "Swiggy",
      "Dotpe",
      "Magicpin",
      "Direct QR Online Ordering"
    ],
    "paymentGateways": [
      "ICICI EDC",
      "Pine Labs",
      "Paytm",
      "PhonePe",
      "Razorpay",
      "UPI QR"
    ],
    "title": "Restaurant Management System in Karimnagar \u2014 Recaho POS Billing Software",
    "description": "All-in-one restaurant POS and management system in Karimnagar. Cloud & offline billing, inventory control, kitchen display system (KDS), online aggregator sync and GST 5% / 18% with E-Invoicing & E-Way Bill.",
    "heroHeading": "Restaurant POS & Management System in Karimnagar",
    "heroSubheading": "Run your dining rooms, delivery channels, kitchens and multi-outlet operations in Karimnagar with Recaho's unified restaurant operating platform. Fully compliant with GST 5% / 18% with E-Invoicing & E-Way Bill.",
    "faqs": [
      {
        "question": "Is Recaho fully compliant with restaurant tax regulations in Karimnagar?",
        "answer": "Yes. Recaho is pre-configured for Karimnagar with GST 5% / 18% with E-Invoicing & E-Way Bill. It automatically computes item-wise taxes, service charges, generates compliant QR receipts, and exports audit-ready tax reports."
      },
      {
        "question": "Can Recaho operate offline if internet goes down in Karimnagar?",
        "answer": "Absolutely. Recaho features a hybrid offline billing engine. Your staff can punch orders, print KOTs, and settle customer bills without internet. Once connectivity resumes, all transactions sync automatically to the cloud."
      },
      {
        "question": "Which food delivery aggregators integrate with Recaho in Karimnagar?",
        "answer": "In Karimnagar, Recaho integrates with leading delivery platforms including Zomato, Swiggy, Dotpe. Aggregator orders land straight into your kitchen display (KDS) and billing queue without needing separate tablets."
      },
      {
        "question": "Can I manage multiple outlets across Karimnagar from one central dashboard?",
        "answer": "Yes. Recaho's multi-outlet architecture enables restaurant groups and franchises to manage central menus, master recipes, warehouse-to-store transfers, and compare outlet sales performance in real time."
      },
      {
        "question": "How quickly can our restaurant in Karimnagar go live with Recaho?",
        "answer": "Most restaurants in Karimnagar go live within 24 to 48 hours. Our onboarding team assists with menu setup, inventory cataloguing, staff training, and printer configuration."
      }
    ]
  },
  {
    "slug": "malta",
    "legacySlug": "restaurant-management-software-in-malta",
    "name": "Malta",
    "type": "country",
    "country": "Malta",
    "countryCode": "MT",
    "region": "Malta",
    "currency": "EUR",
    "taxRule": "CFR VAT 18% / 7%",
    "aggregators": [
      "Local Delivery Aggregators"
    ],
    "paymentGateways": [
      "Apple Pay",
      "Google Pay",
      "Visa / Mastercard",
      "Local QR Wallets"
    ],
    "title": "Restaurant Management System in Malta \u2014 Recaho POS Billing Software",
    "description": "All-in-one restaurant POS and management system in Malta. Cloud & offline billing, inventory control, kitchen display system (KDS), online aggregator sync and CFR VAT 18% / 7%.",
    "heroHeading": "Restaurant POS & Management System in Malta",
    "heroSubheading": "Run your dining rooms, delivery channels, kitchens and multi-outlet operations in Malta with Recaho's unified restaurant operating platform. Fully compliant with CFR VAT 18% / 7%.",
    "faqs": [
      {
        "question": "Is Recaho fully compliant with restaurant tax regulations in Malta?",
        "answer": "Yes. Recaho is pre-configured for Malta with CFR VAT 18% / 7%. It automatically computes item-wise taxes, service charges, generates compliant QR receipts, and exports audit-ready tax reports."
      },
      {
        "question": "Can Recaho operate offline if internet goes down in Malta?",
        "answer": "Absolutely. Recaho features a hybrid offline billing engine. Your staff can punch orders, print KOTs, and settle customer bills without internet. Once connectivity resumes, all transactions sync automatically to the cloud."
      },
      {
        "question": "Which food delivery aggregators integrate with Recaho in Malta?",
        "answer": "In Malta, Recaho integrates with leading delivery platforms including Local Delivery Aggregators. Aggregator orders land straight into your kitchen display (KDS) and billing queue without needing separate tablets."
      },
      {
        "question": "Can I manage multiple outlets across Malta from one central dashboard?",
        "answer": "Yes. Recaho's multi-outlet architecture enables restaurant groups and franchises to manage central menus, master recipes, warehouse-to-store transfers, and compare outlet sales performance in real time."
      },
      {
        "question": "How quickly can our restaurant in Malta go live with Recaho?",
        "answer": "Most restaurants in Malta go live within 24 to 48 hours. Our onboarding team assists with menu setup, inventory cataloguing, staff training, and printer configuration."
      }
    ]
  },
  {
    "slug": "neemuch",
    "legacySlug": "restaurant-management-software-in-neemuch",
    "name": "Neemuch",
    "type": "city",
    "country": "India",
    "countryCode": "IN",
    "region": "Madhya Pradesh",
    "currency": "INR",
    "taxRule": "GST 5% / 18% with E-Invoicing & E-Way Bill",
    "aggregators": [
      "Zomato",
      "Swiggy",
      "Dotpe",
      "Magicpin",
      "Direct QR Online Ordering"
    ],
    "paymentGateways": [
      "ICICI EDC",
      "Pine Labs",
      "Paytm",
      "PhonePe",
      "Razorpay",
      "UPI QR"
    ],
    "title": "Restaurant Management System in Neemuch \u2014 Recaho POS Billing Software",
    "description": "All-in-one restaurant POS and management system in Neemuch. Cloud & offline billing, inventory control, kitchen display system (KDS), online aggregator sync and GST 5% / 18% with E-Invoicing & E-Way Bill.",
    "heroHeading": "Restaurant POS & Management System in Neemuch",
    "heroSubheading": "Run your dining rooms, delivery channels, kitchens and multi-outlet operations in Neemuch with Recaho's unified restaurant operating platform. Fully compliant with GST 5% / 18% with E-Invoicing & E-Way Bill.",
    "faqs": [
      {
        "question": "Is Recaho fully compliant with restaurant tax regulations in Neemuch?",
        "answer": "Yes. Recaho is pre-configured for Neemuch with GST 5% / 18% with E-Invoicing & E-Way Bill. It automatically computes item-wise taxes, service charges, generates compliant QR receipts, and exports audit-ready tax reports."
      },
      {
        "question": "Can Recaho operate offline if internet goes down in Neemuch?",
        "answer": "Absolutely. Recaho features a hybrid offline billing engine. Your staff can punch orders, print KOTs, and settle customer bills without internet. Once connectivity resumes, all transactions sync automatically to the cloud."
      },
      {
        "question": "Which food delivery aggregators integrate with Recaho in Neemuch?",
        "answer": "In Neemuch, Recaho integrates with leading delivery platforms including Zomato, Swiggy, Dotpe. Aggregator orders land straight into your kitchen display (KDS) and billing queue without needing separate tablets."
      },
      {
        "question": "Can I manage multiple outlets across Neemuch from one central dashboard?",
        "answer": "Yes. Recaho's multi-outlet architecture enables restaurant groups and franchises to manage central menus, master recipes, warehouse-to-store transfers, and compare outlet sales performance in real time."
      },
      {
        "question": "How quickly can our restaurant in Neemuch go live with Recaho?",
        "answer": "Most restaurants in Neemuch go live within 24 to 48 hours. Our onboarding team assists with menu setup, inventory cataloguing, staff training, and printer configuration."
      }
    ]
  },
  {
    "slug": "new-zealand",
    "legacySlug": "restaurant-management-software-in-new-zealand",
    "name": "New Zealand",
    "type": "country",
    "country": "New Zealand",
    "countryCode": "NZ",
    "region": "New Zealand",
    "currency": "NZD",
    "taxRule": "IRD GST 15%",
    "aggregators": [
      "Deliveroo",
      "Uber Eats",
      "Just Eat"
    ],
    "paymentGateways": [
      "Apple Pay",
      "Google Pay",
      "Visa / Mastercard",
      "Local QR Wallets"
    ],
    "title": "Restaurant Management & POS Software in New Zealand | Recaho",
    "description": "All-in-one restaurant POS and management system in New Zealand. Cloud & offline billing, inventory control, kitchen display system (KDS), online aggregator sync and IRD GST 15%.",
    "heroHeading": "Restaurant POS & Management System in New Zealand",
    "heroSubheading": "Run your dining rooms, delivery channels, kitchens and multi-outlet operations in New Zealand with Recaho's unified restaurant operating platform. Fully compliant with IRD GST 15%.",
    "faqs": [
      {
        "question": "Is Recaho fully compliant with restaurant tax regulations in New Zealand?",
        "answer": "Yes. Recaho is pre-configured for New Zealand with IRD GST 15%. It automatically computes item-wise taxes, service charges, generates compliant QR receipts, and exports audit-ready tax reports."
      },
      {
        "question": "Can Recaho operate offline if internet goes down in New Zealand?",
        "answer": "Absolutely. Recaho features a hybrid offline billing engine. Your staff can punch orders, print KOTs, and settle customer bills without internet. Once connectivity resumes, all transactions sync automatically to the cloud."
      },
      {
        "question": "Which food delivery aggregators integrate with Recaho in New Zealand?",
        "answer": "In New Zealand, Recaho integrates with leading delivery platforms including Deliveroo, Uber Eats, Just Eat. Aggregator orders land straight into your kitchen display (KDS) and billing queue without needing separate tablets."
      },
      {
        "question": "Can I manage multiple outlets across New Zealand from one central dashboard?",
        "answer": "Yes. Recaho's multi-outlet architecture enables restaurant groups and franchises to manage central menus, master recipes, warehouse-to-store transfers, and compare outlet sales performance in real time."
      },
      {
        "question": "How quickly can our restaurant in New Zealand go live with Recaho?",
        "answer": "Most restaurants in New Zealand go live within 24 to 48 hours. Our onboarding team assists with menu setup, inventory cataloguing, staff training, and printer configuration."
      }
    ]
  },
  {
    "slug": "ranchi",
    "legacySlug": "restaurant-management-software-in-ranchi",
    "name": "Ranchi",
    "type": "city",
    "country": "India",
    "countryCode": "IN",
    "region": "Jharkhand",
    "currency": "INR",
    "taxRule": "GST 5% / 18% with E-Invoicing & E-Way Bill",
    "aggregators": [
      "Zomato",
      "Swiggy",
      "Dotpe",
      "Magicpin",
      "Direct QR Online Ordering"
    ],
    "paymentGateways": [
      "ICICI EDC",
      "Pine Labs",
      "Paytm",
      "PhonePe",
      "Razorpay",
      "UPI QR"
    ],
    "title": "Restaurant Management System in Ranchi \u2014 Recaho POS Billing Software",
    "description": "All-in-one restaurant POS and management system in Ranchi. Cloud & offline billing, inventory control, kitchen display system (KDS), online aggregator sync and GST 5% / 18% with E-Invoicing & E-Way Bill.",
    "heroHeading": "Restaurant POS & Management System in Ranchi",
    "heroSubheading": "Run your dining rooms, delivery channels, kitchens and multi-outlet operations in Ranchi with Recaho's unified restaurant operating platform. Fully compliant with GST 5% / 18% with E-Invoicing & E-Way Bill.",
    "faqs": [
      {
        "question": "Is Recaho fully compliant with restaurant tax regulations in Ranchi?",
        "answer": "Yes. Recaho is pre-configured for Ranchi with GST 5% / 18% with E-Invoicing & E-Way Bill. It automatically computes item-wise taxes, service charges, generates compliant QR receipts, and exports audit-ready tax reports."
      },
      {
        "question": "Can Recaho operate offline if internet goes down in Ranchi?",
        "answer": "Absolutely. Recaho features a hybrid offline billing engine. Your staff can punch orders, print KOTs, and settle customer bills without internet. Once connectivity resumes, all transactions sync automatically to the cloud."
      },
      {
        "question": "Which food delivery aggregators integrate with Recaho in Ranchi?",
        "answer": "In Ranchi, Recaho integrates with leading delivery platforms including Zomato, Swiggy, Dotpe. Aggregator orders land straight into your kitchen display (KDS) and billing queue without needing separate tablets."
      },
      {
        "question": "Can I manage multiple outlets across Ranchi from one central dashboard?",
        "answer": "Yes. Recaho's multi-outlet architecture enables restaurant groups and franchises to manage central menus, master recipes, warehouse-to-store transfers, and compare outlet sales performance in real time."
      },
      {
        "question": "How quickly can our restaurant in Ranchi go live with Recaho?",
        "answer": "Most restaurants in Ranchi go live within 24 to 48 hours. Our onboarding team assists with menu setup, inventory cataloguing, staff training, and printer configuration."
      }
    ]
  },
  {
    "slug": "rangareddy",
    "legacySlug": "restaurant-management-software-in-rangareddy",
    "name": "Rangareddy",
    "type": "city",
    "country": "India",
    "countryCode": "IN",
    "region": "Telangana",
    "currency": "INR",
    "taxRule": "GST 5% / 18% with E-Invoicing & E-Way Bill",
    "aggregators": [
      "Zomato",
      "Swiggy",
      "Dotpe",
      "Magicpin",
      "Direct QR Online Ordering"
    ],
    "paymentGateways": [
      "ICICI EDC",
      "Pine Labs",
      "Paytm",
      "PhonePe",
      "Razorpay",
      "UPI QR"
    ],
    "title": "Restaurant Management System in Rangareddy \u2014 Recaho POS Billing Software",
    "description": "All-in-one restaurant POS and management system in Rangareddy. Cloud & offline billing, inventory control, kitchen display system (KDS), online aggregator sync and GST 5% / 18% with E-Invoicing & E-Way Bill.",
    "heroHeading": "Restaurant POS & Management System in Rangareddy",
    "heroSubheading": "Run your dining rooms, delivery channels, kitchens and multi-outlet operations in Rangareddy with Recaho's unified restaurant operating platform. Fully compliant with GST 5% / 18% with E-Invoicing & E-Way Bill.",
    "faqs": [
      {
        "question": "Is Recaho fully compliant with restaurant tax regulations in Rangareddy?",
        "answer": "Yes. Recaho is pre-configured for Rangareddy with GST 5% / 18% with E-Invoicing & E-Way Bill. It automatically computes item-wise taxes, service charges, generates compliant QR receipts, and exports audit-ready tax reports."
      },
      {
        "question": "Can Recaho operate offline if internet goes down in Rangareddy?",
        "answer": "Absolutely. Recaho features a hybrid offline billing engine. Your staff can punch orders, print KOTs, and settle customer bills without internet. Once connectivity resumes, all transactions sync automatically to the cloud."
      },
      {
        "question": "Which food delivery aggregators integrate with Recaho in Rangareddy?",
        "answer": "In Rangareddy, Recaho integrates with leading delivery platforms including Zomato, Swiggy, Dotpe. Aggregator orders land straight into your kitchen display (KDS) and billing queue without needing separate tablets."
      },
      {
        "question": "Can I manage multiple outlets across Rangareddy from one central dashboard?",
        "answer": "Yes. Recaho's multi-outlet architecture enables restaurant groups and franchises to manage central menus, master recipes, warehouse-to-store transfers, and compare outlet sales performance in real time."
      },
      {
        "question": "How quickly can our restaurant in Rangareddy go live with Recaho?",
        "answer": "Most restaurants in Rangareddy go live within 24 to 48 hours. Our onboarding team assists with menu setup, inventory cataloguing, staff training, and printer configuration."
      }
    ]
  },
  {
    "slug": "ujjain",
    "legacySlug": "restaurant-management-software-in-ujjain",
    "name": "Ujjain",
    "type": "city",
    "country": "India",
    "countryCode": "IN",
    "region": "Madhya Pradesh",
    "currency": "INR",
    "taxRule": "GST 5% / 18% with E-Invoicing & E-Way Bill",
    "aggregators": [
      "Zomato",
      "Swiggy",
      "Dotpe",
      "Magicpin",
      "Direct QR Online Ordering"
    ],
    "paymentGateways": [
      "ICICI EDC",
      "Pine Labs",
      "Paytm",
      "PhonePe",
      "Razorpay",
      "UPI QR"
    ],
    "title": "Restaurant Management System in Ujjain \u2014 Recaho POS Billing Software",
    "description": "All-in-one restaurant POS and management system in Ujjain. Cloud & offline billing, inventory control, kitchen display system (KDS), online aggregator sync and GST 5% / 18% with E-Invoicing & E-Way Bill.",
    "heroHeading": "Restaurant POS & Management System in Ujjain",
    "heroSubheading": "Run your dining rooms, delivery channels, kitchens and multi-outlet operations in Ujjain with Recaho's unified restaurant operating platform. Fully compliant with GST 5% / 18% with E-Invoicing & E-Way Bill.",
    "faqs": [
      {
        "question": "Is Recaho fully compliant with restaurant tax regulations in Ujjain?",
        "answer": "Yes. Recaho is pre-configured for Ujjain with GST 5% / 18% with E-Invoicing & E-Way Bill. It automatically computes item-wise taxes, service charges, generates compliant QR receipts, and exports audit-ready tax reports."
      },
      {
        "question": "Can Recaho operate offline if internet goes down in Ujjain?",
        "answer": "Absolutely. Recaho features a hybrid offline billing engine. Your staff can punch orders, print KOTs, and settle customer bills without internet. Once connectivity resumes, all transactions sync automatically to the cloud."
      },
      {
        "question": "Which food delivery aggregators integrate with Recaho in Ujjain?",
        "answer": "In Ujjain, Recaho integrates with leading delivery platforms including Zomato, Swiggy, Dotpe. Aggregator orders land straight into your kitchen display (KDS) and billing queue without needing separate tablets."
      },
      {
        "question": "Can I manage multiple outlets across Ujjain from one central dashboard?",
        "answer": "Yes. Recaho's multi-outlet architecture enables restaurant groups and franchises to manage central menus, master recipes, warehouse-to-store transfers, and compare outlet sales performance in real time."
      },
      {
        "question": "How quickly can our restaurant in Ujjain go live with Recaho?",
        "answer": "Most restaurants in Ujjain go live within 24 to 48 hours. Our onboarding team assists with menu setup, inventory cataloguing, staff training, and printer configuration."
      }
    ]
  },
  {
    "slug": "vijaywada",
    "legacySlug": "restaurant-management-software-in-vijaywada",
    "name": "Vijayawada",
    "type": "city",
    "country": "India",
    "countryCode": "IN",
    "region": "Andhra Pradesh",
    "currency": "INR",
    "taxRule": "GST 5% / 18% with E-Invoicing & E-Way Bill",
    "aggregators": [
      "Zomato",
      "Swiggy",
      "Dotpe",
      "Magicpin",
      "Direct QR Online Ordering"
    ],
    "paymentGateways": [
      "ICICI EDC",
      "Pine Labs",
      "Paytm",
      "PhonePe",
      "Razorpay",
      "UPI QR"
    ],
    "title": "Restaurant Management System in Vijaywada \u2014 Recaho POS Billing Software",
    "description": "All-in-one restaurant POS and management system in Vijayawada. Cloud & offline billing, inventory control, kitchen display system (KDS), online aggregator sync and GST 5% / 18% with E-Invoicing & E-Way Bill.",
    "heroHeading": "Restaurant POS & Management System in Vijayawada",
    "heroSubheading": "Run your dining rooms, delivery channels, kitchens and multi-outlet operations in Vijayawada with Recaho's unified restaurant operating platform. Fully compliant with GST 5% / 18% with E-Invoicing & E-Way Bill.",
    "faqs": [
      {
        "question": "Is Recaho fully compliant with restaurant tax regulations in Vijayawada?",
        "answer": "Yes. Recaho is pre-configured for Vijayawada with GST 5% / 18% with E-Invoicing & E-Way Bill. It automatically computes item-wise taxes, service charges, generates compliant QR receipts, and exports audit-ready tax reports."
      },
      {
        "question": "Can Recaho operate offline if internet goes down in Vijayawada?",
        "answer": "Absolutely. Recaho features a hybrid offline billing engine. Your staff can punch orders, print KOTs, and settle customer bills without internet. Once connectivity resumes, all transactions sync automatically to the cloud."
      },
      {
        "question": "Which food delivery aggregators integrate with Recaho in Vijayawada?",
        "answer": "In Vijayawada, Recaho integrates with leading delivery platforms including Zomato, Swiggy, Dotpe. Aggregator orders land straight into your kitchen display (KDS) and billing queue without needing separate tablets."
      },
      {
        "question": "Can I manage multiple outlets across Vijayawada from one central dashboard?",
        "answer": "Yes. Recaho's multi-outlet architecture enables restaurant groups and franchises to manage central menus, master recipes, warehouse-to-store transfers, and compare outlet sales performance in real time."
      },
      {
        "question": "How quickly can our restaurant in Vijayawada go live with Recaho?",
        "answer": "Most restaurants in Vijayawada go live within 24 to 48 hours. Our onboarding team assists with menu setup, inventory cataloguing, staff training, and printer configuration."
      }
    ]
  }
];

export function getLocationBySlug(slug: string): LocationInfo | undefined {
  const normalized = slug.toLowerCase().trim();
  return verifiedLocations.find(
    (l) => l.slug === normalized || l.legacySlug === slug || l.legacySlug === `restaurant-management-software-in-${normalized}`
  );
}

export const countriesList = verifiedLocations.filter((l) => l.type === "country");
export const citiesList = verifiedLocations.filter((l) => l.type === "city");

export function getNearbyLocations(currentSlug: string, limit = 6): LocationInfo[] {
  const current = getLocationBySlug(currentSlug);
  if (!current) return verifiedLocations.slice(0, limit);
  const sameCountry = verifiedLocations.filter((l) => l.slug !== current.slug && l.country === current.country);
  if (sameCountry.length >= limit) return sameCountry.slice(0, limit);
  const otherCountries = verifiedLocations.filter((l) => l.slug !== current.slug && !sameCountry.includes(l));
  return [...sameCountry, ...otherCountries].slice(0, limit);
}

/**
 * "Where We Are Now" directory, copied from the recaho.com footer.
 * Same cities, countries, labels and order as the old site; each entry
 * links to its page under /locations/<slug>.
 */
export const whereWeAreIndia: { label: string; slug: string }[] = [
  { label: "Mumbai", slug: "mumbai" },
  { label: "Delhi", slug: "delhi" },
  { label: "Bengaluru", slug: "bengaluru" },
  { label: "Hyderabad", slug: "hyderabad" },
  { label: "Ahmedabad", slug: "ahmedabad" },
  { label: "Chennai", slug: "chennai" },
  { label: "Kolkata", slug: "kolkata" },
  { label: "Surat", slug: "surat" },
  { label: "Pune", slug: "pune" },
  { label: "Jaipur", slug: "jaipur" },
  { label: "Lucknow", slug: "lucknow" },
  { label: "Kanpur", slug: "kanpur" },
  { label: "Nagpur", slug: "nagpur" },
  { label: "Indore", slug: "indore" },
  { label: "Thane", slug: "thane" },
  { label: "Bhopal", slug: "bhopal" },
  { label: "Visakhapatnam", slug: "visakhapatnam" },
  { label: "Pimpri-Chinchwad", slug: "pimpri-chinchwad" },
  { label: "Patna", slug: "patna" },
  { label: "Vadodara", slug: "vadodara" },
  { label: "Ghaziabad", slug: "ghaziabad" },
  { label: "Ludhiana", slug: "ludhiana" },
  { label: "Agra", slug: "agra" },
  { label: "Nashik", slug: "nashik" },
  { label: "Faridabad", slug: "faridabad" },
  { label: "Meerut", slug: "meerut" },
  { label: "Rajkot", slug: "rajkot" },
  { label: "Kalyan-Dombivli", slug: "kalyan-dombivli" },
  { label: "Vasai-Virar", slug: "vasai-virar" },
  { label: "Varanasi", slug: "varanasi" },
  { label: "Srinagar", slug: "srinagar" },
  { label: "Sambhajinagar", slug: "sambhajinagar" },
  { label: "Dhanbad", slug: "dhanbad" },
  { label: "Amritsar", slug: "amritsar" },
  { label: "Navi Mumbai", slug: "navi-mumbai" },
  { label: "Prayagraj", slug: "prayagraj" },
  { label: "Howrah", slug: "howrah" },
  { label: "Gwalior", slug: "gwalior" },
  { label: "Jabalpur", slug: "jabalpur" },
  { label: "Coimbatore", slug: "coimbatore" },
  { label: "Vijayawada", slug: "vijaywada" },
  { label: "Jodhpur", slug: "jodhpur" },
  { label: "Madurai", slug: "madurai" },
  { label: "Raipur", slug: "raipur" },
  { label: "Kota", slug: "kota" },
  { label: "Guwahati", slug: "guwahati" },
  { label: "Chandigarh", slug: "chandigarh" },
  { label: "Solapur", slug: "solapur" },
  { label: "Hubli-Dharwad", slug: "hubli-dharwad" },
  { label: "Bareilly", slug: "bareilly" },
  { label: "Ujjain", slug: "ujjain" },
  { label: "Ranchi", slug: "ranchi" },
  { label: "Ahmednagar", slug: "ahmednagar" },
  { label: "Rangareddy", slug: "rangareddy" },
  { label: "Candolim", slug: "candolim" },
  { label: "Jammu", slug: "jammu" },
  { label: "Aligarh", slug: "aligarh" },
  { label: "Ambala", slug: "ambala" },
  { label: "Neemuch", slug: "neemuch" },
  { label: "Karimnagar", slug: "karimnagar" },
];

export const whereWeAreGlobal: { label: string; slug: string }[] = [
  { label: "Australia", slug: "australia" },
  { label: "Bahrain", slug: "bahrain" },
  { label: "Kuwait", slug: "kuwait" },
  { label: "Qatar", slug: "qatar" },
  { label: "Maldives", slug: "maldives" },
  { label: "Oman", slug: "oman" },
  { label: "Nepal", slug: "nepal" },
  { label: "Sri Lanka", slug: "sri-lanka" },
  { label: "UK", slug: "uk" },
  { label: "UAE", slug: "uae" },
  { label: "Thailand", slug: "thailand" },
  { label: "Mauritius", slug: "mauritius" },
  { label: "Ghana", slug: "ghana" },
  { label: "South Africa", slug: "south-africa" },
  { label: "Saudi Arabia", slug: "saudi-arabia" },
  { label: "Philippines", slug: "philippines" },
  { label: "Singapore", slug: "singapore" },
  { label: "New Zealand", slug: "new-zealand" },
  { label: "Malta", slug: "malta" },
  { label: "Fiji", slug: "fiji" },
];
