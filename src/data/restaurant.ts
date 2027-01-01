export interface CuisineCategory {
  id: 'indian' | 'tandoori' | 'chinese' | 'continental';
  index: string;
  name: string;
  subtitle: string;
  description: string;
  image: string;
  imageAlt: string;
  servingNotes: string[];
  courseLabel: string;
}

export interface HoursRow {
  days: string;
  time: string;
}

export interface ConfirmationItem {
  label: string;
  currentValue: string;
  note: string;
}

export const RESTAURANT_INFO = {
  name: 'The Food Story',
  fullName: 'The Food Story Restaurant',
  venue: 'Hotel KSR Grand',
  street: 'Lucknow Road, Tiloiya / Begumganj',
  cityLine: 'Sandila, Hardoi, Uttar Pradesh 241204',
  fullAddress: 'Hotel KSR Grand, Lucknow Road, Tiloiya, Sandila, Hardoi, Uttar Pradesh 241204',
  phoneDisplay: '+91 95197 55525',
  phoneHref: 'tel:+919519755525',
  whatsappHref: 'https://wa.me/919519755525',
  hotelDeskDisplay: '+91 81234 66492',
  hotelDeskHref: 'tel:+918123466492',
  dailyHours: '11:00 AM – 11:00 PM',
  daysOpen: 'Open Daily · Monday – Sunday',
  directionsUrl:
    'https://www.google.com/maps/dir/?api=1&destination=Hotel+KSR+Grand,+Lucknow+Road,+Sandila,+Uttar+Pradesh+241204',
  mapsSearchUrl:
    'https://www.google.com/maps/search/?api=1&query=The+Food+Story+Restaurant+Hotel+KSR+Grand+Lucknow+Road+Sandila',
  onlineMenuUrl: 'https://restaurant-guru.in/The-Food-Story-Restaurant-Sandila',
  menuPhotoSearchUrl:
    'https://www.google.com/search?q=%22The+Food+Story%22+%22Hotel+KSR+Grand%22+Sandila+menu+photos',
  heroImage: '/src/assets/images/hero_dining_table_1798793071052.jpg',
  heroImageAlt:
    'A family enjoying Indian curries, garlic naan, and tandoori skewers around a warm wooden table at The Food Story Restaurant',
  interiorImage: '/src/assets/images/restaurant_interior_1798793071880.jpg',
  interiorImageAlt:
    'Warm modern dining room with walnut tables, forest green chairs, brass pendant lights, and daylight streaming through sheer curtains',
};

export const CUISINE_CATEGORIES: CuisineCategory[] = [
  {
    id: 'indian',
    index: '01',
    name: 'Indian',
    subtitle: 'Curries, dals, rice & breads',
    description:
      'North Indian main courses prepared for shared family tables, paired with slow-simmered lentils, aromatic basmati rice, and freshly baked breads.',
    image: '/src/assets/images/cuisine_indian_1798793070029.jpg',
    imageAlt: 'North Indian paneer butter masala, dal makhani, jeera rice, and butter garlic naan served in stoneware bowls',
    servingNotes: [
      'Classic paneer & seasonal vegetable gravies',
      'House dal preparations & fragrant rice dishes',
      'Freshly rolled rotis, naans & accompaniments',
    ],
    courseLabel: 'Lunch & Dinner',
  },
  {
    id: 'tandoori',
    index: '02',
    name: 'Tandoori',
    subtitle: 'Clay-oven starters & platters',
    description:
      'Smoky, spiced starters roasted fresh in the tandoor and brought straight to the table with crisp onions, lemon, and house mint chutney.',
    image: '/src/assets/images/cuisine_tandoori_1798793069132.jpg',
    imageAlt: 'Freshly grilled tandoori paneer tikka and roasted peppers on a dark cast-iron platter with green mint chutney',
    servingNotes: [
      'Char-grilled tikka skewers & marinated vegetables',
      'Warm tandoori platters suited for group sharing',
      'Served with green chutney & pickled onions',
    ],
    courseLabel: 'Starters & Grills',
  },
  {
    id: 'chinese',
    index: '03',
    name: 'Chinese',
    subtitle: 'Wok-tossed noodles, soups & starters',
    description:
      'Popular Indo-Chinese favorites cooked briskly over high heat for balanced spice, crunch, and generous portions across lunch and evening service.',
    image: '/src/assets/images/cuisine_chinese_1798793071203.jpg',
    imageAlt: 'Wok-tossed chilli paneer, steaming hakka noodles, and bamboo steamer basket with dim sums on slate table',
    servingNotes: [
      'Hakka noodles, fried rice & hot soups',
      'Wok-tossed chilli starters & Manchurian styles',
      'Steamed dim sums & crispy evening snacks',
    ],
    courseLabel: 'Wok & Fast Bites',
  },
  {
    id: 'continental',
    index: '04',
    name: 'Continental',
    subtitle: 'Light plates, soups & café pairings',
    description:
      'Comforting café-style selections including toasted sandwiches, warm soups, golden sides, and chilled coolers for relaxed daytime stops.',
    image: '/src/assets/images/cuisine_continental_1798793071654.jpg',
    imageAlt: 'Grilled herb sandwich, roasted tomato basil soup, seasoned potato wedges, and lime cooler on a linen table',
    servingNotes: [
      'Toasted herb sandwiches & comforting soups',
      'Crisp savory sides & chilled beverages',
      'Shakes & light desserts for afternoon visits',
    ],
    courseLabel: 'All-Day Café Plates',
  },
];

export const WEEKLY_HOURS: HoursRow[] = [
  {days: 'Monday – Thursday', time: '11:00 AM – 11:00 PM'},
  {days: 'Friday – Saturday', time: '11:00 AM – 11:00 PM'},
  {days: 'Sunday', time: '11:00 AM – 11:00 PM'},
];

export const CONFIRMATION_ITEMS: ConfirmationItem[] = [
  {
    label: 'Primary Phone Number',
    currentValue: RESTAURANT_INFO.phoneDisplay,
    note: 'Listed on Restaurant Guru; hotel booking desk also appears as +91 81234 66492 on Justdial.',
  },
  {
    label: 'Daily Opening Hours',
    currentValue: '11:00 AM – 11:00 PM',
    note: 'Confirm holiday timings and last kitchen order cut-off before publishing.',
  },
  {
    label: 'Menu Photos & Pricing',
    currentValue: 'Added from Mar 2023 menu',
    note: 'All 3 photographed menu pages are included with ₹ rates; confirm any price updates, handwritten edits, or Paneer Pakoda/Potato Wedges rates by phone.',
  },
  {
    label: 'Dietary Scope & Exact Pin',
    currentValue: 'Hotel KSR Grand, Lucknow Road',
    note: 'Verify exact entrance pin on Google Maps and confirm veg/non-veg kitchen status directly with the restaurant.',
  },
];
