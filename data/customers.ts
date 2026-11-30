/**
 * Recaho Customer Success & Testimonials
 * Extracted from Recaho's verified customer database.
 */

export type BrandCustomer = {
  name: string;
  country: string;
  city: string;
  genre: string;
  type: string;
  caption: string;
  multiOutlet: boolean;
  logo: string;
};

export type CustomerTestimonial = {
  brandName: string;
  brandLogo: string;
  segment: string;
  quote: string;
  ownerName: string;
  ownerRole: string;
};

export type CaseStudy = {
  title: string;
  brand: string;
  format: string;
  outlets: string;
  results: string[];
  quote: string;
  author: string;
  role: string;
};

export const verifiedBrands: BrandCustomer[] = [
  {
    "name": "04 Restro Cafe",
    "country": "India",
    "city": "Aizawl",
    "genre": "Cafe",
    "type": "Cafe",
    "caption": "Popular Multi-Cuisine Eatery",
    "multiOutlet": false,
    "logo": "https://s3.ap-south-1.amazonaws.com/btoc-ecom-prod/03adfc97-bf90-4d11-9f16-356da037e98c/HTMLPage/646ed553-283c-11f1-af36-158cf00aefab/04 Restaurant Cafe.png"
  },
  {
    "name": "BEIT AL FATEH",
    "country": "Oman",
    "city": "Muscat",
    "genre": "Cafe",
    "type": "Cafe",
    "caption": "Popular Multi-Cuisine Eatery",
    "multiOutlet": false,
    "logo": "https://s3.ap-south-1.amazonaws.com/btoc-ecom-prod/a78a56fb-5492-47e0-92ab-4284202c5556/HTMLPage/96fc7a60-a1d9-11f1-8eed-85ca04fe7540/ChatGPT Image Aug 26, 2026, 04_35_06 PM.png"
  },
  {
    "name": "Bluefin Fish Company",
    "country": "Qatar",
    "city": "Doha",
    "genre": "Retail",
    "type": "Retail",
    "caption": "Premium fresh seafood and meat delivery",
    "multiOutlet": false,
    "logo": "https://s3.ap-south-1.amazonaws.com/btoc-ecom-prod/a78a56fb-5492-47e0-92ab-4284202c5556/HTMLPage/1326fd90-a13f-11f1-a4af-1302eb74d8aa/305662590_601452384820829_4480247973361039467_n.jpg"
  },
  {
    "name": "Lamesita Restaurant",
    "country": "Qatar",
    "city": "Doha",
    "genre": "Cafe",
    "type": "Cafe",
    "caption": "Traditional Filipino comfort food, buffet, and caf\u00e9",
    "multiOutlet": false,
    "logo": "https://s3.ap-south-1.amazonaws.com/btoc-ecom-prod/a78a56fb-5492-47e0-92ab-4284202c5556/HTMLPage/bcffac40-a13f-11f1-a4af-1302eb74d8aa/469591806_1179547087504192_6787283843253374723_n.jpg"
  },
  {
    "name": "Anabolic Kitchen",
    "country": "Qatar",
    "city": "Doha",
    "genre": "QSR",
    "type": "QSR",
    "caption": "Popular Fitness-Oriented, Healthy Food",
    "multiOutlet": false,
    "logo": "https://s3.ap-south-1.amazonaws.com/btoc-ecom-prod/a78a56fb-5492-47e0-92ab-4284202c5556/HTMLPage/ec172f30-a13f-11f1-a4af-1302eb74d8aa/618217996_18083151233178274_3875388110347068594_n.jpg"
  },
  {
    "name": "Nellai Karupatti Coffee",
    "country": "Qatar",
    "city": "Doha",
    "genre": "QSR",
    "type": "QSR",
    "caption": "Traditional South Indian cafe & organic jaggery coffee",
    "multiOutlet": false,
    "logo": "https://s3.ap-south-1.amazonaws.com/btoc-ecom-prod/a78a56fb-5492-47e0-92ab-4284202c5556/HTMLPage/8d8a2330-a1e1-11f1-8dd0-7707ca75dd28/589900569_17846703357622941_6763886069690034941_n.jpg"
  },
  {
    "name": "Any Time Burger",
    "country": "Qatar",
    "city": "Doha",
    "genre": "QSR",
    "type": "QSR",
    "caption": "Popular Multi-Cuisine Eatery",
    "multiOutlet": false,
    "logo": "https://s3.ap-south-1.amazonaws.com/btoc-ecom-prod/a78a56fb-5492-47e0-92ab-4284202c5556/HTMLPage/f96e4a50-a1ea-11f1-8dd0-7707ca75dd28/ChatGPT Image Aug 27, 2026, 01_13_16 PM.png"
  },
  {
    "name": "Azuri Bay",
    "country": "Sri Lanka",
    "city": "Galle",
    "genre": "Cafe",
    "type": "Cafe",
    "caption": "Boutique Hotel & Cafe",
    "multiOutlet": false,
    "logo": "https://s3.ap-south-1.amazonaws.com/btoc-ecom-prod/a78a56fb-5492-47e0-92ab-4284202c5556/HTMLPage/bd1e3e40-a1e3-11f1-8dd0-7707ca75dd28/469916505_1524641358236587_1538223570700092079_n.jpg"
  },
  {
    "name": "Darley Road Pub & Restaurant",
    "country": "Sri Lanka",
    "city": "Colombo",
    "genre": "PBCL",
    "type": "PBCL",
    "caption": "Vibrant Colombo pub with food, live music & DJs",
    "multiOutlet": false,
    "logo": "https://s3.ap-south-1.amazonaws.com/btoc-ecom-prod/a78a56fb-5492-47e0-92ab-4284202c5556/HTMLPage/e3168cb0-a1e3-11f1-8dd0-7707ca75dd28/322063436_513980164042976_2822466885775631949_n.jpg"
  },
  {
    "name": "Excel World",
    "country": "Sri Lanka",
    "city": "Galle",
    "genre": "Casual Dine",
    "type": "Casual Dine",
    "caption": "Popular Fitness-Oriented, Healthy Food",
    "multiOutlet": false,
    "logo": "https://s3.ap-south-1.amazonaws.com/btoc-ecom-prod/a78a56fb-5492-47e0-92ab-4284202c5556/HTMLPage/06febfd0-a1e4-11f1-8dd0-7707ca75dd28/322140144_1881765375494176_7593955368495671587_n.jpg"
  },
  {
    "name": "The Brick Lane Coffeehouse",
    "country": "Sri Lanka",
    "city": "Colombo",
    "genre": "Cafe",
    "type": "Cafe",
    "caption": "Cozy caf\u00e9 serving desserts, bakes, and coffee",
    "multiOutlet": false,
    "logo": "https://s3.ap-south-1.amazonaws.com/btoc-ecom-prod/a78a56fb-5492-47e0-92ab-4284202c5556/HTMLPage/1be69df0-a1e4-11f1-8dd0-7707ca75dd28/322134854_560951635544790_2014517773509750650_n.jpg"
  },
  {
    "name": "La Rose de Damas",
    "country": "Mauritius",
    "city": "Ebene",
    "genre": "Casual Dine",
    "type": "Casual Dine",
    "caption": "Authentic Middle Eastern and Arabic cuisine",
    "multiOutlet": false,
    "logo": "https://s3.ap-south-1.amazonaws.com/btoc-ecom-prod/a78a56fb-5492-47e0-92ab-4284202c5556/HTMLPage/e56a7d20-a146-11f1-a4af-1302eb74d8aa/621759455_18087550136121479_8753097734843118303_n.jpg"
  },
  {
    "name": "Exchange Lounge Ltd",
    "country": "Mauritius",
    "city": "Ebene",
    "genre": "Cafe",
    "type": "Cafe",
    "caption": "Cozy local bistro serving authentic French cuisine",
    "multiOutlet": false,
    "logo": "https://s3.ap-south-1.amazonaws.com/btoc-ecom-prod/a78a56fb-5492-47e0-92ab-4284202c5556/HTMLPage/f9fc24f0-a146-11f1-a4af-1302eb74d8aa/770403106_18085490714302522_3732045098887319902_n.jpg"
  },
  {
    "name": "Sangam Taj Restaurant",
    "country": "Mauritius",
    "city": "Louis",
    "genre": "Casual Dine",
    "type": "Casual Dine",
    "caption": "Authentic North Indian restaurant chain",
    "multiOutlet": false,
    "logo": "https://s3.ap-south-1.amazonaws.com/btoc-ecom-prod/a78a56fb-5492-47e0-92ab-4284202c5556/HTMLPage/110164d0-a147-11f1-a4af-1302eb74d8aa/358786812_987234998991959_4318777005095736329_n.jpg"
  },
  {
    "name": "Rooftop Restaurant @ Iconebene",
    "country": "Mauritius",
    "city": "Ebene",
    "genre": "PBCL",
    "type": "PBCL",
    "caption": "Trendy fusion restaurant & rooftop pool lounge",
    "multiOutlet": false,
    "logo": "https://s3.ap-south-1.amazonaws.com/btoc-ecom-prod/a78a56fb-5492-47e0-92ab-4284202c5556/HTMLPage/bd9a1ea0-a1db-11f1-8eed-85ca04fe7540/ChatGPT Image Aug 27, 2026, 11_24_11 AM.png"
  },
  {
    "name": "Sugar Reef",
    "country": "Mauritius",
    "city": "Ebene",
    "genre": "PBCL",
    "type": "PBCL",
    "caption": "Dance & Night Club",
    "multiOutlet": false,
    "logo": "https://s3.ap-south-1.amazonaws.com/btoc-ecom-prod/a78a56fb-5492-47e0-92ab-4284202c5556/HTMLPage/e963fd30-a1db-11f1-8eed-85ca04fe7540/271700715_468143987999118_1089667763215775720_n.jpg"
  },
  {
    "name": "Aayidhia",
    "country": "Sri Lanka",
    "city": "Kandy",
    "genre": "Casual",
    "type": "Casual",
    "caption": "Multi-cuisine family restaurant and bakery",
    "multiOutlet": false,
    "logo": "https://s3.ap-south-1.amazonaws.com/btoc-ecom-prod/a78a56fb-5492-47e0-92ab-4284202c5556/HTMLPage/63faf8c0-a1e9-11f1-8dd0-7707ca75dd28/ChatGPT Image Aug 27, 2026, 01_01_53 PM.png"
  },
  {
    "name": "Village Hotel - Northern Point",
    "country": "Sri Lanka",
    "city": "Valvettithurai",
    "genre": "Casual",
    "type": "Casual",
    "caption": "Multi-cuisine family restaurant and bakery",
    "multiOutlet": false,
    "logo": "https://s3.ap-south-1.amazonaws.com/btoc-ecom-prod/a78a56fb-5492-47e0-92ab-4284202c5556/HTMLPage/9881c790-a1e9-11f1-8dd0-7707ca75dd28/ChatGPT Image Aug 27, 2026, 01_03_21 PM.png"
  },
  {
    "name": "CHIKINN",
    "country": "Sri Lanka",
    "city": "Kandy",
    "genre": "QSR",
    "type": "QSR",
    "caption": "Fried Chicken QSR",
    "multiOutlet": false,
    "logo": "https://s3.ap-south-1.amazonaws.com/btoc-ecom-prod/a78a56fb-5492-47e0-92ab-4284202c5556/HTMLPage/be6c64f0-a1ea-11f1-8dd0-7707ca75dd28/ChatGPT Image Aug 27, 2026, 01_06_17 PM.png"
  },
  {
    "name": "New Gokul Restaurant",
    "country": "Oman",
    "city": "Muscat",
    "genre": "Casual",
    "type": "Casual",
    "caption": "Vegetarian multi-cuisine Indian restaurant and caterer",
    "multiOutlet": false,
    "logo": "https://s3.ap-south-1.amazonaws.com/btoc-ecom-prod/a78a56fb-5492-47e0-92ab-4284202c5556/HTMLPage/b0776570-a1ea-11f1-8dd0-7707ca75dd28/ChatGPT Image Aug 27, 2026, 01_11_10 PM.png"
  },
  {
    "name": "11 Flowers Rooftop",
    "country": "India",
    "city": "Vrindavan",
    "genre": "Cafe",
    "type": "Cafe",
    "caption": "Pure Veg Rooftop Cafe",
    "multiOutlet": false,
    "logo": "https://s3.ap-south-1.amazonaws.com/btoc-ecom-prod/03adfc97-bf90-4d11-9f16-356da037e98c/HTMLPage/646ed551-283c-11f1-af36-158cf00aefab/11 Flowers.png"
  },
  {
    "name": "9to69",
    "country": "India",
    "city": "Pan India",
    "genre": "QSR",
    "type": "QSR",
    "caption": "High-Growth Fast Food Chain",
    "multiOutlet": true,
    "logo": "https://s3.ap-south-1.amazonaws.com/btoc-ecom-prod/03adfc97-bf90-4d11-9f16-356da037e98c/HTMLPage/884e1ce0-283e-11f1-9aab-4ba85aa76ea7/9 to 69.png"
  },
  {
    "name": "Aazebo",
    "country": "India",
    "city": "Hyderabad",
    "genre": "Casual Dine",
    "type": "Fine/Casual Dine-in",
    "caption": "Arabian Restaurant Chain",
    "multiOutlet": true,
    "logo": "https://s3.ap-south-1.amazonaws.com/btoc-ecom-prod/a78a56fb-5492-47e0-92ab-4284202c5556/HTMLPage/fd72f321-2108-11f1-bc6f-e79cc6e176c2/Aazebo The Royal Arabian Restaurant.png"
  },
  {
    "name": "Aibee",
    "country": "Maldives",
    "city": "Mal\u00e9",
    "genre": "Casual Dine",
    "type": "Cafe",
    "caption": "Beachfront Dining",
    "multiOutlet": false,
    "logo": "https://s3.ap-south-1.amazonaws.com/btoc-ecom-prod/03adfc97-bf90-4d11-9f16-356da037e98c/HTMLPage/884e43f0-283e-11f1-9aab-4ba85aa76ea7/Aibee.png"
  },
  {
    "name": "AKAN",
    "country": "India",
    "city": "Hyderabad",
    "genre": "PBCL",
    "type": "PBCL",
    "caption": "Gastro Pub & Nightlife",
    "multiOutlet": false,
    "logo": "https://s3.ap-south-1.amazonaws.com/btoc-ecom-prod/03adfc97-bf90-4d11-9f16-356da037e98c/HTMLPage/884e43f1-283e-11f1-9aab-4ba85aa76ea7/Akan.png"
  },
  {
    "name": "Akasa",
    "country": "Singapore",
    "city": "Singapore",
    "genre": "Fine Dine",
    "type": "Fine/Casual Dine-in",
    "caption": "Premium Fine Dining",
    "multiOutlet": false,
    "logo": "https://s3.ap-south-1.amazonaws.com/btoc-ecom-prod/03adfc97-bf90-4d11-9f16-356da037e98c/HTMLPage/90a586d8-2839-11f1-a8f2-65fb267603be/Akasa.png"
  },
  {
    "name": "Al Fawan",
    "country": "Oman",
    "city": "Muscat",
    "genre": "Casual Dine",
    "type": "Fine/Casual Dine-in",
    "caption": "Legacy Multi-Cuisine Chain",
    "multiOutlet": true,
    "logo": "https://s3.ap-south-1.amazonaws.com/btoc-ecom-prod/03adfc97-bf90-4d11-9f16-356da037e98c/HTMLPage/884e43f3-283e-11f1-9aab-4ba85aa76ea7/Al Fawan.png"
  },
  {
    "name": "Al Qarmouty Seafood",
    "country": "Qatar",
    "city": "Doha",
    "genre": "Casual Dine",
    "type": "Fine/Casual Dine-in",
    "caption": "Egyptian Seafood Chain",
    "multiOutlet": true,
    "logo": "https://s3.ap-south-1.amazonaws.com/btoc-ecom-prod/03adfc97-bf90-4d11-9f16-356da037e98c/HTMLPage/646ed552-283c-11f1-af36-158cf00aefab/Al Qarmouty.png"
  },
  {
    "name": "Alkauser",
    "country": "India",
    "city": "Delhi",
    "genre": "Casual Dine",
    "type": "Fine/Casual Dine-in",
    "caption": "Legacy Mughlai Chain",
    "multiOutlet": true,
    "logo": "https://s3.ap-south-1.amazonaws.com/btoc-ecom-prod/03adfc97-bf90-4d11-9f16-356da037e98c/HTMLPage/58bacc80-2839-11f1-974a-cbd2bbe2fc20/Alkauser.png"
  },
  {
    "name": "Amor",
    "country": "Singapore",
    "city": "Singapore",
    "genre": "Fine Dine",
    "type": "Fine/Casual Dine-in",
    "caption": "Premium Fine Dining",
    "multiOutlet": false,
    "logo": "https://s3.ap-south-1.amazonaws.com/btoc-ecom-prod/03adfc97-bf90-4d11-9f16-356da037e98c/HTMLPage/90a586da-2839-11f1-a8f2-65fb267603be/Amor.png"
  },
  {
    "name": "Anju Coco Resto",
    "country": "India",
    "city": "Havelock",
    "genre": "Casual Dine",
    "type": "Fine/Casual Dine-in",
    "caption": "Multi-Cuisine Chain",
    "multiOutlet": true,
    "logo": "https://s3.ap-south-1.amazonaws.com/btoc-ecom-prod/03adfc97-bf90-4d11-9f16-356da037e98c/HTMLPage/300ea150-283c-11f1-b97d-f1389d89d3b0/Anju Coco.png"
  },
  {
    "name": "ARC Rooftop Lounge",
    "country": "India",
    "city": "Mumbai",
    "genre": "PBCL",
    "type": "PBCL",
    "caption": "Rooftop Lounge",
    "multiOutlet": false,
    "logo": "https://s3.ap-south-1.amazonaws.com/btoc-ecom-prod/03adfc97-bf90-4d11-9f16-356da037e98c/HTMLPage/af602aa0-283c-11f1-a0a9-1f9a12f54e7b/ARC.png"
  },
  {
    "name": "AVEO Caf\u00e9 & Lounge",
    "country": "Maldives",
    "city": "Mal\u00e9",
    "genre": "Cafe",
    "type": "PBCL",
    "caption": "Modern Cafe & Lounge",
    "multiOutlet": false,
    "logo": "https://s3.ap-south-1.amazonaws.com/btoc-ecom-prod/03adfc97-bf90-4d11-9f16-356da037e98c/HTMLPage/300ea153-283c-11f1-b97d-f1389d89d3b0/Aveo.png"
  },
  {
    "name": "Brijwasi Sweets",
    "country": "India",
    "city": "Mumbai",
    "genre": "Sweet Shop",
    "type": "Sweet Shop",
    "caption": "Heritage Sweets & Snacks Chain",
    "multiOutlet": true,
    "logo": "https://s3.ap-south-1.amazonaws.com/btoc-ecom-prod/03adfc97-bf90-4d11-9f16-356da037e98c/HTMLPage/90a586db-2839-11f1-a8f2-65fb267603be/Brijwasi.png"
  },
  {
    "name": "By The Bottle",
    "country": "India",
    "city": "Hyderabad",
    "genre": "PBCL",
    "type": "PBCL",
    "caption": "Resto-Bar and Rooftop Lounge",
    "multiOutlet": false,
    "logo": "https://s3.ap-south-1.amazonaws.com/btoc-ecom-prod/a78a56fb-5492-47e0-92ab-4284202c5556/HTMLPage/a31e7261-2e7c-11f1-8f1d-e5715f7e5485/By the Bottle.png"
  },
  {
    "name": "Chai n Gupshup",
    "country": "India",
    "city": "Coimbatore",
    "genre": "Cafe",
    "type": "Cafe",
    "caption": "Tea Lounge Chain",
    "multiOutlet": true,
    "logo": "https://s3.ap-south-1.amazonaws.com/btoc-ecom-prod/03adfc97-bf90-4d11-9f16-356da037e98c/HTMLPage/af6051bf-283c-11f1-a0a9-1f9a12f54e7b/Chai n Gupshup.png"
  },
  {
    "name": "Chef House Restaurant",
    "country": "Qatar",
    "city": "Doha",
    "genre": "Casual Dine",
    "type": "Fine/Casual Dine-in",
    "caption": "Multi-Cuisine Dining",
    "multiOutlet": false,
    "logo": "https://s3.ap-south-1.amazonaws.com/btoc-ecom-prod/03adfc97-bf90-4d11-9f16-356da037e98c/HTMLPage/90a586d3-2839-11f1-a8f2-65fb267603be/Chef House (1).png"
  },
  {
    "name": "Chickizza",
    "country": "Maldives",
    "city": "Mal\u00e9",
    "genre": "QSR",
    "type": "QSR",
    "caption": "Pizza & Cafe Chain",
    "multiOutlet": true,
    "logo": "https://s3.ap-south-1.amazonaws.com/btoc-ecom-prod/03adfc97-bf90-4d11-9f16-356da037e98c/HTMLPage/884e43f7-283e-11f1-9aab-4ba85aa76ea7/Chickizza.png"
  },
  {
    "name": "Chickpet Donne Biryani",
    "country": "India",
    "city": "Pan India",
    "genre": "Casual Dine",
    "type": "Fine/Casual Dine-in",
    "caption": "Donne Biryani Chain",
    "multiOutlet": true,
    "logo": "https://s3.ap-south-1.amazonaws.com/btoc-ecom-prod/a78a56fb-5492-47e0-92ab-4284202c5556/HTMLPage/6d3f0f92-2122-11f1-a21b-b19e2ff8161d/Chickpet Donne Biryani House.jpg"
  },
  {
    "name": "Chonak",
    "country": "India",
    "city": "Vagator",
    "genre": "PBCL",
    "type": "Fine/Casual Dine-in",
    "caption": "Seafood & Cocktail Bar",
    "multiOutlet": false,
    "logo": "https://s3.ap-south-1.amazonaws.com/btoc-ecom-prod/03adfc97-bf90-4d11-9f16-356da037e98c/HTMLPage/af6051be-283c-11f1-a0a9-1f9a12f54e7b/Chonak.png"
  },
  {
    "name": "Cipla Canteen",
    "country": "India",
    "city": "Mumbai",
    "genre": "Food Court",
    "type": "Food Court",
    "caption": "Institutional Catering",
    "multiOutlet": false,
    "logo": "https://s3.ap-south-1.amazonaws.com/btoc-ecom-prod/03adfc97-bf90-4d11-9f16-356da037e98c/HTMLPage/af6051b2-283c-11f1-a0a9-1f9a12f54e7b/Cipla.png"
  },
  {
    "name": "Cold Love",
    "country": "India",
    "city": "Pan India",
    "genre": "Ice Cream",
    "type": "Ice Cream",
    "caption": "Ice Cream Chain",
    "multiOutlet": true,
    "logo": "https://s3.ap-south-1.amazonaws.com/btoc-ecom-prod/03adfc97-bf90-4d11-9f16-356da037e98c/HTMLPage/58baf395-2839-11f1-974a-cbd2bbe2fc20/Cold Love.png"
  },
  {
    "name": "Crunchys",
    "country": "India",
    "city": "Pan India",
    "genre": "QSR",
    "type": "QSR",
    "caption": "Fast Food & Burger Chain",
    "multiOutlet": true,
    "logo": "https://s3.ap-south-1.amazonaws.com/btoc-ecom-prod/03adfc97-bf90-4d11-9f16-356da037e98c/HTMLPage/d55a2e20-2839-11f1-9fd9-511922693f00/Crunchys.png"
  },
  {
    "name": "Da Pizza Hub",
    "country": "India",
    "city": "North India",
    "genre": "QSR",
    "type": "QSR",
    "caption": "Quick Service Pizza Chain",
    "multiOutlet": true,
    "logo": "https://s3.ap-south-1.amazonaws.com/btoc-ecom-prod/03adfc97-bf90-4d11-9f16-356da037e98c/HTMLPage/884e43f6-283e-11f1-9aab-4ba85aa76ea7/Da Pizza Hub.png"
  },
  {
    "name": "Dakshin Culture Curry",
    "country": "UAE",
    "city": "Dubai",
    "genre": "Fine Dine",
    "type": "Fine/Casual Dine-in",
    "caption": "Flavorful South Indian Delights",
    "multiOutlet": false,
    "logo": "https://s3.ap-south-1.amazonaws.com/btoc-ecom-prod/a78a56fb-5492-47e0-92ab-4284202c5556/HTMLPage/bf462991-2e6f-11f1-8b5d-934d6397b325/Dakshin Culture Curry.png"
  },
  {
    "name": "De Roma Ice Cream",
    "country": "India",
    "city": "Pan India",
    "genre": "Ice Cream",
    "type": "Ice Cream",
    "caption": "Gelato Chain",
    "multiOutlet": true,
    "logo": "https://s3.ap-south-1.amazonaws.com/btoc-ecom-prod/03adfc97-bf90-4d11-9f16-356da037e98c/HTMLPage/af6051bd-283c-11f1-a0a9-1f9a12f54e7b/De Roma Icecream.png"
  },
  {
    "name": "Dear Mom",
    "country": "India",
    "city": "Mumbai",
    "genre": "Cloud Kitchen",
    "type": "Retail",
    "caption": "Homestyle Food Brand",
    "multiOutlet": false,
    "logo": "https://s3.ap-south-1.amazonaws.com/btoc-ecom-prod/03adfc97-bf90-4d11-9f16-356da037e98c/HTMLPage/58baf390-2839-11f1-974a-cbd2bbe2fc20/Dear Mom.png"
  },
  {
    "name": "Dim Shi",
    "country": "India",
    "city": "Mumbai",
    "genre": "Cloud Kitchen",
    "type": "Cloud Kitchen",
    "caption": "Cloud Kitchen Delivery",
    "multiOutlet": false,
    "logo": "https://s3.ap-south-1.amazonaws.com/btoc-ecom-prod/03adfc97-bf90-4d11-9f16-356da037e98c/HTMLPage/646ed555-283c-11f1-af36-158cf00aefab/Dim Shi.png"
  },
  {
    "name": "Diva Maharashtracha",
    "country": "UAE",
    "city": "Dubai",
    "genre": "Fine Dine",
    "type": "Fine/Casual Dine-in",
    "caption": "Authentic Maharashtrian Flavours",
    "multiOutlet": false,
    "logo": "https://s3.ap-south-1.amazonaws.com/btoc-ecom-prod/a78a56fb-5492-47e0-92ab-4284202c5556/HTMLPage/bf462990-2e6f-11f1-8b5d-934d6397b325/Diva Maharashtracha.png"
  },
  {
    "name": "Anara by Chef Kunal Kapur",
    "country": "UAE",
    "city": "Dubai",
    "genre": "Fine Dine",
    "type": "Fine/Casual Dine-in",
    "caption": "Contemporary Indian cuisine by Chef Kunal Kapur",
    "multiOutlet": false,
    "logo": "https://s3.ap-south-1.amazonaws.com/btoc-ecom-prod/a78a56fb-5492-47e0-92ab-4284202c5556/HTMLPage/0ff241e0-b326-11f1-853d-ebe5fe249e8b/ChatGPT Image Sep 18, 2026, 11_29_03 AM.png"
  },
  {
    "name": "Dolci",
    "country": "India",
    "city": "Bangalore",
    "genre": "Cafe",
    "type": "Cafe",
    "caption": "Premium Cafe Chain",
    "multiOutlet": false,
    "logo": "https://s3.ap-south-1.amazonaws.com/btoc-ecom-prod/a78a56fb-5492-47e0-92ab-4284202c5556/HTMLPage/75283720-3d94-11f1-9238-116b8a18844d/Dolci.png"
  },
  {
    "name": "Durg Suruchi Wada",
    "country": "India",
    "city": "Alibag",
    "genre": "Casual Dine",
    "type": "Fine/Casual Dine-in",
    "caption": "Seafood Thali",
    "multiOutlet": false,
    "logo": "https://s3.ap-south-1.amazonaws.com/btoc-ecom-prod/03adfc97-bf90-4d11-9f16-356da037e98c/HTMLPage/dbf385a2-283a-11f1-884a-e12851d49224/Durg Suruchi Wada.png"
  },
  {
    "name": "Goa Portuguesa",
    "country": "UAE",
    "city": "Dubai",
    "genre": "Fine Dine",
    "type": "Fine/Casual Dine-in",
    "caption": "Award-winning Goan & Portuguese Cuisine",
    "multiOutlet": false,
    "logo": "https://s3.ap-south-1.amazonaws.com/btoc-ecom-prod/a78a56fb-5492-47e0-92ab-4284202c5556/HTMLPage/bf462993-2e6f-11f1-8b5d-934d6397b325/Goa Portuguesa.png"
  },
  {
    "name": "KOPI CUP RESTAURANT",
    "country": "Qatar",
    "city": "Doha",
    "genre": "Cafe",
    "type": "Cafe",
    "caption": "Asian Kopitiam",
    "multiOutlet": false,
    "logo": "https://s3.ap-south-1.amazonaws.com/btoc-ecom-prod/03adfc97-bf90-4d11-9f16-356da037e98c/HTMLPage/af6051ba-283c-11f1-a0a9-1f9a12f54e7b/Kopi Cup.png"
  },
  {
    "name": "Last Exit Drive Inn",
    "country": "India",
    "city": "Hyderabad",
    "genre": "Food Court",
    "type": "Food Court",
    "caption": "Drive Inn",
    "multiOutlet": false,
    "logo": "https://s3.ap-south-1.amazonaws.com/btoc-ecom-prod/a78a56fb-5492-47e0-92ab-4284202c5556/HTMLPage/a31e7262-2e7c-11f1-8f1d-e5715f7e5485/Last Exit Drive Inn.png"
  },
  {
    "name": "La Cafe - Riders Cult",
    "country": "India",
    "city": "Coimbatore",
    "genre": "Cafe",
    "type": "Cafe",
    "caption": "Coffee Brewery",
    "multiOutlet": false,
    "logo": "https://s3.ap-south-1.amazonaws.com/btoc-ecom-prod/03adfc97-bf90-4d11-9f16-356da037e98c/HTMLPage/af6051b8-283c-11f1-a0a9-1f9a12f54e7b/La Cafe.png"
  },
  {
    "name": "La Confiserie",
    "country": "India",
    "city": "Panjim",
    "genre": "Bakery",
    "type": "Bakery",
    "caption": "Bakery & Patisserie",
    "multiOutlet": false,
    "logo": "https://s3.ap-south-1.amazonaws.com/btoc-ecom-prod/03adfc97-bf90-4d11-9f16-356da037e98c/HTMLPage/90a586d5-2839-11f1-a8f2-65fb267603be/La Confiserie.png"
  },
  {
    "name": "La Kopi",
    "country": "Qatar",
    "city": "Doha",
    "genre": "Cafe",
    "type": "Cafe",
    "caption": "Manyang Coffee",
    "multiOutlet": false,
    "logo": "https://s3.ap-south-1.amazonaws.com/btoc-ecom-prod/03adfc97-bf90-4d11-9f16-356da037e98c/HTMLPage/af6051b9-283c-11f1-a0a9-1f9a12f54e7b/La Kopi.png"
  },
  {
    "name": "Ladakh Royal Bakery",
    "country": "India",
    "city": "Leh",
    "genre": "Bakery",
    "type": "Bakery",
    "caption": "Bakery & Cafe",
    "multiOutlet": false,
    "logo": "https://s3.ap-south-1.amazonaws.com/btoc-ecom-prod/03adfc97-bf90-4d11-9f16-356da037e98c/HTMLPage/af6051b7-283c-11f1-a0a9-1f9a12f54e7b/Ladakh Royal Bakery.png"
  },
  {
    "name": "Little Tibet",
    "country": "India",
    "city": "Varkala",
    "genre": "Casual Dine",
    "type": "Fine/Casual Dine-in",
    "caption": "Tibetan Cafe",
    "multiOutlet": false,
    "logo": "https://s3.ap-south-1.amazonaws.com/btoc-ecom-prod/a78a56fb-5492-47e0-92ab-4284202c5556/HTMLPage/0bb2b773-212e-11f1-ba99-a5f53c03baf0/Little Tibet.jpg"
  },
  {
    "name": "M10 Resto",
    "country": "Oman",
    "city": "Muscat",
    "genre": "QSR",
    "type": "QSR",
    "caption": "Smashed Burger Joint",
    "multiOutlet": false,
    "logo": "https://s3.ap-south-1.amazonaws.com/btoc-ecom-prod/03adfc97-bf90-4d11-9f16-356da037e98c/HTMLPage/af6051b5-283c-11f1-a0a9-1f9a12f54e7b/M10 Resto.png"
  },
  {
    "name": "Maharaja Family Rest.",
    "country": "India",
    "city": "Varanasi",
    "genre": "Casual Dine",
    "type": "Fine/Casual Dine-in",
    "caption": "Family Dining",
    "multiOutlet": false,
    "logo": "https://s3.ap-south-1.amazonaws.com/btoc-ecom-prod/03adfc97-bf90-4d11-9f16-356da037e98c/HTMLPage/af6051b6-283c-11f1-a0a9-1f9a12f54e7b/Maharaja Family Restaurant.png"
  },
  {
    "name": "Malvan Kalwan",
    "country": "India",
    "city": "Mumbai",
    "genre": "Casual Dine",
    "type": "Fine/Casual Dine-in",
    "caption": "Coastal Seafood",
    "multiOutlet": false,
    "logo": "https://s3.ap-south-1.amazonaws.com/btoc-ecom-prod/03adfc97-bf90-4d11-9f16-356da037e98c/HTMLPage/af6051b4-283c-11f1-a0a9-1f9a12f54e7b/Malwan Kalwan.png"
  },
  {
    "name": "Mandi@Hasthina",
    "country": "India",
    "city": "Hyderabad",
    "genre": "Casual Dine",
    "type": "Fine/Casual Dine-in",
    "caption": "Arabian Mandi",
    "multiOutlet": false,
    "logo": "https://s3.ap-south-1.amazonaws.com/btoc-ecom-prod/03adfc97-bf90-4d11-9f16-356da037e98c/HTMLPage/d55a2e23-2839-11f1-9fd9-511922693f00/Mandi @ Hasthina.png"
  },
  {
    "name": "Mankar Dosa",
    "country": "India",
    "city": "Pune",
    "genre": "QSR",
    "type": "QSR",
    "caption": "Dosa Chain",
    "multiOutlet": true,
    "logo": "https://s3.ap-south-1.amazonaws.com/btoc-ecom-prod/03adfc97-bf90-4d11-9f16-356da037e98c/HTMLPage/af6051b3-283c-11f1-a0a9-1f9a12f54e7b/Mankar Dosa.png"
  },
  {
    "name": "Masala & Malt",
    "country": "India",
    "city": "Gokak",
    "genre": "Fine Dine",
    "type": "PBCL",
    "caption": "Fine Dining",
    "multiOutlet": false,
    "logo": "https://s3.ap-south-1.amazonaws.com/btoc-ecom-prod/03adfc97-bf90-4d11-9f16-356da037e98c/HTMLPage/dceea722-283d-11f1-ad5d-7db8fbfaedec/Masala n Malt.png"
  },
  {
    "name": "Meeraj Palace Rest.",
    "country": "India",
    "city": "Satara",
    "genre": "Fine Dine",
    "type": "Fine/Casual Dine-in",
    "caption": "Luxury Multi-Cuisine",
    "multiOutlet": false,
    "logo": "https://s3.ap-south-1.amazonaws.com/btoc-ecom-prod/03adfc97-bf90-4d11-9f16-356da037e98c/HTMLPage/dceea723-283d-11f1-ad5d-7db8fbfaedec/Meeraj Palace Restaurant.png"
  },
  {
    "name": "Meet & Eat Restaurant",
    "country": "Qatar",
    "city": "Doha",
    "genre": "Casual Dine",
    "type": "Fine/Casual Dine-in",
    "caption": "Asian Dining",
    "multiOutlet": false,
    "logo": "https://s3.ap-south-1.amazonaws.com/btoc-ecom-prod/03adfc97-bf90-4d11-9f16-356da037e98c/HTMLPage/58bacc81-2839-11f1-974a-cbd2bbe2fc20/Meet & Eat.png"
  },
  {
    "name": "MH 99 Burgers",
    "country": "India",
    "city": "Pan India",
    "genre": "QSR",
    "type": "QSR",
    "caption": "Burger Cafe Chain",
    "multiOutlet": true,
    "logo": "https://s3.ap-south-1.amazonaws.com/btoc-ecom-prod/03adfc97-bf90-4d11-9f16-356da037e98c/HTMLPage/af602aa2-283c-11f1-a0a9-1f9a12f54e7b/Mh99 Burgers.png"
  },
  {
    "name": "Momo Spicy Restaurant",
    "country": "Qatar",
    "city": "Doha",
    "genre": "Casual Dine",
    "type": "Fine/Casual Dine-in",
    "caption": "Flavorful Nepali Cuisine",
    "multiOutlet": true,
    "logo": "https://s3.ap-south-1.amazonaws.com/btoc-ecom-prod/a78a56fb-5492-47e0-92ab-4284202c5556/HTMLPage/76b33c62-6964-11f1-bb69-530b0c281c40/Momo Spicy Restaurant.png"
  },
  {
    "name": "Night Jar",
    "country": "UAE",
    "city": "Abu Dhabi",
    "genre": "PBCL",
    "type": "PBCL",
    "caption": "Asian Bar & Club",
    "multiOutlet": false,
    "logo": "https://s3.ap-south-1.amazonaws.com/btoc-ecom-prod/03adfc97-bf90-4d11-9f16-356da037e98c/HTMLPage/90a586d7-2839-11f1-a8f2-65fb267603be/NightJar.png"
  },
  {
    "name": "Call Foodie",
    "country": "UAE",
    "city": "Abu Dhabi",
    "genre": "QSR",
    "type": "QSR",
    "caption": "Asian Bar & Club",
    "multiOutlet": false,
    "logo": "https://s3.ap-south-1.amazonaws.com/btoc-ecom-prod/a78a56fb-5492-47e0-92ab-4284202c5556/HTMLPage/7ca2ee50-9f87-11f1-89e6-57513b603d28/ChatGPT Image Aug 24, 2026, 12_05_43 PM.png"
  },
  {
    "name": "Taste of Korea",
    "country": "UAE",
    "city": "Abu Dhabi",
    "genre": "Chain",
    "type": "Chain",
    "caption": "Asian Bar & Club",
    "multiOutlet": false,
    "logo": "https://s3.ap-south-1.amazonaws.com/btoc-ecom-prod/a78a56fb-5492-47e0-92ab-4284202c5556/HTMLPage/1f220d50-9f88-11f1-89e6-57513b603d28/ChatGPT Image Aug 24, 2026, 12_20_30 PM.png"
  },
  {
    "name": "Tamarind",
    "country": "UAE",
    "city": "Abu Dhabi",
    "genre": "Casual Dine",
    "type": "Casual Dine",
    "caption": "Casual Dine",
    "multiOutlet": false,
    "logo": "https://s3.ap-south-1.amazonaws.com/btoc-ecom-prod/a78a56fb-5492-47e0-92ab-4284202c5556/HTMLPage/f9bdcc10-9f88-11f1-89e6-57513b603d28/720712137_18132049948514758_4761697629632406652_n.jpg"
  },
  {
    "name": "Hawkers Street",
    "country": "UAE",
    "city": "Abu Dhabi",
    "genre": "QSR",
    "type": "QSR",
    "caption": "Asian Bar & Club",
    "multiOutlet": false,
    "logo": "https://s3.ap-south-1.amazonaws.com/btoc-ecom-prod/a78a56fb-5492-47e0-92ab-4284202c5556/HTMLPage/b16db5e0-9f85-11f1-89e6-57513b603d28/759558804_17911378182429768_6831290593399146070_n.jpg"
  },
  {
    "name": "Marugame Udon",
    "country": "UAE",
    "city": "Abu Dhabi",
    "genre": "Fine Dine",
    "type": "Fine Dine",
    "caption": "THE WORLD\u2019S LARGEST UDON AND TEMPURA RESTAURANT",
    "multiOutlet": false,
    "logo": "https://s3.ap-south-1.amazonaws.com/btoc-ecom-prod/a78a56fb-5492-47e0-92ab-4284202c5556/HTMLPage/55a576d0-9f85-11f1-89e6-57513b603d28/503912296_17850526323470130_2705940230997090514_n.jpg"
  },
  {
    "name": "Snack Street",
    "country": "UAE",
    "city": "Abu Dhabi",
    "genre": "QSR",
    "type": "QSR",
    "caption": "Asian Bar & Club",
    "multiOutlet": true,
    "logo": "https://s3.ap-south-1.amazonaws.com/btoc-ecom-prod/03adfc97-bf90-4d11-9f16-356da037e98c/HTMLPage/300ea152-283c-11f1-b97d-f1389d89d3b0/Oaramehas.png"
  },
  {
    "name": "Omilos",
    "country": "Maldives",
    "city": "Mal\u00e9",
    "genre": "Cafe",
    "type": "Fine/Casual Dine-in",
    "caption": "Restaurant Cafe",
    "multiOutlet": false,
    "logo": "https://s3.ap-south-1.amazonaws.com/btoc-ecom-prod/03adfc97-bf90-4d11-9f16-356da037e98c/HTMLPage/af6051b0-283c-11f1-a0a9-1f9a12f54e7b/Omilos.png"
  },
  {
    "name": "ONE DRIVE IN",
    "country": "India",
    "city": "Hyderabad",
    "genre": "Food Court",
    "type": "Food Court",
    "caption": "Late-Night Dining",
    "multiOutlet": false,
    "logo": "https://s3.ap-south-1.amazonaws.com/btoc-ecom-prod/a78a56fb-5492-47e0-92ab-4284202c5556/HTMLPage/3f43cd30-2e77-11f1-a727-5934e8f39d9e/1DriveIn.png"
  },
  {
    "name": "Our Coffee",
    "country": "Qatar",
    "city": "Doha",
    "genre": "Cafe",
    "type": "Fine/Casual Dine-in",
    "caption": "Premium Specialty Coffee",
    "multiOutlet": false,
    "logo": "https://s3.ap-south-1.amazonaws.com/btoc-ecom-prod/a78a56fb-5492-47e0-92ab-4284202c5556/HTMLPage/76b31552-6964-11f1-bb69-530b0c281c40/Our Coffee.png"
  },
  {
    "name": "One Shot",
    "country": "Qatar",
    "city": "Doha",
    "genre": "Cafe",
    "type": "Fine/Casual Dine-in",
    "caption": "Signature Specialty Coffee",
    "multiOutlet": false,
    "logo": "https://s3.ap-south-1.amazonaws.com/btoc-ecom-prod/a78a56fb-5492-47e0-92ab-4284202c5556/HTMLPage/76b31551-6964-11f1-bb69-530b0c281c40/One Shot.png"
  },
  {
    "name": "Oriental Kitchen",
    "country": "Qatar",
    "city": "Doha",
    "genre": "Casual Dine",
    "type": "Fine/Casual Dine-in",
    "caption": "Asian Dining",
    "multiOutlet": false,
    "logo": "https://s3.ap-south-1.amazonaws.com/btoc-ecom-prod/a78a56fb-5492-47e0-92ab-4284202c5556/HTMLPage/76b33c65-6964-11f1-bb69-530b0c281c40/Oriental Kitchen.png"
  },
  {
    "name": "Paprika Fine Dine",
    "country": "India",
    "city": "Patna",
    "genre": "Fine Dine",
    "type": "Fine/Casual Dine-in",
    "caption": "Fine Dining Chain",
    "multiOutlet": true,
    "logo": "https://s3.ap-south-1.amazonaws.com/btoc-ecom-prod/03adfc97-bf90-4d11-9f16-356da037e98c/HTMLPage/58baf392-2839-11f1-974a-cbd2bbe2fc20/Paprika.png"
  },
  {
    "name": "Permata",
    "country": "Singapore",
    "city": "Singapore",
    "genre": "Casual Dine",
    "type": "Fine/Casual Dine-in",
    "caption": "Heritage Buffet",
    "multiOutlet": false,
    "logo": "https://s3.ap-south-1.amazonaws.com/btoc-ecom-prod/a78a56fb-5492-47e0-92ab-4284202c5556/HTMLPage/6d3f0f98-2122-11f1-a21b-b19e2ff8161d/Permata Singapore.jpg"
  },
  {
    "name": "PiraTeS oF Momos",
    "country": "India",
    "city": "Jammu",
    "genre": "QSR",
    "type": "QSR",
    "caption": "Momo Chain",
    "multiOutlet": true,
    "logo": "https://s3.ap-south-1.amazonaws.com/btoc-ecom-prod/03adfc97-bf90-4d11-9f16-356da037e98c/HTMLPage/af602aba-283c-11f1-a0a9-1f9a12f54e7b/Pirates of momos.png"
  },
  {
    "name": "Pista House",
    "country": "Oman",
    "city": "Muscat",
    "genre": "Casual Dine",
    "type": "Fine/Casual Dine-in",
    "caption": "Hyderabadi Cuisine Chain",
    "multiOutlet": true,
    "logo": "https://s3.ap-south-1.amazonaws.com/btoc-ecom-prod/03adfc97-bf90-4d11-9f16-356da037e98c/HTMLPage/300ec860-283c-11f1-b97d-f1389d89d3b0/Pista House.png"
  },
  {
    "name": "PODI DOSA HOUSE",
    "country": "India",
    "city": "Mumbai",
    "genre": "Cafe",
    "type": "Cafe",
    "caption": "South Indian Cafe",
    "multiOutlet": false,
    "logo": "https://s3.ap-south-1.amazonaws.com/btoc-ecom-prod/03adfc97-bf90-4d11-9f16-356da037e98c/HTMLPage/90a586d1-2839-11f1-a8f2-65fb267603be/Podi Dosa House.png"
  },
  {
    "name": "Poie & Pao",
    "country": "UAE",
    "city": "Dubai",
    "genre": "Fine Dine",
    "type": "Fine/Casual Dine-in",
    "caption": "Freshly Baked Poie & Pao Sandwiches",
    "multiOutlet": false,
    "logo": "https://s3.ap-south-1.amazonaws.com/btoc-ecom-prod/a78a56fb-5492-47e0-92ab-4284202c5556/HTMLPage/bf462992-2e6f-11f1-8b5d-934d6397b325/Poie & Pao.png"
  },
  {
    "name": "Pramod Laddu",
    "country": "India",
    "city": "Gaya",
    "genre": "Sweet Shop",
    "type": "Sweet Shop",
    "caption": "Sweets & Namkeen Chain",
    "multiOutlet": true,
    "logo": "https://s3.ap-south-1.amazonaws.com/btoc-ecom-prod/a78a56fb-5492-47e0-92ab-4284202c5556/HTMLPage/3cf45bb0-31a8-11f1-b7a9-df296286a920/Pramod Laddu.png"
  },
  {
    "name": "Qwentong Qalye",
    "country": "Qatar",
    "city": "Doha",
    "genre": "Casual Dine",
    "type": "Fine/Casual Dine-in",
    "caption": "Filipino Chain",
    "multiOutlet": true,
    "logo": "https://s3.ap-south-1.amazonaws.com/btoc-ecom-prod/03adfc97-bf90-4d11-9f16-356da037e98c/HTMLPage/917ecdd0-284f-11f1-9dd2-793f69f2f1a8/Qwentong Qalye.png"
  },
  {
    "name": "Rasoi King",
    "country": "India",
    "city": "Kolkata",
    "genre": "Casual Dine",
    "type": "Fine/Casual Dine-in",
    "caption": "Riverside Dining",
    "multiOutlet": false,
    "logo": "https://s3.ap-south-1.amazonaws.com/btoc-ecom-prod/03adfc97-bf90-4d11-9f16-356da037e98c/HTMLPage/af602ab9-283c-11f1-a0a9-1f9a12f54e7b/Rasoi King.png"
  },
  {
    "name": "Rohit Wadewale",
    "country": "India",
    "city": "Pune",
    "genre": "QSR",
    "type": "QSR",
    "caption": "Fast Food Chain",
    "multiOutlet": true,
    "logo": "https://s3.ap-south-1.amazonaws.com/btoc-ecom-prod/03adfc97-bf90-4d11-9f16-356da037e98c/HTMLPage/d55a2e21-2839-11f1-9fd9-511922693f00/Rohit Wadewala.png"
  },
  {
    "name": "Rowdy Momos",
    "country": "India",
    "city": "Pan India",
    "genre": "QSR",
    "type": "QSR",
    "caption": "Momo Franchise Chain",
    "multiOutlet": true,
    "logo": "https://s3.ap-south-1.amazonaws.com/btoc-ecom-prod/03adfc97-bf90-4d11-9f16-356da037e98c/HTMLPage/dceea726-283d-11f1-ad5d-7db8fbfaedec/Rowdy Momos.png"
  },
  {
    "name": "Rustic Roots",
    "country": "India",
    "city": "Kolkata",
    "genre": "Cafe",
    "type": "Cafe",
    "caption": "Restaurant & Cafe",
    "multiOutlet": false,
    "logo": "https://s3.ap-south-1.amazonaws.com/btoc-ecom-prod/03adfc97-bf90-4d11-9f16-356da037e98c/HTMLPage/af602ab7-283c-11f1-a0a9-1f9a12f54e7b/Rustic Roots.png"
  },
  {
    "name": "RARA'S KITCHEN",
    "country": "Oman",
    "city": "Muscat",
    "genre": "Casual Dine",
    "type": "Casual Dine",
    "caption": "Casual multi-cuisine & traditional Kerala mess",
    "multiOutlet": false,
    "logo": "https://s3.ap-south-1.amazonaws.com/btoc-ecom-prod/a78a56fb-5492-47e0-92ab-4284202c5556/HTMLPage/9ac4bb50-a13c-11f1-a4af-1302eb74d8aa/ChatGPT Image Aug 26, 2026, 04_11_59 PM.png"
  },
  {
    "name": "Al Sufra Al Bukhari",
    "country": "Oman",
    "city": "Muscat",
    "genre": "Casual Dine",
    "type": "Casual Dine",
    "caption": "Authentic Middle Eastern and Saudi-style Bukhari grill",
    "multiOutlet": false,
    "logo": "https://s3.ap-south-1.amazonaws.com/btoc-ecom-prod/a78a56fb-5492-47e0-92ab-4284202c5556/HTMLPage/d8fc2930-a13c-11f1-a4af-1302eb74d8aa/ChatGPT Image Aug 26, 2026, 04_12_05 PM.png"
  },
  {
    "name": "Saiko Sushi House",
    "country": "India",
    "city": "Hyderabad",
    "genre": "Casual Dine",
    "type": "Fine/Casual Dine-in",
    "caption": "Sushi Chain",
    "multiOutlet": true,
    "logo": "https://s3.ap-south-1.amazonaws.com/btoc-ecom-prod/03adfc97-bf90-4d11-9f16-356da037e98c/HTMLPage/af602ab8-283c-11f1-a0a9-1f9a12f54e7b/Saiko Sushi.png"
  },
  {
    "name": "San Mala",
    "country": "India",
    "city": "Shillong",
    "genre": "Casual Dine",
    "type": "Cafe",
    "caption": "Pure Veg Restaurant",
    "multiOutlet": false,
    "logo": "https://s3.ap-south-1.amazonaws.com/btoc-ecom-prod/03adfc97-bf90-4d11-9f16-356da037e98c/HTMLPage/af602ab5-283c-11f1-a0a9-1f9a12f54e7b/Sanmala.png"
  },
  {
    "name": "SEA SONS CAFE",
    "country": "India",
    "city": "Nashik",
    "genre": "Cafe",
    "type": "Cafe",
    "caption": "Rooftop Cafe",
    "multiOutlet": false,
    "logo": "https://s3.ap-south-1.amazonaws.com/btoc-ecom-prod/03adfc97-bf90-4d11-9f16-356da037e98c/HTMLPage/af602ab6-283c-11f1-a0a9-1f9a12f54e7b/Sea Sons Cafe.png"
  },
  {
    "name": "Seaside Sizzle",
    "country": "Maldives",
    "city": "Mal\u00e9",
    "genre": "Casual Dine",
    "type": "Fine/Casual Dine-in",
    "caption": "Beachfront Dining",
    "multiOutlet": false,
    "logo": "https://s3.ap-south-1.amazonaws.com/btoc-ecom-prod/03adfc97-bf90-4d11-9f16-356da037e98c/HTMLPage/af602ab4-283c-11f1-a0a9-1f9a12f54e7b/Seaside Sizzle.png"
  },
  {
    "name": "Shabestan",
    "country": "Singapore",
    "city": "Singapore",
    "genre": "Casual Dine",
    "type": "Fine/Casual Dine-in",
    "caption": "Persian Cuisine",
    "multiOutlet": false,
    "logo": "https://s3.ap-south-1.amazonaws.com/btoc-ecom-prod/03adfc97-bf90-4d11-9f16-356da037e98c/HTMLPage/90a586d9-2839-11f1-a8f2-65fb267603be/Shabestan.png"
  },
  {
    "name": "Subhedar Biryani",
    "country": "India",
    "city": "Pune",
    "genre": "QSR",
    "type": "Fine/Casual Dine-in",
    "caption": "Biryani Chain",
    "multiOutlet": true,
    "logo": "https://s3.ap-south-1.amazonaws.com/btoc-ecom-prod/03adfc97-bf90-4d11-9f16-356da037e98c/HTMLPage/dbf385a0-283a-11f1-884a-e12851d49224/Subbedar Biryani.png"
  },
  {
    "name": "Sujata Mastani",
    "country": "India",
    "city": "Pune/Mumbai",
    "genre": "Ice Cream",
    "type": "Ice Cream",
    "caption": "Dessert Chain",
    "multiOutlet": true,
    "logo": "https://s3.ap-south-1.amazonaws.com/btoc-ecom-prod/03adfc97-bf90-4d11-9f16-356da037e98c/HTMLPage/04848ae0-283c-11f1-b6f2-4dd496c7dfc6/Sujata Mastani (2).png"
  },
  {
    "name": "Sushi and More",
    "country": "India",
    "city": "Pan India",
    "genre": "QSR",
    "type": "Fine/Casual Dine-in",
    "caption": "Sushi Takeaway Chain",
    "multiOutlet": true,
    "logo": "https://s3.ap-south-1.amazonaws.com/btoc-ecom-prod/03adfc97-bf90-4d11-9f16-356da037e98c/HTMLPage/d55a0711-2839-11f1-9fd9-511922693f00/Sushi And More.png"
  },
  {
    "name": "Tawa & Grill Restaurant",
    "country": "Qatar",
    "city": "Doha",
    "genre": "Casual Dine",
    "type": "Fine/Casual Dine-in",
    "caption": "Mumbai-style North Indian cuisine",
    "multiOutlet": false,
    "logo": "https://s3.ap-south-1.amazonaws.com/btoc-ecom-prod/a78a56fb-5492-47e0-92ab-4284202c5556/HTMLPage/76b31550-6964-11f1-bb69-530b0c281c40/Tawa and Grill.png"
  },
  {
    "name": "Teesta Himalayan",
    "country": "India",
    "city": "Bangalore",
    "genre": "Casual Dine",
    "type": "Fine/Casual Dine-in",
    "caption": "Himalayan Cuisine",
    "multiOutlet": false,
    "logo": "https://s3.ap-south-1.amazonaws.com/btoc-ecom-prod/03adfc97-bf90-4d11-9f16-356da037e98c/HTMLPage/d55a2e25-2839-11f1-9fd9-511922693f00/Teesta Himalayan Kitchen (1).png"
  },
  {
    "name": "The Bake Box",
    "country": "India",
    "city": "Hyderabad",
    "genre": "Bakery",
    "type": "Bakery",
    "caption": "Bakery Chain",
    "multiOutlet": true,
    "logo": "https://s3.ap-south-1.amazonaws.com/btoc-ecom-prod/a78a56fb-5492-47e0-92ab-4284202c5556/HTMLPage/57f10881-2115-11f1-8ebd-334d8fe807ae/Bake Box Logo.png"
  },
  {
    "name": "The Cake Crew",
    "country": "India",
    "city": "Bangalore",
    "genre": "Bakery",
    "type": "Bakery",
    "caption": "Bakery & Cafe",
    "multiOutlet": false,
    "logo": "https://s3.ap-south-1.amazonaws.com/btoc-ecom-prod/03adfc97-bf90-4d11-9f16-356da037e98c/HTMLPage/af602ab3-283c-11f1-a0a9-1f9a12f54e7b/The cake crew.png"
  },
  {
    "name": "The Den",
    "country": "Maldives",
    "city": "Mal\u00e9",
    "genre": "Casual Dine",
    "type": "Fine/Casual Dine-in",
    "caption": "Indonesian Dining",
    "multiOutlet": false,
    "logo": "https://s3.ap-south-1.amazonaws.com/btoc-ecom-prod/03adfc97-bf90-4d11-9f16-356da037e98c/HTMLPage/889fd142-283c-11f1-b4f4-abd77a317e60/The Den.png"
  },
  {
    "name": "The Kurukshetra Kitchen",
    "country": "India",
    "city": "Hyderabad",
    "genre": "Casual Dine",
    "type": "Fine/Casual Dine-in",
    "caption": "Casual Multi-Cuisine",
    "multiOutlet": false,
    "logo": "https://s3.ap-south-1.amazonaws.com/btoc-ecom-prod/03adfc97-bf90-4d11-9f16-356da037e98c/HTMLPage/af602aa3-283c-11f1-a0a9-1f9a12f54e7b/Kurukshetra.png"
  },
  {
    "name": "The Masala Story",
    "country": "India",
    "city": "Gurgaon",
    "genre": "Cloud Kitchen",
    "type": "Fine/Casual Dine-in",
    "caption": "North Indian",
    "multiOutlet": false,
    "logo": "https://s3.ap-south-1.amazonaws.com/btoc-ecom-prod/03adfc97-bf90-4d11-9f16-356da037e98c/HTMLPage/af602ab1-283c-11f1-a0a9-1f9a12f54e7b/The Masala Story.png"
  },
  {
    "name": "The Terrace Cafe & Bar",
    "country": "India",
    "city": "Mumbai",
    "genre": "PBCL",
    "type": "PBCL",
    "caption": "Rooftop Lounge",
    "multiOutlet": false,
    "logo": "https://s3.ap-south-1.amazonaws.com/btoc-ecom-prod/03adfc97-bf90-4d11-9f16-356da037e98c/HTMLPage/90a586d0-2839-11f1-a8f2-65fb267603be/The Terrace.png"
  },
  {
    "name": "The Tree Stories",
    "country": "India",
    "city": "Mumbai",
    "genre": "Cafe",
    "type": "Cafe",
    "caption": "Timeless Arboreal Retreat",
    "multiOutlet": false,
    "logo": "https://s3.ap-south-1.amazonaws.com/btoc-ecom-prod/a78a56fb-5492-47e0-92ab-4284202c5556/HTMLPage/a31e7260-2e7c-11f1-8f1d-e5715f7e5485/The Tree Stories.png"
  },
  {
    "name": "The Waffle Street",
    "country": "India",
    "city": "Ludhiana",
    "genre": "QSR",
    "type": "Cafe",
    "caption": "Waffle Chain",
    "multiOutlet": true,
    "logo": "https://s3.ap-south-1.amazonaws.com/btoc-ecom-prod/03adfc97-bf90-4d11-9f16-356da037e98c/HTMLPage/af602ab2-283c-11f1-a0a9-1f9a12f54e7b/The waffle Street.png"
  },
  {
    "name": "The \u0921\u0947kchi Restro",
    "country": "India",
    "city": "Sikar",
    "genre": "Cafe",
    "type": "Fine/Casual Dine-in",
    "caption": "Veg Rooftop Dining",
    "multiOutlet": false,
    "logo": "https://s3.ap-south-1.amazonaws.com/btoc-ecom-prod/03adfc97-bf90-4d11-9f16-356da037e98c/HTMLPage/dbf385a3-283a-11f1-884a-e12851d49224/Digechi.png"
  },
  {
    "name": "THORAT'S BAARBEQUE",
    "country": "India",
    "city": "Pan India",
    "genre": "QSR",
    "type": "Fine/Casual Dine-in",
    "caption": "Misal Specialty Chain",
    "multiOutlet": true,
    "logo": "https://s3.ap-south-1.amazonaws.com/btoc-ecom-prod/03adfc97-bf90-4d11-9f16-356da037e98c/HTMLPage/dbf3acb1-283a-11f1-884a-e12851d49224/Thorat BBQ Misal (1).png"
  },
  {
    "name": "Tru Bakes",
    "country": "India",
    "city": "Hyderabad",
    "genre": "Bakery",
    "type": "Bakery",
    "caption": "Bakery & Patisserie Chain",
    "multiOutlet": true,
    "logo": "https://s3.ap-south-1.amazonaws.com/btoc-ecom-prod/03adfc97-bf90-4d11-9f16-356da037e98c/HTMLPage/dceea728-283d-11f1-ad5d-7db8fbfaedec/Tru Bakes.png"
  },
  {
    "name": "Tsaa",
    "country": "India",
    "city": "Leh",
    "genre": "Cafe",
    "type": "Cafe",
    "caption": "Lifestyle Cafe Chain",
    "multiOutlet": true,
    "logo": "https://s3.ap-south-1.amazonaws.com/btoc-ecom-prod/03adfc97-bf90-4d11-9f16-356da037e98c/HTMLPage/af602ab0-283c-11f1-a0a9-1f9a12f54e7b/Tsaa.png"
  },
  {
    "name": "Vachi Food Hub",
    "country": "India",
    "city": "Shimla",
    "genre": "Cafe",
    "type": "Cafe",
    "caption": "Veg Cozy Cafe",
    "multiOutlet": false,
    "logo": "https://s3.ap-south-1.amazonaws.com/btoc-ecom-prod/03adfc97-bf90-4d11-9f16-356da037e98c/HTMLPage/af602aae-283c-11f1-a0a9-1f9a12f54e7b/Vachi Food Hub.png"
  },
  {
    "name": "Vally Restaurant",
    "country": "India",
    "city": "Kochi",
    "genre": "Casual Dine",
    "type": "Fine/Casual Dine-in",
    "caption": "Family Dining",
    "multiOutlet": false,
    "logo": "https://s3.ap-south-1.amazonaws.com/btoc-ecom-prod/03adfc97-bf90-4d11-9f16-356da037e98c/HTMLPage/af602aad-283c-11f1-a0a9-1f9a12f54e7b/Vally restaurant.png"
  },
  {
    "name": "Varak",
    "country": "UAE",
    "city": "Dubai",
    "genre": "Bakery",
    "type": "Bakery",
    "caption": "Artisanal Bakery Chain",
    "multiOutlet": true,
    "logo": "https://s3.ap-south-1.amazonaws.com/btoc-ecom-prod/03adfc97-bf90-4d11-9f16-356da037e98c/HTMLPage/300ea154-283c-11f1-b97d-f1389d89d3b0/Varak.png"
  },
  {
    "name": "Veg Plaza",
    "country": "India",
    "city": "Patna",
    "genre": "QSR",
    "type": "Fine/Casual Dine-in",
    "caption": "Fast Food Chain",
    "multiOutlet": true,
    "logo": "https://s3.ap-south-1.amazonaws.com/btoc-ecom-prod/03adfc97-bf90-4d11-9f16-356da037e98c/HTMLPage/58baf391-2839-11f1-974a-cbd2bbe2fc20/Veg Plaza.png"
  },
  {
    "name": "Vice - Global Tapas Bar",
    "country": "India",
    "city": "Mumbai",
    "genre": "PBCL",
    "type": "PBCL",
    "caption": "Restaurant & Bar",
    "multiOutlet": false,
    "logo": "https://s3.ap-south-1.amazonaws.com/btoc-ecom-prod/03adfc97-bf90-4d11-9f16-356da037e98c/HTMLPage/dceea72a-283d-11f1-ad5d-7db8fbfaedec/Vice.png"
  },
  {
    "name": "VIDYARTHI BHAVAN",
    "country": "India",
    "city": "Gangavathi",
    "genre": "Food Court",
    "type": "Fine/Casual Dine-in",
    "caption": "Multi-Cuisine Canteen",
    "multiOutlet": false,
    "logo": "https://s3.ap-south-1.amazonaws.com/btoc-ecom-prod/03adfc97-bf90-4d11-9f16-356da037e98c/HTMLPage/af602aac-283c-11f1-a0a9-1f9a12f54e7b/Vidyarthi Bhavan.png"
  },
  {
    "name": "Vintage Cafe & Bistro",
    "country": "Maldives",
    "city": "Mal\u00e9",
    "genre": "Cafe",
    "type": "Cafe",
    "caption": "Vintage Bistro",
    "multiOutlet": false,
    "logo": "https://s3.ap-south-1.amazonaws.com/btoc-ecom-prod/03adfc97-bf90-4d11-9f16-356da037e98c/HTMLPage/af602aa9-283c-11f1-a0a9-1f9a12f54e7b/Vintage Cafe.png"
  },
  {
    "name": "Wah Ambala",
    "country": "India",
    "city": "Ambala",
    "genre": "QSR",
    "type": "Fine/Casual Dine-in",
    "caption": "Punjabi Street Food",
    "multiOutlet": false,
    "logo": "https://s3.ap-south-1.amazonaws.com/btoc-ecom-prod/03adfc97-bf90-4d11-9f16-356da037e98c/HTMLPage/af602aab-283c-11f1-a0a9-1f9a12f54e7b/Wah Ambala.png"
  },
  {
    "name": "Wakra Paragon",
    "country": "Qatar",
    "city": "Al Wakrah",
    "genre": "Casual Dine",
    "type": "Fine/Casual Dine-in",
    "caption": "Kerala Malabar Cuisine",
    "multiOutlet": false,
    "logo": "https://s3.ap-south-1.amazonaws.com/btoc-ecom-prod/03adfc97-bf90-4d11-9f16-356da037e98c/HTMLPage/dbf3acb0-283a-11f1-884a-e12851d49224/Paragon.png"
  },
  {
    "name": "We Desi - Indian Bistro",
    "country": "Singapore",
    "city": "Singapore",
    "genre": "Casual Dine",
    "type": "Fine/Casual Dine-in",
    "caption": "Modern Indian Flavors",
    "multiOutlet": false,
    "logo": "https://s3.ap-south-1.amazonaws.com/btoc-ecom-prod/03adfc97-bf90-4d11-9f16-356da037e98c/HTMLPage/af602aaa-283c-11f1-a0a9-1f9a12f54e7b/We Desi.png"
  },
  {
    "name": "Wow Baker's",
    "country": "India",
    "city": "Panchkula",
    "genre": "Bakery",
    "type": "Bakery",
    "caption": "Bakery & Resto",
    "multiOutlet": false,
    "logo": "https://s3.ap-south-1.amazonaws.com/btoc-ecom-prod/03adfc97-bf90-4d11-9f16-356da037e98c/HTMLPage/af602aa8-283c-11f1-a0a9-1f9a12f54e7b/Wow Bakers.png"
  },
  {
    "name": "Yui",
    "country": "India",
    "city": "Mumbai",
    "genre": "Casual Dine",
    "type": "Fine/Casual Dine-in",
    "caption": "Asian Diner",
    "multiOutlet": false,
    "logo": "https://s3.ap-south-1.amazonaws.com/btoc-ecom-prod/03adfc97-bf90-4d11-9f16-356da037e98c/HTMLPage/646ed554-283c-11f1-af36-158cf00aefab/Yui.png"
  },
  {
    "name": "Yunike Kerala Hub",
    "country": "India",
    "city": "Pune",
    "genre": "Casual Dine",
    "type": "Fine/Casual Dine-in",
    "caption": "Kerala Cuisine",
    "multiOutlet": false,
    "logo": "https://s3.ap-south-1.amazonaws.com/btoc-ecom-prod/03adfc97-bf90-4d11-9f16-356da037e98c/HTMLPage/af602aa7-283c-11f1-a0a9-1f9a12f54e7b/Yunike Kerala Hub.png"
  },
  {
    "name": "Zan Cafe",
    "country": "India",
    "city": "Pan India",
    "genre": "Cafe",
    "type": "QSR",
    "caption": "Indian Cafe Chain",
    "multiOutlet": true,
    "logo": "https://s3.ap-south-1.amazonaws.com/btoc-ecom-prod/03adfc97-bf90-4d11-9f16-356da037e98c/HTMLPage/dceea729-283d-11f1-ad5d-7db8fbfaedec/Zan Cafe.png"
  },
  {
    "name": "Zerua Rooftop Lounge",
    "country": "India",
    "city": "Mumbai",
    "genre": "PBCL",
    "type": "PBCL",
    "caption": "Rooftop Dining Oasis",
    "multiOutlet": false,
    "logo": "https://s3.ap-south-1.amazonaws.com/btoc-ecom-prod/03adfc97-bf90-4d11-9f16-356da037e98c/HTMLPage/af602aa5-283c-11f1-a0a9-1f9a12f54e7b/Zerua.png"
  },
  {
    "name": "Zushi",
    "country": "India",
    "city": "Hyderabad",
    "genre": "Casual Dine",
    "type": "Cafe",
    "caption": "Pan-Asian Restaurant",
    "multiOutlet": false,
    "logo": "https://s3.ap-south-1.amazonaws.com/btoc-ecom-prod/03adfc97-bf90-4d11-9f16-356da037e98c/HTMLPage/af602aa6-283c-11f1-a0a9-1f9a12f54e7b/Zushi.png"
  }
];

export const customerTestimonials: CustomerTestimonial[] = [
  {
    "brandName": "Hatke Vada",
    "brandLogo": "https://s3.ap-south-1.amazonaws.com/btoc-ecom-prod/03adfc97-bf90-4d11-9f16-356da037e98c/HTMLPage/58baf394-2839-11f1-974a-cbd2bbe2fc20/Hatke%20Vada.png",
    "segment": "QSR",
    "quote": "We've been using Recaho POS for over 2 years across 150 outlets in India, and it has truly made managing operations simple. The system is user-friendly, allowing us to easily track sales and performance in real-time across all locations. It has streamlined our processes, ensuring smooth and efficient operations. Also, they provided us with a dedicated account manager to manage all our setups and menu across locations and Swiggy/Zomato.",
    "ownerName": "Aditya Malpani",
    "ownerRole": "Owner & Founder"
  },
  {
    "brandName": "Terrace",
    "brandLogo": "https://s3.ap-south-1.amazonaws.com/btoc-ecom-prod/03adfc97-bf90-4d11-9f16-356da037e98c/HTMLPage/90a586d0-2839-11f1-a8f2-65fb267603be/The%20Terrace.png",
    "segment": "Chef-driven Pub",
    "quote": "Recaho is like the next great kitchen tool or the next great process for waiting on tables. We've been able to improve our service efficiency and turn around time by implementing their Captain App clubbed with their Kitchen Display System. When you have a point-of-sale system that works for you, it makes a big impact.",
    "ownerName": "Gaurav Choksey",
    "ownerRole": "Director"
  },
  {
    "brandName": "Brijwasi Sweets",
    "brandLogo": "https://s3.ap-south-1.amazonaws.com/btoc-ecom-prod/03adfc97-bf90-4d11-9f16-356da037e98c/HTMLPage/90a586db-2839-11f1-a8f2-65fb267603be/Brijwasi.png",
    "segment": "Sweets",
    "quote": "I'm thoroughly impressed with Recaho's POS system! It's incredibly user-friendly, affordable, and packed with features. The on-demand reporting is a game-changer. Making changes and edits is seamless, and their support team is always quick to respond to any questions or issues. Highly recommend!",
    "ownerName": "Anuj Goyal",
    "ownerRole": "Owner"
  },
  {
    "brandName": "Akan",
    "brandLogo": "https://s3.ap-south-1.amazonaws.com/btoc-ecom-prod/03adfc97-bf90-4d11-9f16-356da037e98c/HTMLPage/884e43f1-283e-11f1-9aab-4ba85aa76ea7/Akan.png",
    "segment": "Large Hyderabad Club",
    "quote": "We have a very large setup of more than 400 tables and 20 stations. We were skeptical about the capability of Recaho to handle such a large setup. But to our surprise they not only scaled beautifully, they helped us improve our efficiency. By equipping our servers with Recaho Captain App, we're doing at least two extra turns per night, that equates to extra revenue and servers are earning 25 to 30 more tips.",
    "ownerName": "Nihal Gurrala",
    "ownerRole": "CEO"
  },
  {
    "brandName": "Vice",
    "brandLogo": "https://s3.ap-south-1.amazonaws.com/btoc-ecom-prod/03adfc97-bf90-4d11-9f16-356da037e98c/HTMLPage/dceea72a-283d-11f1-ad5d-7db8fbfaedec/Vice.png",
    "segment": "Global Tapas Bar",
    "quote": "Recaho is simple to use and has everything we need - actually, it has even more than what we need, so we know our restaurant can grow with Recaho. Their Prepaid card system helps us in managing our weekend crowd seamlessly, ensuring a delightful experience to our guests and stress free operations to our team.",
    "ownerName": "Gaurav Choksey",
    "ownerRole": "Founder"
  },
  {
    "brandName": "Anju Coco",
    "brandLogo": "https://s3.ap-south-1.amazonaws.com/btoc-ecom-prod/03adfc97-bf90-4d11-9f16-356da037e98c/HTMLPage/300ea150-283c-11f1-b97d-f1389d89d3b0/Anju%20Coco.png",
    "segment": "Resto-Andaman",
    "quote": "Recaho is a very good software and simple to use. All the functionality we need is available in the software. Our restaurant is named Anju Coco, one of the top restaurants in Andaman. With Recaho, the functionality works very smoothly. We are getting proper analysis of our business. I request you to definitely try it.",
    "ownerName": "Pradeep Janveja",
    "ownerRole": "Founder"
  },
  {
    "brandName": "The Malabar South Cafe",
    "brandLogo": "",
    "segment": "Cafe",
    "quote": "I have been using Merchant App for quite some time now. The interface is easy and user friendly. Able to get the required data in just a few clicks. Sharik from the team has been completely helpful and supportive. In case of any doubts he makes sure that the solution is provided as soon as possible. Overall it was a great experience. I recommend the app.",
    "ownerName": "Joes Alexander",
    "ownerRole": "Founder"
  },
  {
    "brandName": "Hotel Gandharva",
    "brandLogo": "",
    "segment": "Hotel",
    "quote": "10/10 to RECAHO for its UI and features. Honestly, we find everything we need for our restaurant on this platform. It's incredible. Other integrations and support are great. They keep coming up with new updates and new features which are a must with today's changing demand. Thanks team Recaho! Also if you have online ordering orders, they have integrations with Zomato, Swiggy, Magicpin etc.",
    "ownerName": "Anand Virkar",
    "ownerRole": "Founder"
  },
  {
    "brandName": "Maitri Park Cafe",
    "brandLogo": "",
    "segment": "Cafe",
    "quote": "I have been using Recaho for almost 2 years. In my experience, it is the best POS I have ever used. I have tried other POS too before but Recaho is so easy and convenient, its integrations are well planned, and it took me barely some time to learn. The best part is it is super affordable. Anybody looking for restaurant management software should blindly use this. I feel they have made very well thought out and complete software.",
    "ownerName": "Sandeep Chiplunkar",
    "ownerRole": "Founder"
  }
];

export const customerCaseStudies: CaseStudy[] = [
  {
    "title": "Hatke Vada Scales to 150+ Outlets with Centralised Recaho Cloud POS",
    "brand": "Hatke Vada",
    "format": "Quick Service Chain (QSR)",
    "outlets": "150+ Outlets across India",
    "results": [
      "Real-time consolidated sales & inventory reporting across all 150+ stores",
      "Swiggy & Zomato direct integration eliminating tablet clutter",
      "Dedicated account manager for instant menu updates and setup"
    ],
    "quote": "We've been using Recaho POS for over 2 years across 150 outlets in India, and it has truly made managing operations simple. The system is user-friendly, allowing us to easily track sales and performance in real-time across all locations.",
    "author": "Aditya Malpani",
    "role": "Owner & Founder, Hatke Vada"
  },
  {
    "title": "Terrace Cut Turnaround Time by 40% with Captain App & KDS",
    "brand": "Terrace",
    "format": "Chef-driven Pub & Brewery",
    "outlets": "High-Volume Dine-in & Bar",
    "results": [
      "Captains take orders table-side on Android handhelds without paper KOTs",
      "Orders routed immediately to bar and kitchen display stations",
      "40% faster table turn times during peak weekend rushes"
    ],
    "quote": "Recaho is like the next great kitchen tool or the next great process for waiting on tables. We've been able to improve our service efficiency and turn around time by implementing their Captain App clubbed with their Kitchen Display System.",
    "author": "Gaurav Choksey",
    "role": "Director, Terrace"
  },
  {
    "title": "Brijwasi Sweets Streamlines Multi-Counter Billing & Weight Scale POS",
    "brand": "Brijwasi Sweets",
    "format": "Traditional Sweets & Confectionery",
    "outlets": "Multi-Counter High-Footfall Retail",
    "results": [
      "Weighing scale barcode integration for rapid per-gram item billing",
      "On-demand inventory tracking minimizing wastage on fresh sweets",
      "Seamless shift management and cash drawer reconciliation"
    ],
    "quote": "I'm thoroughly impressed with Recaho's POS system! It's incredibly user-friendly, affordable, and packed with features. The on-demand reporting is a game-changer.",
    "author": "Anuj Goyal",
    "role": "Owner, Brijwasi Sweets"
  }
];

export const customerMetrics = {
  businesses: "15,000+",
  countries: "18+",
  cities: "300+",
  uptime: "99.998%",
  outletsManaged: "25,000+",
  ordersProcessedDaily: "500,000+"
};
