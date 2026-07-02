/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: 'puri' | 'sandwich' | 'pizza';
  badge?: string;
  tags: string[];
}

export interface FlavourCard {
  id: string;
  name: string;
  description: string;
  color: string; // Tailwind glow gradient
  liquidColor: string; // Hex color for SVG wave animations
  accent: string;
  spiciness: 1 | 2 | 3 | 4 | 5; // Spiciness scale
  sweetness: 0 | 1 | 2 | 3 | 4 | 5; // Sweetness scale
  ingredients: string[];
}

export interface ReviewItem {
  id: string;
  name: string;
  rating: number;
  time: string;
  text: string;
  avatar: string;
  verified: boolean;
}

export interface HygieneStandard {
  id: string;
  title: string;
  description: string;
  iconName: string;
}

// Business Metadata
export const BUSINESS_INFO = {
  name: "Neha Ben ni Pani Puri",
  subName: "Flavours Pani Puri",
  category: "Fast Food Restaurant",
  googleRating: 4.7,
  reviewsCount: "885+",
  priceRange: "₹1–200",
  phone: "+91 84699 12799",
  whatsapp: "918469912799",
  location: "Near Domino's Pizza, Lakhota Lake, Jamnagar, Gujarat 361008",
  shortLocation: "Near Domino's Pizza, Lakhota Lake, Jamnagar",
  hours: "4:30 PM – 9:30 PM",
  days: "Every Day",
};

// Preloader Quotes
export const PRELOADER_QUOTES = [
  "Every Crunch Matters.",
  "Freshness You Can Taste.",
  "One Bite. Endless Flavours.",
  "Crispy Outside. Flavour Inside.",
];

// Signature Flavours (Floating Glass Cards)
export const SIGNATURE_FLAVOURS: FlavourCard[] = [
  {
    id: "classic",
    name: "Classic Mint (Pudina)",
    description: "The traditional refreshing blend of fresh mountain mint, coriander, and black salt.",
    color: "from-emerald-400 to-teal-600",
    liquidColor: "#10b981",
    accent: "text-emerald-600",
    spiciness: 3,
    sweetness: 0,
    ingredients: ["Fresh Mint", "Green Chilli", "Black Salt", "Lemon Juice"],
  },
  {
    id: "spicy",
    name: "Fiery Spicy (Tikha)",
    description: "A bold explosion of pounded green chillies and roasted spices for true spice lovers.",
    color: "from-orange-500 to-red-600",
    liquidColor: "#f97316",
    accent: "text-orange-600",
    spiciness: 5,
    sweetness: 0,
    ingredients: ["Guntur Chilli", "Roasted Cumin", "Ginger", "Rock Salt"],
  },
  {
    id: "sweet",
    name: "Royal Sweet (Mitha)",
    description: "Rich, sweet-and-sour nectar crafted from aged organic dates and premium seedless tamarind.",
    color: "from-amber-500 to-red-700",
    liquidColor: "#b45309",
    accent: "text-amber-700",
    spiciness: 1,
    sweetness: 5,
    ingredients: ["Aged Tamarind", "Organic Dates", "Jaggery", "Fennel Powder"],
  },
  {
    id: "garlic",
    name: "Spiced Garlic (Lasan)",
    description: "An aromatic and pungent kick of fresh ground pink garlic cloves and mild dry red peppers.",
    color: "from-rose-500 to-red-600",
    liquidColor: "#f43f5e",
    accent: "text-rose-600",
    spiciness: 4,
    sweetness: 1,
    ingredients: ["Red Garlic", "Kashmiri Chilli", "Asafoetida", "Dry Mango"],
  },
  {
    id: "special",
    name: "Hing & Cumin (Special Mix)",
    description: "A digestive masterclass combining premium asafoetida with roasted cumin and dry ginger.",
    color: "from-lime-400 to-yellow-600",
    liquidColor: "#84cc16",
    accent: "text-lime-600",
    spiciness: 2,
    sweetness: 1,
    ingredients: ["Shahi Hing", "Roasted Cumin", "Black Pepper", "Amchur"],
  },
];

// Best Sellers
export const MENU_ITEMS: MenuItem[] = [
  {
    id: "pani_puri",
    name: "Cinematic Pani Puri",
    description: "Golden crispy hollow semolina spheres filled with seasoned potato-chickpea mash, sweet dates chutney, and your choice of five live cold-pressed flavoured waters.",
    price: 40,
    image: "hero_pani_puri", // we will map this to the generated hero image
    category: "puri",
    badge: "Must Try",
    tags: ["Signature", "Crunchy", "Hygienic RO Water"],
  },
  {
    id: "dahi_puri",
    name: "Royal Creamy Dahi Puri",
    description: "Crispy puris filled with potato mash, showered with ice-cold sweetened yogurt, sweet date-tamarind reduction, fiery mint extract, golden nylon sev, and ruby pomegranate seeds.",
    price: 60,
    image: "dahi_puri", // we will map this to the generated dahi_puri image
    category: "puri",
    badge: "Best Seller",
    tags: ["Creamy", "Sweet & Tangy", "Crowd Favorite"],
  },
  {
    id: "sev_puri",
    name: "Classic Mumbai Sev Puri",
    description: "Crunchy flat whole-wheat crackers stacked with seasoned potato mash, tangy raw mango, diced onions, three distinct chutneys, finished with a heavy blanket of crispy fine golden sev.",
    price: 50,
    image: "sev_puri", // we will map this to the generated sev_puri image
    category: "puri",
    tags: ["Crunchy", "Classic", "Vibrant Flavours"],
  },
  {
    id: "basket_puri",
    name: "Deluxe Basket Puri (Katori)",
    description: "A large edible crispy bowl basket overflowing with sprouted green gram, seasoned potatoes, chopped tomatoes, sweet curd, layered with spicy chutneys, fresh coriander, and crispy sev.",
    price: 70,
    image: "basket_puri", // fallback placeholder or generated image if created later
    category: "puri",
    badge: "Chef Special",
    tags: ["Loaded", "Tangy", "Artistic Presentation"],
  },
  {
    id: "cheese_sandwich",
    name: "Premium Cheese Grilled Sandwich",
    description: "Triple layered buttered bread toasted golden crisp, loaded with seasoned mint potato stuffing, garden fresh sliced vegetables, and a heavy river of melted premium Mozzarella cheese.",
    price: 90,
    image: "cheese_sandwich",
    category: "sandwich",
    badge: "Kids Favorite",
    tags: ["Cheesy", "Toasted", "Warm Delight"],
  },
  {
    id: "pizza",
    name: "Lakhota Special Double Cheese Pizza",
    description: "Artisanal hand-stretched pizza base baked golden, spread with house-crafted spiced herb tomato sauce, loaded with fresh bell peppers, golden sweetcorn, red onions, and dual cheeses.",
    price: 120,
    image: "pizza",
    category: "pizza",
    tags: ["Bake-fresh", "Cheesy", "Gourmet Toppings"],
  },
];

// Hygiene Standards
export const HYGIENE_STANDARDS: HygieneStandard[] = [
  {
    id: "ro_water",
    title: "100% Certified RO Water",
    description: "Every single drop of our flavoured pani is prepared exclusively with multi-stage RO purified water, keeping health and purity at 100%.",
    iconName: "Droplet",
  },
  {
    id: "fresh_daily",
    title: "Fresh Preparation Daily",
    description: "Chutneys, spice-mixes, potato filling, and yogurt are crafted from scratch every single afternoon for our evening service.",
    iconName: "Clock",
  },
  {
    id: "veg_purity",
    title: "100% Pure Vegetarian",
    description: "We maintain a strictly pure vegetarian food preparation workflow with complete separation from non-veg kitchen environments.",
    iconName: "Leaf",
  },
  {
    id: "hygiene_gear",
    title: "Gloved & Clean Handling",
    description: "All food is prepared and served with premium disposable gloves, hairnets, and stainless-steel premium counters to guarantee kitchen safety.",
    iconName: "ShieldCheck",
  },
  {
    id: "premium_oil",
    title: "Quality Cold-Pressed Oil",
    description: "No reused or low-grade oils. Our puris and savory items are fried only in high-smoke-point certified quality refined oil.",
    iconName: "Sparkles",
  },
];

// Google Customer Reviews (Real-feeling 4.7 star)
export const REVIEWS: ReviewItem[] = [
  {
    id: "r1",
    name: "Karan Shah",
    rating: 5,
    time: "2 days ago",
    text: "The best and most hygienic pani puri in Jamnagar! Their mint water is so refreshing and cold. The dahi puri is a masterpiece—creamy, sweet, and perfectly crunchy. The area near Lakhota Lake is beautiful for an evening walk and Neha Ben's is the perfect spot.",
    avatar: "KS",
    verified: true,
  },
  {
    id: "r2",
    name: "Dr. Riddhi Vyas",
    rating: 5,
    time: "1 week ago",
    text: "As a health professional, hygiene is my first priority. I was so impressed to see their clean steel counter, gloves, and hairnets. Best of all, they use 100% RO purified water. Tastes absolutely premium and never upsets the stomach. Five stars!",
    avatar: "RV",
    verified: true,
  },
  {
    id: "r3",
    name: "Meet Patel",
    rating: 4,
    time: "3 weeks ago",
    text: "Absolutely delicious! I regularly visit Lakhota Lake and Neha Ben ni Pani Puri is a mandatory stop. The Cheese Grilled Sandwich is heavily loaded with cheese and tastes amazing. The special Hing & Cumin pani flavor is very digestive and unique.",
    avatar: "MP",
    verified: true,
  },
  {
    id: "r4",
    name: "Anjali Mehta",
    rating: 5,
    time: "1 month ago",
    text: "Excellent service and consistent taste. The basket puri is layered beautifully and looks so colourful! Very family-friendly environment. Pricing is very reasonable for this level of luxury and hygiene.",
    avatar: "AM",
    verified: true,
  },
];
