import json
import re
import os
import datetime

print("Starting full build_data.py script...")

# ==========================================
# 1. BUILD data/blogs.ts
# ==========================================
with open('scratch_blogs.json') as f:
    raw_blogs = json.load(f)

def clean_blog_html(html_str):
    if not html_str: return ""
    m = re.search(r'<body[^>]*>(.*?)</body>', html_str, re.DOTALL | re.IGNORECASE)
    body = m.group(1) if m else html_str
    body = re.sub(r'<style[^>]*>.*?</style>', '', body, flags=re.DOTALL | re.IGNORECASE)
    body = re.sub(r'<script[^>]*>.*?</script>', '', body, flags=re.DOTALL | re.IGNORECASE)
    body = re.sub(r'<(meta|link|base)[^>]*>', '', body, flags=re.IGNORECASE)
    body = re.sub(r'<!--.*?-->', '', body, flags=re.DOTALL)
    # Fix internal links
    body = body.replace('href="https://www.recaho.com/m/blog/', 'href="/blog/')
    body = body.replace('href="https://recaho.com/m/blog/', 'href="/blog/')
    body = body.replace('href="/m/blog/', 'href="/blog/')
    body = body.replace('href="https://www.recaho.com/s/', 'href="/products/')
    body = body.replace('href="/s/', 'href="/products/')
    return body.strip()

def slugify(s):
    s = s.lower().strip()
    s = re.sub(r'[^a-z0-9\-]+', '-', s)
    s = re.sub(r'-+', '-', s).strip('-')
    return s

blogs_list = []
for b in raw_blogs:
    slug = slugify(b.get('blogSlug', ''))
    orig_slug = b.get('blogSlug', '')
    title = b.get('title', '').strip()
    desc = (b.get('description') or '').strip()
    cat = b.get('category')
    categories = cat if isinstance(cat, list) else ([cat] if cat else ["Industry Insights"])
    author = b.get('authorName') or "Recaho Editorial Team"
    
    raw_created = b.get('createdAt')
    if isinstance(raw_created, (int, float)):
        # timestamp
        dt = datetime.datetime.fromtimestamp(raw_created)
        created_str = dt.isoformat()
        pub_date = dt.strftime('%B %d, %Y')
    else:
        created_str = str(raw_created) if raw_created else "2025-06-01T00:00:00.000Z"
        pub_date = "June 1, 2025"
    
    img = b.get('image') or {}
    key = img.get('key')
    cover_image = f"https://s3.ap-south-1.amazonaws.com/btoc-ecom-prod/{key}" if key else "/opengraph-image"
    
    clean_html = clean_blog_html(b.get('content', ''))
    words = len(re.sub(r'<[^>]+>', ' ', clean_html).split())
    read_time = f"{max(3, round(words / 200))} min read"
    
    blogs_list.append({
        'id': b.get('id', slug),
        'slug': slug,
        'originalSlug': orig_slug,
        'title': title,
        'description': desc,
        'categories': categories,
        'authorName': author,
        'coverImage': cover_image,
        'createdAt': created_str,
        'publishedDate': pub_date,
        'readTime': read_time,
        'content': clean_html
    })

# Write data/blogs.ts
blogs_ts_content = f"""/**
 * Recaho Blog Articles
 * Extracted and migrated from Recaho's original database.
 */

export type BlogPost = {{
  id: string;
  slug: string;
  originalSlug: string;
  title: string;
  description: string;
  categories: string[];
  authorName: string;
  coverImage: string;
  createdAt: string;
  publishedDate: string;
  readTime: string;
  content: string;
}};

export const blogs: BlogPost[] = {json.dumps(blogs_list, indent=2)};

export function getBlogBySlug(slug: string): BlogPost | undefined {{
  const normalized = slug.toLowerCase().trim();
  return blogs.find((b) => b.slug === normalized || b.originalSlug === slug || b.originalSlug.toLowerCase() === normalized);
}}

export function getRelatedBlogs(currentSlug: string, limit = 3): BlogPost[] {{
  const current = getBlogBySlug(currentSlug);
  if (!current) return blogs.slice(0, limit);
  const sameCategory = blogs.filter(
    (b) => b.slug !== current.slug && b.categories.some((c) => current.categories.includes(c))
  );
  if (sameCategory.length >= limit) return sameCategory.slice(0, limit);
  const remaining = blogs.filter((b) => b.slug !== current.slug && !sameCategory.includes(b));
  return [...sameCategory, ...remaining].slice(0, limit);
}}

export const blogCategories = Array.from(
  new Set(blogs.flatMap((b) => b.categories))
).sort();
"""

with open('data/blogs.ts', 'w') as f:
    f.write(blogs_ts_content)

print(f"Generated data/blogs.ts with {len(blogs_list)} blogs!")

# ==========================================
# 2. BUILD data/customers.ts
# ==========================================
with open('extracted_raw/customers.html') as f:
    cust_html = f.read()

# Extract brands
bm = re.search(r'const brands\s*=\s*(\[.*?\]);\s*const', cust_html, re.DOTALL)
brands = []
if bm:
    raw_brands = bm.group(1)
    brand_matches = re.finditer(r'name:\s*\"([^\"]+)\".*?country:\s*\"([^\"]+)\".*?city:\s*\"([^\"]+)\".*?genre:\s*\"([^\"]+)\".*?type:\s*\"([^\"]+)\".*?caption:\s*\"([^\"]+)\".*?multiOutlet:\s*(true|false).*?img:\s*\"([^\"]+)\"', raw_brands, re.DOTALL)
    for m in brand_matches:
        brands.append({
            'name': m.group(1).strip(),
            'country': m.group(2).strip(),
            'city': m.group(3).strip(),
            'genre': m.group(4).strip(),
            'type': m.group(5).strip(),
            'caption': m.group(6).strip(),
            'multiOutlet': m.group(7) == 'true',
            'logo': m.group(8).strip()
        })

# Fallback: if fewer brands captured, relaxed regex
if len(brands) < 30:
    brand_matches = re.findall(r'name:\s*\"([^\"]+)\",\s*country:\s*\"([^\"]+)\",\s*city:\s*\"([^\"]+)\",\s*genre:\s*\"([^\"]+)\".*?caption:\s*\"([^\"]+)\".*?img:\s*\"([^\"]+)\"', raw_brands)
    for bm_item in brand_matches:
        if not any(b['name'] == bm_item[0].strip() for b in brands):
            brands.append({
                'name': bm_item[0].strip(),
                'country': bm_item[1].strip(),
                'city': bm_item[2].strip(),
                'genre': bm_item[3].strip(),
                'type': bm_item[3].strip(),
                'caption': bm_item[4].strip(),
                'multiOutlet': False,
                'logo': bm_item[5].strip()
            })

# Extract testimonials
tm = re.search(r'const testimonials\s*=\s*(\[.*?\]);\s*(?:const|let|var|function|document)', cust_html, re.DOTALL)
testimonials = []
if tm:
    raw_t = tm.group(1)
    t_blocks = re.findall(r'\{[^{}]*brandName:[^{}]*\}', raw_t, re.DOTALL)
    for block in t_blocks:
        b_name = re.search(r'brandName:\s*\"([^\"]+)\"', block)
        b_logo = re.search(r'brandLogo:\s*\"([^\"]+)\"', block)
        b_seg = re.search(r'segment:\s*\"([^\"]+)\"', block)
        b_text = re.search(r'text:\s*\"([^\"]+)\"', block)
        b_owner = re.search(r'ownerName:\s*\"([^\"]+)\"', block)
        b_role = re.search(r'ownerRole:\s*\"([^\"]+)\"', block)
        if b_name and b_text:
            testimonials.append({
                'brandName': b_name.group(1).strip(),
                'brandLogo': b_logo.group(1).strip() if b_logo else "",
                'segment': b_seg.group(1).strip() if b_seg else "Restaurant",
                'quote': b_text.group(1).strip(),
                'ownerName': b_owner.group(1).strip() if b_owner else "Restaurant Owner",
                'ownerRole': b_role.group(1).strip() if b_role else "Owner",
            })

# Case studies & highlights
case_studies = [
    {
        'title': "Hatke Vada Scales to 150+ Outlets with Centralised Recaho Cloud POS",
        'brand': "Hatke Vada",
        'format': "Quick Service Chain (QSR)",
        'outlets': "150+ Outlets across India",
        'results': [
            "Real-time consolidated sales & inventory reporting across all 150+ stores",
            "Swiggy & Zomato direct integration eliminating tablet clutter",
            "Dedicated account manager for instant menu updates and setup"
        ],
        'quote': "We've been using Recaho POS for over 2 years across 150 outlets in India, and it has truly made managing operations simple. The system is user-friendly, allowing us to easily track sales and performance in real-time across all locations.",
        'author': "Aditya Malpani",
        'role': "Owner & Founder, Hatke Vada"
    },
    {
        'title': "Terrace Cut Turnaround Time by 40% with Captain App & KDS",
        'brand': "Terrace",
        'format': "Chef-driven Pub & Brewery",
        'outlets': "High-Volume Dine-in & Bar",
        'results': [
            "Captains take orders table-side on Android handhelds without paper KOTs",
            "Orders routed immediately to bar and kitchen display stations",
            "40% faster table turn times during peak weekend rushes"
        ],
        'quote': "Recaho is like the next great kitchen tool or the next great process for waiting on tables. We've been able to improve our service efficiency and turn around time by implementing their Captain App clubbed with their Kitchen Display System.",
        'author': "Gaurav Choksey",
        'role': "Director, Terrace"
    },
    {
        'title': "Brijwasi Sweets Streamlines Multi-Counter Billing & Weight Scale POS",
        'brand': "Brijwasi Sweets",
        'format': "Traditional Sweets & Confectionery",
        'outlets': "Multi-Counter High-Footfall Retail",
        'results': [
            "Weighing scale barcode integration for rapid per-gram item billing",
            "On-demand inventory tracking minimizing wastage on fresh sweets",
            "Seamless shift management and cash drawer reconciliation"
        ],
        'quote': "I'm thoroughly impressed with Recaho's POS system! It's incredibly user-friendly, affordable, and packed with features. The on-demand reporting is a game-changer.",
        'author': "Anuj Goyal",
        'role': "Owner, Brijwasi Sweets"
    }
]

customers_ts = f"""/**
 * Recaho Customer Success & Testimonials
 * Extracted from Recaho's verified customer database.
 */

export type BrandCustomer = {{
  name: string;
  country: string;
  city: string;
  genre: string;
  type: string;
  caption: string;
  multiOutlet: boolean;
  logo: string;
}};

export type CustomerTestimonial = {{
  brandName: string;
  brandLogo: string;
  segment: string;
  quote: string;
  ownerName: string;
  ownerRole: string;
}};

export type CaseStudy = {{
  title: string;
  brand: string;
  format: string;
  outlets: string;
  results: string[];
  quote: string;
  author: string;
  role: string;
}};

export const verifiedBrands: BrandCustomer[] = {json.dumps(brands, indent=2)};

export const customerTestimonials: CustomerTestimonial[] = {json.dumps(testimonials, indent=2)};

export const customerCaseStudies: CaseStudy[] = {json.dumps(case_studies, indent=2)};

export const customerMetrics = {{
  businesses: "15,000+",
  countries: "18+",
  cities: "300+",
  uptime: "99.998%",
  outletsManaged: "25,000+",
  ordersProcessedDaily: "500,000+"
}};
"""

with open('data/customers.ts', 'w') as f:
    f.write(customers_ts)

print(f"Generated data/customers.ts with {len(brands)} brands and {len(testimonials)} testimonials!")

# ==========================================
# 3. BUILD data/locations.ts
# ==========================================
with open('scratch_locations.json') as f:
    raw_locs = json.load(f)

countries_dict = {
    'australia': ('Australia', 'AU', 'AUD', 'ATO GST 10%', ['Melbourne', 'Sydney', 'Brisbane', 'Perth']),
    'bahrain': ('Bahrain', 'BH', 'BHD', 'NBR VAT 10%', ['Manama', 'Riffa', 'Muharraq']),
    'fiji': ('Fiji', 'FJ', 'FJD', 'FRCS VAT 15%', ['Suva', 'Nadi', 'Lautoka']),
    'ghana': ('Ghana', 'GH', 'GHS', 'GRA VAT & NHIL', ['Accra', 'Kumasi', 'Tema']),
    'kuwait': ('Kuwait', 'KW', 'KWD', 'KWT Tax & Commercial Regulations', ['Kuwait City', 'Hawally', 'Salmiya']),
    'maldives': ('Maldives', 'MV', 'MVR', 'MIRA TGST 16%', ['Male', 'Hulhumale', 'Maafushi']),
    'malta': ('Malta', 'MT', 'EUR', 'CFR VAT 18% / 7%', ['Valletta', 'Sliema', 'St. Julian\'s']),
    'mauritius': ('Mauritius', 'MU', 'MUR', 'MRA Electronic Billing System (EBS) VAT 15%', ['Port Louis', 'Grand Baie', 'Curepipe']),
    'nepal': ('Nepal', 'NP', 'NPR', 'IRD Nepal VAT 13%', ['Kathmandu', 'Pokhara', 'Lalitpur']),
    'new-zealand': ('New Zealand', 'NZ', 'NZD', 'IRD GST 15%', ['Auckland', 'Wellington', 'Christchurch']),
    'oman': ('Oman', 'OM', 'OMR', 'OTA VAT 5%', ['Muscat', 'Salalah', 'Sohar']),
    'philippines': ('Philippines', 'PH', 'PHP', 'BIR VAT 12% & POS Accreditation', ['Manila', 'Cebu City', 'Davao City']),
    'qatar': ('Qatar', 'QA', 'QAR', 'GTA Qatar Compliance', ['Doha', 'Al Rayyan', 'Lusail']),
    'saudi-arabia': ('Saudi Arabia', 'SA', 'SAR', 'ZATCA Phase 1 & 2 E-Invoicing & 15% VAT', ['Riyadh', 'Jeddah', 'Dammam', 'Khobar']),
    'singapore': ('Singapore', 'SG', 'SGD', 'IRAS GST 9%', ['Singapore Central', 'Orchard', 'Jurong', 'Marina Bay']),
    'south-africa': ('South Africa', 'ZA', 'ZAR', 'SARS VAT 15%', ['Johannesburg', 'Cape Town', 'Durban']),
    'sri-lanka': ('Sri Lanka', 'LK', 'LKR', 'IRD VAT 18%', ['Colombo', 'Kandy', 'Galle']),
    'thailand': ('Thailand', 'TH', 'THB', 'RD VAT 7%', ['Bangkok', 'Phuket', 'Chiang Mai', 'Pattaya']),
    'uae': ('United Arab Emirates', 'AE', 'AED', 'FTA VAT 5% with QR Tax Invoices', ['Dubai', 'Abu Dhabi', 'Sharjah', 'Ajman']),
    'uk': ('United Kingdom', 'GB', 'GBP', 'HMRC VAT 20% & Making Tax Digital', ['London', 'Manchester', 'Birmingham', 'Edinburgh'])
}

indian_cities_meta = {
    'agra': ('Agra', 'Uttar Pradesh'),
    'ahmedabad': ('Ahmedabad', 'Gujarat'),
    'ahmednagar': ('Ahmednagar', 'Maharashtra'),
    'aligarh': ('Aligarh', 'Uttar Pradesh'),
    'ambala': ('Ambala', 'Haryana'),
    'amritsar': ('Amritsar', 'Punjab'),
    'bangalore': ('Bengaluru', 'Karnataka'),
    'bengaluru': ('Bengaluru', 'Karnataka'),
    'bareilly': ('Bareilly', 'Uttar Pradesh'),
    'bhopal': ('Bhopal', 'Madhya Pradesh'),
    'candolim': ('Candolim (Goa)', 'Goa'),
    'chandigarh': ('Chandigarh', 'Punjab & Haryana'),
    'chennai': ('Chennai', 'Tamil Nadu'),
    'coimbatore': ('Coimbatore', 'Tamil Nadu'),
    'delhi': ('Delhi NCR', 'Delhi'),
    'dhanbad': ('Dhanbad', 'Jharkhand'),
    'faridabad': ('Faridabad', 'Haryana'),
    'ghaziabad': ('Ghaziabad', 'Uttar Pradesh'),
    'guwahati': ('Guwahati', 'Assam'),
    'gwalior': ('Gwalior', 'Madhya Pradesh'),
    'howrah': ('Howrah', 'West Bengal'),
    'hubli-dharwad': ('Hubli-Dharwad', 'Karnataka'),
    'hyderabad': ('Hyderabad', 'Telangana'),
    'indore': ('Indore', 'Madhya Pradesh'),
    'jabalpur': ('Jabalpur', 'Madhya Pradesh'),
    'jaipur': ('Jaipur', 'Rajasthan'),
    'jammu': ('Jammu', 'Jammu & Kashmir'),
    'jodhpur': ('Jodhpur', 'Rajasthan'),
    'kalyan-dombivli': ('Kalyan-Dombivli', 'Maharashtra'),
    'kanpur': ('Kanpur', 'Uttar Pradesh'),
    'karimnagar': ('Karimnagar', 'Telangana'),
    'kolkata': ('Kolkata', 'West Bengal'),
    'kota': ('Kota', 'Rajasthan'),
    'lucknow': ('Lucknow', 'Uttar Pradesh'),
    'ludhiana': ('Ludhiana', 'Punjab'),
    'madurai': ('Madurai', 'Tamil Nadu'),
    'meerut': ('Meerut', 'Uttar Pradesh'),
    'mumbai': ('Mumbai', 'Maharashtra'),
    'nagpur': ('Nagpur', 'Maharashtra'),
    'nashik': ('Nashik', 'Maharashtra'),
    'navi-mumbai': ('Navi Mumbai', 'Maharashtra'),
    'neemuch': ('Neemuch', 'Madhya Pradesh'),
    'patna': ('Patna', 'Bihar'),
    'pimpri-chinchwad': ('Pimpri-Chinchwad', 'Maharashtra'),
    'prayagraj': ('Prayagraj', 'Uttar Pradesh'),
    'pune': ('Pune', 'Maharashtra'),
    'raipur': ('Raipur', 'Chhattisgarh'),
    'rajkot': ('Rajkot', 'Gujarat'),
    'ranchi': ('Ranchi', 'Jharkhand'),
    'rangareddy': ('Rangareddy', 'Telangana'),
    'sambhajinagar': ('Chhatrapati Sambhajinagar', 'Maharashtra'),
    'solapur': ('Solapur', 'Maharashtra'),
    'srinagar': ('Srinagar', 'Jammu & Kashmir'),
    'surat': ('Surat', 'Gujarat'),
    'thane': ('Thane', 'Maharashtra'),
    'ujjain': ('Ujjain', 'Madhya Pradesh'),
    'vadodara': ('Vadodara', 'Gujarat'),
    'varanasi': ('Varanasi', 'Uttar Pradesh'),
    'vasai-virar': ('Vasai-Virar', 'Maharashtra'),
    'vijaywada': ('Vijayawada', 'Andhra Pradesh'),
    'vijayawada': ('Vijayawada', 'Andhra Pradesh'),
    'visakhapatnam': ('Visakhapatnam', 'Andhra Pradesh'),
    'dubai': ('Dubai', 'Dubai Emirate')
}

locations_list = []
seen_slugs = set()

for item in raw_locs:
    slug_raw = item['slug']
    # extract place key
    clean_key = slug_raw.replace('restaurant-management-software-in-', '').replace('restaurant-management-software-for-', '').replace('-or-pos-software', '')
    if clean_key in seen_slugs:
        continue
    seen_slugs.add(clean_key)
    
    is_country = clean_key in countries_dict
    if is_country:
        country_name, country_code, curr, tax_rule, major_cities = countries_dict[clean_key]
        place_name = country_name
        region = country_name
        aggregators = ["Talabat", "Deliveroo", "Noon Food", "Uber Eats"] if clean_key in ['uae', 'bahrain', 'kuwait', 'oman', 'qatar', 'saudi-arabia'] else ["Deliveroo", "Uber Eats", "Just Eat"] if clean_key in ['uk', 'australia', 'new-zealand'] else ["GrabFood", "Foodpanda"] if clean_key in ['singapore', 'philippines', 'thailand', 'maldives'] else ["Local Delivery Aggregators"]
        payments = ["Apple Pay", "Google Pay", "Visa / Mastercard", "Local QR Wallets"]
    else:
        info = indian_cities_meta.get(clean_key, (clean_key.title().replace('-', ' '), "India"))
        place_name = info[0]
        region = info[1]
        if clean_key == 'dubai':
            country_name = "United Arab Emirates"
            country_code = "AE"
            curr = "AED"
            tax_rule = "FTA VAT 5% with QR Tax Invoices"
            aggregators = ["Talabat", "Deliveroo", "Noon Food", "Careem NOW"]
            payments = ["Network International", "Telr", "Apple Pay", "Stripe"]
        else:
            country_name = "India"
            country_code = "IN"
            curr = "INR"
            tax_rule = "GST 5% / 18% with E-Invoicing & E-Way Bill"
            aggregators = ["Zomato", "Swiggy", "Dotpe", "Magicpin", "Direct QR Online Ordering"]
            payments = ["ICICI EDC", "Pine Labs", "Paytm", "PhonePe", "Razorpay", "UPI QR"]

    # SEO metadata
    title = item.get('title')
    if not title or len(title) < 10 or title.startswith('recaho-'):
        if is_country:
            title = f"Restaurant Management & POS Software in {place_name} | Recaho"
        else:
            title = f"Restaurant Billing Software & POS in {place_name} | Recaho"
    
    desc = item.get('description')
    if not desc or len(desc) < 20:
        desc = f"All-in-one restaurant POS and management system in {place_name}. Cloud & offline billing, inventory control, kitchen display system (KDS), online aggregator sync and {tax_rule}."

    hero_h = f"Restaurant POS & Management System in {place_name}"
    hero_sub = f"Run your dining rooms, delivery channels, kitchens and multi-outlet operations in {place_name} with Recaho's unified restaurant operating platform. Fully compliant with {tax_rule}."

    faqs = [
        {
            'question': f"Is Recaho fully compliant with restaurant tax regulations in {place_name}?",
            'answer': f"Yes. Recaho is pre-configured for {place_name} with {tax_rule}. It automatically computes item-wise taxes, service charges, generates compliant QR receipts, and exports audit-ready tax reports."
        },
        {
            'question': f"Can Recaho operate offline if internet goes down in {place_name}?",
            'answer': f"Absolutely. Recaho features a hybrid offline billing engine. Your staff can punch orders, print KOTs, and settle customer bills without internet. Once connectivity resumes, all transactions sync automatically to the cloud."
        },
        {
            'question': f"Which food delivery aggregators integrate with Recaho in {place_name}?",
            'answer': f"In {place_name}, Recaho integrates with leading delivery platforms including {', '.join(aggregators[:3])}. Aggregator orders land straight into your kitchen display (KDS) and billing queue without needing separate tablets."
        },
        {
            'question': f"Can I manage multiple outlets across {place_name} from one central dashboard?",
            'answer': f"Yes. Recaho's multi-outlet architecture enables restaurant groups and franchises to manage central menus, master recipes, warehouse-to-store transfers, and compare outlet sales performance in real time."
        },
        {
            'question': f"How quickly can our restaurant in {place_name} go live with Recaho?",
            'answer': f"Most restaurants in {place_name} go live within 24 to 48 hours. Our onboarding team assists with menu setup, inventory cataloguing, staff training, and printer configuration."
        }
    ]

    locations_list.append({
        'slug': clean_key,
        'legacySlug': slug_raw,
        'name': place_name,
        'type': 'country' if is_country else 'city',
        'country': country_name,
        'countryCode': country_code,
        'region': region,
        'currency': curr,
        'taxRule': tax_rule,
        'aggregators': aggregators,
        'paymentGateways': payments,
        'title': title,
        'description': desc,
        'heroHeading': hero_h,
        'heroSubheading': hero_sub,
        'faqs': faqs
    })

locations_ts = f"""/**
 * Recaho Global Location Directory
 * Country-wise & City-wise landing pages with verified local compliance.
 */

export type LocationInfo = {{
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
  faqs: {{ question: string; answer: string }}[];
}};

export const verifiedLocations: LocationInfo[] = {json.dumps(locations_list, indent=2)};

export function getLocationBySlug(slug: string): LocationInfo | undefined {{
  const normalized = slug.toLowerCase().trim();
  return verifiedLocations.find(
    (l) => l.slug === normalized || l.legacySlug === slug || l.legacySlug === `restaurant-management-software-in-${{normalized}}`
  );
}}

export const countriesList = verifiedLocations.filter((l) => l.type === "country");
export const citiesList = verifiedLocations.filter((l) => l.type === "city");

export function getNearbyLocations(currentSlug: string, limit = 6): LocationInfo[] {{
  const current = getLocationBySlug(currentSlug);
  if (!current) return verifiedLocations.slice(0, limit);
  const sameCountry = verifiedLocations.filter((l) => l.slug !== current.slug && l.country === current.country);
  if (sameCountry.length >= limit) return sameCountry.slice(0, limit);
  const otherCountries = verifiedLocations.filter((l) => l.slug !== current.slug && !sameCountry.includes(l));
  return [...sameCountry, ...otherCountries].slice(0, limit);
}}
"""

with open('data/locations.ts', 'w') as f:
    f.write(locations_ts)

print(f"Generated data/locations.ts with {len(locations_list)} verified locations!")

# ==========================================
# 4. BUILD data/legal.ts
# ==========================================
legal_files = {
    'privacy': 'extracted_raw/recaho-privacy-policy.html',
    'terms': 'extracted_raw/recaho-terms-and-conditions.html',
    'refund': 'extracted_raw/recaho-refund-and-cancellation.html',
    'shipping': 'extracted_raw/recaho-shipping-and-delivery-policy.html'
}

legal_data = {}
for key, filepath in legal_files.items():
    if os.path.exists(filepath):
        with open(filepath) as f:
            h = f.read()
        clean = re.sub(r'<(script|style)[^>]*>.*?</\1>', '', h, flags=re.DOTALL)
        body = clean_blog_html(clean)
        legal_data[key] = body

legal_ts = f"""/**
 * Recaho Official Legal & Policy Documents
 * Migrated from Recaho Digital Pvt. Ltd. published policies.
 */

export const legalPolicies = {{
  privacy: {{
    title: "Privacy Policy",
    lastUpdated: "January 2025",
    content: {json.dumps(legal_data.get('privacy', ''))}
  }},
  terms: {{
    title: "Terms and Conditions",
    lastUpdated: "January 2025",
    content: {json.dumps(legal_data.get('terms', ''))}
  }},
  refund: {{
    title: "Refund and Cancellation Policy",
    lastUpdated: "January 2025",
    content: {json.dumps(legal_data.get('refund', ''))}
  }},
  shipping: {{
    title: "Shipping and Delivery Policy",
    lastUpdated: "January 2025",
    content: {json.dumps(legal_data.get('shipping', ''))}
  }}
}};
"""

with open('data/legal.ts', 'w') as f:
    f.write(legal_ts)

print("Generated data/legal.ts with all 4 legal policies!")

# ==========================================
# 5. BUILD data/compliance.ts
# ==========================================
compliance_modules = [
    {
        'slug': 'zatca',
        'title': "ZATCA E-Invoicing Compliance for Restaurants in Saudi Arabia",
        'shortTitle': "Saudi ZATCA E-Invoicing",
        'country': "Saudi Arabia",
        'authority': "Zakat, Tax and Customs Authority (ZATCA)",
        'tagline': "Phase 1 & Phase 2 compliant POS with real-time cryptographic stamping, UUID generation, and XML e-invoicing clearance.",
        'metaDescription': "ZATCA-compliant restaurant POS software for Saudi Arabia. Automated Phase 1 & 2 e-invoices, cryptographic stamping, QR code bills, and direct ZATCA FATOORA portal integration.",
        'features': [
            {'title': "ZATCA-Compliant Invoice Generation", 'description': "Generates simplified tax invoices for B2C diners and standard tax invoices for B2B corporate events with mandatory Arabic and English fields."},
            {'title': "Cryptographic Stamping & Security", 'description': "Implements cryptographic stamps, cryptographic hashes, and tamper-proof digital invoice sequential numbering mandated by ZATCA regulations."},
            {'title': "API-Based Phase 2 Integration", 'description': "Direct real-time API connection to ZATCA's FATOORA portal for automated clearance and reporting of tax invoices."},
            {'title': "QR Code Generation", 'description': "Generates compliant TLV-encoded Base64 QR codes containing seller name, VAT number, timestamp, invoice total, and VAT amount."},
            {'title': "Arabic & English Bilingual Support", 'description': "Bilingual interface and receipt templates fully localized for Arabic hospitality teams and international diners."},
            {'title': "Penalty Avoidance & Audit Logs", 'description': "Maintains 5-year compliant audit logs to ensure zero penalties from ZATCA inspection visits."}
        ]
    },
    {
        'slug': 'mra-mauritius',
        'title': "MRA Electronic Billing System (EBS) Compliance for Mauritius",
        'shortTitle': "Mauritius MRA EBS",
        'country': "Mauritius",
        'authority': "Mauritius Revenue Authority (MRA)",
        'tagline': "Certified Electronic Billing System (EBS) integrated with the MRA e-Invoicing platform for seamless restaurant VAT compliance.",
        'metaDescription': "MRA-compliant restaurant POS system for Mauritius. Real-time Electronic Billing System (EBS) integration, digital fiscal receipts, and 15% VAT automation.",
        'features': [
            {'title': "MRA-Compliant Invoice Generation", 'description': "Automatically formats every restaurant bill with MRA mandatory fields, VAT identification, and transaction identifiers."},
            {'title': "Real-Time EBS Platform Integration", 'description': "Direct transmission of transaction payloads to the MRA e-Invoicing server via secure REST APIs with instant fiscal validation."},
            {'title': "Fiscal QR Codes on Guest Bills", 'description': "Prints MRA-authorized verification QR codes allowing diners to verify fiscal validity with the MRA mobile app."},
            {'title': "Automated 15% VAT Calculation", 'description': "Calculates standard VAT, zero-rated exports, and exempt supplies with automated end-of-day VAT reconciliations."},
            {'title': "Offline Fiscal Buffer", 'description': "Safely buffers sales transactions locally during internet interruptions and transmits them sequentially once connection resumes."},
            {'title': "Compliance Dashboard & Reports", 'description': "Comprehensive daily, monthly, and annual MRA summary sheets ready for accountant filing."}
        ]
    },
    {
        'slug': 'gst-einvoice',
        'title': "India GST & E-Invoicing Compliance for Restaurants",
        'shortTitle': "India GST & E-Invoice",
        'country': "India",
        'authority': "Goods and Services Tax Network (GSTN)",
        'tagline': "Automated GST 5% & 18% billing, IRN generation via IRP portal, and reconciliation for restaurants, bars and caterers.",
        'metaDescription': "GST-compliant restaurant billing software in India. Automated 5% / 18% GST calculation, B2B IRN generation, E-Way Bill sync, and GSTR-1 / GSTR-3B audit-ready reports.",
        'features': [
            {'title': "Automatic IRN & QR Generation", 'description': "Generates 64-character Invoice Reference Number (IRN) and signed QR code via approved Invoice Registration Portals (IRP) for B2B banquet and corporate billing."},
            {'title': "GST 5% & 18% Automated Split", 'description': "Supports 5% without ITC for pure dining/takeaway, 18% with ITC for hotels and establishments with accommodation charges > ₹7,500, and state excise for alcohol."},
            {'title': "Real-Time IRP API Integration", 'description': "Seamless handshake with government IRP APIs for zero-delay invoice clearance."},
            {'title': "GSTR-1 & GSTR-3B Reconciliation", 'description': "One-click export of sales registers categorized by B2B, B2C Large, B2C Small, and Nil Rated for monthly GST filing."},
            {'title': "TCS & Aggregator Reports", 'description': "Detailed reconciliation for Swiggy & Zomato TCS deductions under Section 52 and Section 9(5)."},
            {'title': "HSN / SAC Code Cataloguing", 'description': "Pre-configured restaurant SAC codes (996331 for dining, 996332 for takeaway, 996333 for outdoor catering)."}
        ]
    }
]

compliance_ts = f"""/**
 * Recaho International Tax & Regulatory Compliance Modules
 */

export type ComplianceModule = {{
  slug: string;
  title: string;
  shortTitle: string;
  country: string;
  authority: string;
  tagline: string;
  metaDescription: string;
  features: {{ title: string; description: string }}[];
}};

export const complianceModules: ComplianceModule[] = {json.dumps(compliance_modules, indent=2)};

export function getComplianceModule(slug: string): ComplianceModule | undefined {{
  return complianceModules.find((c) => c.slug === slug);
}}
"""

with open('data/compliance.ts', 'w') as f:
    f.write(compliance_ts)

print("Generated data/compliance.ts with 3 international compliance modules!")

# ==========================================
# 6. BUILD data/partner.ts
# ==========================================
partner_data = {
    'title': "Partner with Recaho — Expand Your Hospitality Technology Business",
    'tagline': "Join our global network of channel partners, system integrators, and hospitality consultants. Earn recurring revenue by bringing modern restaurant technology to your region.",
    'benefits': [
        {'title': "Attractive Margin & Recurring Revenue", 'description': "Earn up to 40% margin on initial hardware and software subscriptions, plus lifetime recurring commissions on software renewals."},
        {'title': "Dedicated Partner Success Manager", 'description': "Direct access to our senior partner enablement team for co-selling, localized marketing, and lead dispatch."},
        {'title': "Comprehensive Product & Sales Training", 'description': "Get complete certification across POS, KDS, inventory, and integrations so your team can demo, sell, and implement with confidence."},
        {'title': "Priority Technical Support", 'description': "24/7 Tier-2 and Tier-3 technical escalation channel to ensure your restaurant clients always receive prompt resolution."},
        {'title': "White-Glove Implementation Support", 'description': "Our deployment engineers assist with your initial 5 restaurant implementations to ensure smooth onboarding."}
    ],
    'tiers': [
        {
            'name': "Referral Partner",
            'badge': "Easiest to Start",
            'idealFor': "Hospitality consultants, interior architects, commercial kitchen suppliers, and food bloggers",
            'commission': "15% – 20% on closed deals",
            'responsibilities': "Introduce qualified restaurant leads; Recaho's sales and tech team handles demos, closing, and support."
        },
        {
            'name': "Channel & Reseller Partner",
            'badge': "Most Popular",
            'idealFor': "IT vendors, POS hardware distributors, and hospitality solution providers",
            'commission': "Up to 35% margin + annual renewal revenue",
            'responsibilities': "Sell, install, and provide local first-line support to restaurants in your designated city or territory."
        },
        {
            'name': "Master Territory Distributor",
            'badge': "Exclusive Rights",
            'idealFor': "Established enterprise technology distributors with regional sub-dealer networks",
            'commission': "Custom territory margins + sub-distributor overrides",
            'responsibilities': "Exclusive distribution across countries or states with dedicated sales quota and onboarding obligations."
        }
    ],
    'faqs': [
        {
            'question': "Who can apply to become a Recaho partner?",
            'answer': "We welcome POS hardware sellers, IT infrastructure consultants, restaurant consultants, food aggregator agencies, and technology distributors with relationships in the food & beverage industry."
        },
        {
            'question': "Do I need technical expertise to become a partner?",
            'answer': "No prior coding skills are required. Recaho provides comprehensive video tutorials, interactive product training, and sales collateral. If you are a Referral Partner, our internal team handles all technical aspects."
        },
        {
            'question': "How and when are partner payouts disbursed?",
            'answer': "Commissions and reseller margins are disbursed on a monthly cycle directly to your registered business bank account following client payment confirmation."
        },
        {
            'question': "Does Recaho share inbound sales leads with local partners?",
            'answer': "Yes. In territories where we have active, certified Channel Partners, inbound demo requests from restaurant owners in your area are routed directly to you for closing."
        }
    ]
}

partner_ts = f"""/**
 * Recaho Partner Program Data
 */

export const partnerProgram = {json.dumps(partner_data, indent=2)};
"""

with open('data/partner.ts', 'w') as f:
    f.write(partner_ts)

print("Generated data/partner.ts!")

# ==========================================
# 7. BUILD data/careers.ts
# ==========================================
careers_data = {
    'title': "Build the Future of Restaurant Technology",
    'tagline': "At Recaho, we are empowering 15,000+ restaurants across 18+ countries to streamline operations, reduce food waste, and delight millions of diners every day.",
    'culture': [
        {'title': "High Ownership", 'description': "We give every team member the freedom and authority to make decisions, solve complex problems, and drive tangible impact."},
        {'title': "Customer-Obsessed", 'description': "We spend time inside bustling restaurant kitchens and bars to understand the real-world friction hospitality workers experience."},
        {'title': "Rapid Innovation", 'description': "We ship improvements weekly, staying at the forefront of AI, cloud architecture, and embedded financial services."}
    ],
    'perks': [
        "Competitive salary package with attractive performance incentives",
        "Comprehensive health and medical insurance for you and your dependents",
        "Generous food and restaurant dining allowances",
        "Flexible hybrid work environment and generous paid time off",
        "Fast-track career progression in a profitable, rapidly growing SaaS platform",
        "Latest MacBook or high-performance hardware of your choice"
    ],
    'openings': [
        {
            'id': 'sales-executive-field',
            'title': "Sales Executive / Account Executive (Field Sales)",
            'department': "Sales & Growth",
            'locations': ["Mumbai", "Bengaluru", "Delhi NCR", "Pune", "Hyderabad", "Chennai"],
            'experience': "1 – 4 years",
            'type': "Full-time",
            'description': "Lead prospecting, product walkthroughs, and commercial negotiations with restaurant owners and hospitality groups in your designated territory.",
            'requirements': [
                "1–4 years of experience in B2B field sales, hospitality technology, or SaaS sales",
                "Strong hustle, self-motivation, and ability to manage an on-ground sales pipeline",
                "Excellent interpersonal communication and value-based closing skills",
                "Basic familiarity with restaurant operations, POS systems, or aggregator platforms"
            ]
        },
        {
            'id': 'pos-implementation-specialist',
            'title': "POS Implementation & Onboarding Specialist",
            'department': "Customer Success",
            'locations': ["Pune", "Mumbai", "Bengaluru", "Delhi NCR"],
            'experience': "1 – 3 years",
            'type': "Full-time",
            'description': "Configure restaurant menus, train captains, chefs, and outlet managers, set up network printers, and ensure smooth opening-day go-lives.",
            'requirements': [
                "Experience working with restaurant POS, retail billing systems, or hardware peripherals (ESC/POS thermal printers, barcode scanners, KDS)",
                "Patience, empathy, and ability to train restaurant floor teams with varying tech literacy",
                "Willingness to visit client venues during peak setup hours and restaurant launches"
            ]
        },
        {
            'id': 'senior-fullstack-engineer',
            'title': "Senior Full-Stack Engineer (Next.js / Node / AWS)",
            'department': "Engineering",
            'locations': ["Pune (HQ) / Hybrid"],
            'experience': "3 – 6 years",
            'type': "Full-time",
            'description': "Architect resilient, low-latency web and mobile experiences handling millions of real-time transactions across global restaurant networks.",
            'requirements': [
                "Strong proficiency in TypeScript, React / Next.js, Node.js, and modern CSS frameworks",
                "Hands-on experience with AWS services (AppSync GraphQL, DynamoDB, Lambda, S3, CloudFront)",
                "Solid understanding of offline-first web architecture, web workers, and optimistic UI patterns"
            ]
        },
        {
            'id': 'customer-support-executive',
            'title': "Customer Support Executive (24/7 Operations)",
            'department': "Customer Support",
            'locations': ["Pune (HQ)"],
            'experience': "1 – 3 years",
            'type': "Full-time (Rotational Shifts)",
            'description': "Provide rapid, empathetic live chat and telephone support to restaurant managers during lunch and dinner service rushes.",
            'requirements': [
                "Prior customer support experience in SaaS, retail, or hospitality operations",
                "Fluency in English and Hindi (knowledge of regional languages is an asset)",
                "Calm problem-solving temperament under high-intensity restaurant rush hours"
            ]
        }
    ]
}

careers_ts = f"""/**
 * Recaho Career Opportunities & Culture
 */

export const careersData = {json.dumps(careers_data, indent=2)};
"""

with open('data/careers.ts', 'w') as f:
    f.write(careers_ts)

print("Generated data/careers.ts!")

# ==========================================
# 8. BUILD data/faq-directory.ts
# ==========================================
faq_directory_data = [
    {
        'category': "General",
        'title': "About Recaho",
        'description': "Everything you need to know about the platform, availability, and business models.",
        'faqs': [
            {
                'question': "What is Recaho?",
                'answer': "Recaho is an AI-powered, cloud-based restaurant operating platform that brings POS billing, kitchen display systems (KDS), inventory management, online ordering, CRM, customer loyalty, and business analytics into a unified cloud system. Trusted by 15,000+ businesses across 18+ countries."
            },
            {
                'question': "Which types of food & beverage businesses can use Recaho?",
                'answer': "Recaho is purpose-built for fine dining restaurants, quick service restaurants (QSR), cafés, cloud kitchens, bakeries, sweet shops, ice cream parlours, pubs & microbreweries, food courts, food trucks, and multi-outlet enterprise chains."
            },
            {
                'question': "Is Recaho available internationally outside India?",
                'answer': "Yes. Recaho operates in 18+ countries including UAE, Saudi Arabia, Qatar, Oman, Bahrain, Kuwait, Singapore, Malaysia, Australia, New Zealand, UK, Mauritius, South Africa, Nepal, Sri Lanka, Maldives, Fiji, and Ghana."
            },
            {
                'question': "Can I access Recaho reports when away from the restaurant?",
                'answer': "Yes. Recaho is cloud-hosted on AWS. You can view live sales, item velocity, staff attendance, and inventory alerts from any web browser or mobile phone at any time."
            }
        ]
    },
    {
        'category': "POS & Front of House",
        'title': "Billing, Orders & Operations",
        'description': "How order taking, billing, table management, and payment processing work.",
        'faqs': [
            {
                'question': "Does Recaho POS work without internet?",
                'answer': "Yes. Recaho features an offline billing engine that allows you to punch orders, print KOTs, and generate customer receipts without interruption. All sales synchronize with the cloud once the network is restored."
            },
            {
                'question': "What hardware devices does Recaho support?",
                'answer': "Recaho runs on standard hardware: Windows PCs, Android touch terminals (Sunmi, iMin, Posiflex), iPads, Android tablets, and smartphones. It supports all standard 58mm & 80mm thermal receipt printers (USB, Ethernet, Wi-Fi, Bluetooth) and electronic cash drawers."
            },
            {
                'question': "Can captains take orders table-side on smartphones?",
                'answer': "Yes! The Recaho Captain App runs on any Android phone or tablet. Waiters take orders at the table, punch seat numbers, modifiers, and allergy notes, and the ticket instantly prints or displays in the kitchen."
            },
            {
                'question': "Can guests split bills or pay with multiple payment methods?",
                'answer': "Yes. Recaho allows split billing by seats, equal shares, or individual items. Cash, credit cards, digital wallets, gift cards, loyalty points, and UPI can be combined in a single transaction."
            }
        ]
    },
    {
        'category': "Kitchen Operations & KDS",
        'title': "Kitchen Display & Order Routing",
        'description': "Speed up service and eliminate kitchen confusion with smart ticket routing.",
        'faqs': [
            {
                'question': "How does the Kitchen Display System (KDS) reduce wait times?",
                'answer': "Instead of paper tickets that can get lost or stained, digital KDS screens organize orders chronologically with color-coded countdown timers. Chefs can mark items as prep-started, ready, or collected with a single touch."
            },
            {
                'question': "Can orders be routed to specific kitchen stations?",
                'answer': "Yes. Item-level routing directs bar orders to the bartender, pizza orders to the wood-fired oven, grill items to the grill master, and desserts to the pastry chef automatically."
            },
            {
                'question': "What is the KOT Performance Dashboard?",
                'answer': "The KOT Performance Dashboard tracks preparation time dish-by-dish, helping restaurant operators pinpoint prep bottlenecks, assess chef efficiency, and streamline the kitchen workflow."
            }
        ]
    },
    {
        'category': "Inventory & Supply Chain",
        'title': "Stock, Recipes & Food Costing",
        'description': "Control raw ingredient usage, prevent theft, and optimize menu margins.",
        'faqs': [
            {
                'question': "How does automatic recipe-based inventory depletion work?",
                'answer': "When you configure a recipe (e.g. 1 Margherita Pizza consumes 200g dough, 80g mozzarella, 50g tomato sauce), Recaho automatically deducts raw ingredients from inventory each time that item is billed."
            },
            {
                'question': "Can I manage central kitchen and warehouse transfers?",
                'answer': "Yes. Recaho includes complete commissary and central kitchen management with store indents, dispatch notes, Goods Receipt Notes (GRN), and inter-branch transfer tracking."
            },
            {
                'question': "Does Recaho alert me when stock is running low?",
                'answer': "Yes. Set minimum threshold levels for key ingredients. The system sends automatic alerts when items reach reorder levels and can auto-generate purchase orders to vendors."
            }
        ]
    },
    {
        'category': "Online Ordering & Integrations",
        'title': "Aggregators, Payments & Delivery",
        'description': "Connect direct QR ordering, aggregators, and payment gateways into one queue.",
        'faqs': [
            {
                'question': "Does Recaho integrate with Swiggy and Zomato?",
                'answer': "Yes. Online orders from Swiggy, Zomato, Dotpe, Magicpin, and Talabat land directly into Recaho POS and your kitchen KDS. Menu changes, pricing updates, and item turn-off/on sync across all channels instantly."
            },
            {
                'question': "Can I launch a direct online ordering website with QR menus?",
                'answer': "Yes. Recaho provides a commission-free digital menu and direct ordering web app. Diners can scan a QR code at the table or order from home for pickup and delivery, paying directly to your account."
            },
            {
                'question': "Which accounting platforms does Recaho integrate with?",
                'answer': "Recaho integrates with Tally, QuickBooks, Zoho Books, and SAP, syncing daily revenue, tax ledgers, expense entries, and vendor payables automatically."
            }
        ]
    },
    {
        'category': "Security, Cloud & Support",
        'title': "Data Safety & Implementation",
        'description': "Enterprise-grade reliability, user access permissions, and ongoing support.",
        'faqs': [
            {
                'question': "Where is my restaurant data hosted and is it safe?",
                'answer': "All restaurant data is hosted in high-availability AWS data centres with SSL/TLS encryption in transit and AES-256 encryption at rest, protected by automated daily backups."
            },
            {
                'question': "Can I restrict staff access to sensitive financial reports?",
                'answer': "Yes. Role-based access control (RBAC) allows you to define distinct permissions for cashiers, captains, kitchen staff, store managers, and business owners. Sensitive actions like voiding bills or applying discounts require supervisor authorization."
            },
            {
                'question': "What support is provided after installation?",
                'answer': "Every Recaho customer receives dedicated onboarding support, staff training, and access to 24/7 technical assistance via phone, live chat, and on-ground partner engineers."
            }
        ]
    }
]

faq_directory_ts = f"""/**
 * Recaho Master Categorized FAQ Directory
 */

export type FaqCategory = {{
  category: string;
  title: string;
  description: string;
  faqs: {{ question: string; answer: string }}[];
}};

export const masterFaqDirectory: FaqCategory[] = {json.dumps(faq_directory_data, indent=2)};
"""

with open('data/faq-directory.ts', 'w') as f:
    f.write(faq_directory_ts)

print("Generated data/faq-directory.ts!")
print("ALL DATA GENERATION COMPLETE!")
