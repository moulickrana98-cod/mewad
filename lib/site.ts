// All business details live here. Edit this file to update the website.

export const site = {
  name: "Mewad Dabeli & Snacks",
  nameGu: "મેવાડ દાબેલી",
  tagline: "Ahmedabad's favourite butter dabeli, vadapav & street snacks",
  description:
    "Mewad Dabeli & Snacks, Navrangpura, Ahmedabad. Famous butter dabeli, vadapav, hot dogs, pizzas, sandwiches, nachos and fries. Fresh, fast and pocket-friendly at ₹1–200 per person.",
  url: "https://mewad-dabeli.vercel.app",
  phoneDisplay: "076006 27775",
  phoneHref: "tel:+917600627775",
  whatsappHref: "https://wa.me/917600627775",
  priceRange: "₹1–200 per person",
  rating: 4.4,
  reviewCount: 1267,
  opensAt: "10:30 AM",
  busyHint: "Busiest around 9 PM",
  address: {
    line1: "6, Sun Complex, Commerce Six Road",
    line2: "Opp. Jain Upashray, B/h. Hanuman Temple",
    area: "Navrangpura",
    city: "Ahmedabad",
    state: "Gujarat",
    pin: "380009",
  },
  mapsQuery: "Mewad Dabeli & Snacks, Sun Complex, Commerce Six Road, Navrangpura, Ahmedabad 380009",
  amenities: ["Outdoor seating", "Vegan options", "Takeaway", "Delivery"],
  // Replace these with your exact Swiggy / Zomato / Instagram page links.
  links: {
    swiggy: "https://www.swiggy.com/search?query=Mewad%20Dabeli%20Navrangpura",
    zomato: "https://www.zomato.com/ahmedabad/restaurants?q=Mewad%20Dabeli",
    googleReviews:
      "https://www.google.com/maps/search/?api=1&query=Mewad+Dabeli+%26+Snacks+Navrangpura+Ahmedabad",
  },
} as const;

export const directionsHref = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(site.mapsQuery)}`;
export const mapEmbedSrc = `https://www.google.com/maps?q=${encodeURIComponent(site.mapsQuery)}&output=embed`;

export type MenuItem = {
  name: string;
  note?: string;
  popular?: boolean;
  veg?: boolean;
  /** Price in rupees. Leave undefined to hide the price. */
  price?: number;
};

export type MenuCategory = {
  id: string;
  title: string;
  blurb: string;
  items: MenuItem[];
};

// Prices are left blank on purpose: add `price: 60` to any item to show it.
export const menu: MenuCategory[] = [
  {
    id: "dabeli",
    title: "Dabeli",
    blurb: "Our signature. Soft pav, sweet-spicy masala, pomegranate, peanuts and crunchy sev.",
    items: [
      { name: "Butter Dabeli", note: "Toasted in butter, the house favourite", popular: true },
      { name: "Mewad Dabeli", note: "Our special recipe" },
      { name: "Kutchi Dabeli", note: "The classic Kutch style" },
      { name: "Regular Dabeli" },
    ],
  },
  {
    id: "vadapav",
    title: "Vadapav",
    blurb: "Hot batata vada in pav with our signature chutneys.",
    items: [
      { name: "Butter Vadapav", popular: true },
      { name: "Regular Vadapav" },
    ],
  },
  {
    id: "pizza",
    title: "Pizza",
    blurb: "Fresh 7-inch pizzas and slices, loaded with cheese.",
    items: [
      { name: '7" Margherita Pizza', popular: true },
      { name: '7" American Garden Pizza' },
      { name: "Cheese Capsicum Onion Garlic Pizza" },
      { name: "Single Slice", note: "Quick cheesy bite", popular: true },
    ],
  },
  {
    id: "hotdogs-burgers",
    title: "Hot Dogs & Burgers",
    blurb: "Veg hot dogs and burgers, made to order.",
    items: [
      { name: "Cheese Hot Dog", popular: true },
      { name: "Burger" },
    ],
  },
  {
    id: "sandwiches",
    title: "Sandwiches",
    blurb: "Grilled, toasted and sweet: many varieties to choose from.",
    items: [
      { name: "International Sandwich" },
      { name: "Chocolate Sandwich", note: "A sweet favourite" },
    ],
  },
  {
    id: "sides",
    title: "Fries, Nachos & Puffs",
    blurb: "Crispy sides to share, or not.",
    items: [
      { name: "French Fries", popular: true },
      { name: "Peri Peri Fries", popular: true },
      { name: "Mexican Salsa Nachos" },
      { name: "Mayonnaise Puff", popular: true },
    ],
  },
  {
    id: "chaat",
    title: "Chaat",
    blurb: "Tangy, crunchy, sweet and spicy.",
    items: [
      { name: "Basket Chaat" },
      { name: "Bhel" },
    ],
  },
  {
    id: "sweet",
    title: "Sweet & Shakes",
    blurb: "Finish on a sweet note.",
    items: [
      { name: "Chocolate Maska Bun" },
      { name: "Shake" },
    ],
  },
];

export const reviews = [
  {
    quote: "Must try butter dabeli. Same taste from the ages.",
    source: "Google review",
  },
  {
    quote: "Loved the hotdog. It was worth the money. An economical place to have vadapav and dabeli.",
    source: "Google review",
  },
  {
    quote: "The crispy sev on top adds a satisfying crunch. If you're craving authentic Dabeli, this is the place to go!",
    source: "Google review",
  },
];
