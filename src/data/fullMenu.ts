export interface MenuItem {
  name: string;
  price?: number;
  halfPrice?: number;
  fullPrice?: number;
  note?: string;
}

export interface MenuSubsection {
  id: string;
  title: string;
  subtitle?: string;
  hasHalfFull?: boolean;
  dietary: 'veg' | 'non-veg' | 'mixed';
  items: MenuItem[];
}

export interface MenuPageData {
  id: 'page-1' | 'page-2' | 'page-3';
  shortLabel: string;
  pageLabel: string;
  title: string;
  subtitle: string;
  dietary: 'veg' | 'non-veg';
  image: string;
  sections: MenuSubsection[];
}

export const FULL_MENU_PAGES: MenuPageData[] = [
  {
    id: 'page-1',
    shortLabel: 'Page 1 · Non-Veg',
    pageLabel: 'Page 1',
    title: 'Non-Veg Menu',
    subtitle: 'Soup, pizzas, Chinese starters, tandoor appetizers, rice/biryani & main course.',
    dietary: 'non-veg',
    image: '/assets/aistudio/Screenshot_2027-01-01_150200_eb56cb51.png',
    sections: [
      {
        id: 'nv-soup',
        title: 'Soup',
        dietary: 'non-veg',
        items: [
          {name: 'Chicken Hot & Sour Soup', price: 119},
          {name: 'Chicken Peking Soup', price: 119},
          {name: 'Chicken Sweet Corn Soup', price: 119},
          {name: 'Chicken Man Chow Soup', price: 119},
        ],
      },
      {
        id: 'nv-pizzas',
        title: "Pizza's",
        dietary: 'non-veg',
        items: [
          {name: 'Chicken Tikka Pizza', price: 299},
          {name: 'Chilli Chicken Pizza', price: 299},
          {name: 'Chicken BBQ Pizza', price: 299},
          {name: 'Chicken Grilled Sandwich', price: 189},
        ],
      },
      {
        id: 'nv-chinese',
        title: 'Chinese',
        dietary: 'non-veg',
        items: [
          {name: 'Chilli Chicken Dry/Gravy', price: 349},
          {name: 'Chicken Lollipop', price: 349},
          {name: 'Chicken 65', price: 349},
          {name: 'Chicken Salt N Pepper', price: 349},
          {name: 'Chicken Momo', price: 179},
        ],
      },
      {
        id: 'nv-appetizers',
        title: 'Appetizers',
        dietary: 'non-veg',
        hasHalfFull: true,
        items: [
          {name: 'Tandoori Chicken', halfPrice: 299, fullPrice: 499},
          {name: 'Chicken Tikka Lehsuni', fullPrice: 349},
          {name: 'Chicken Malai Tikka', fullPrice: 379},
          {name: 'Chicken Kali Mirch Tikka', fullPrice: 349},
          {name: 'Chicken Afghani Tikka', fullPrice: 379},
          {name: 'Chicken Seekh Kebab', fullPrice: 349},
          {name: 'Tangdi Kebab', fullPrice: 385},
          {name: 'Mutton Seekh Kebab', fullPrice: 419},
          {name: 'Nonveg Platter', fullPrice: 679},
        ],
      },
      {
        id: 'nv-rice-biryani',
        title: 'Rice / Biryani',
        dietary: 'non-veg',
        items: [
          {name: 'Chicken Fried Rice', price: 229},
          {name: 'Chicken Noodles', price: 199},
          {name: 'Egg Biryani', price: 279},
          {name: 'Chicken Dum Biryani', price: 329},
          {name: 'Mutton Dum Biryani', price: 399},
        ],
      },
      {
        id: 'nv-main-course',
        title: 'Main Course',
        dietary: 'non-veg',
        hasHalfFull: true,
        items: [
          {name: 'Butter Chicken (Boneless)', halfPrice: 279, fullPrice: 499},
          {name: 'Kadhai Chicken', halfPrice: 279, fullPrice: 499},
          {name: 'Handi Chicken', halfPrice: 279, fullPrice: 499},
          {name: 'Chicken Khada Masala', halfPrice: 279, fullPrice: 499},
          {name: 'Chicken Lababdar (Boneless)', halfPrice: 249, fullPrice: 479},
          {name: 'Mutton Do Pyaza', halfPrice: 259, fullPrice: 479},
          {name: 'Mutton Masala', halfPrice: 259, fullPrice: 479},
          {name: 'Mutton Rogan Josh', halfPrice: 259, fullPrice: 479},
          {name: 'Bhuna Gosht', fullPrice: 499},
        ],
      },
    ],
  },
  {
    id: 'page-2',
    shortLabel: 'Page 2 · Veg & Mains',
    pageLabel: 'Page 2',
    title: 'Appetizers, Mains, Rice & Pizzas',
    subtitle: 'Indian veg appetizers, lentils, dry vegetables, main course, oriental rice/noodles & pizzas/pastas.',
    dietary: 'veg',
    image: '/assets/aistudio/Screenshot_2027-01-01_150242_cdf3a311.png',
    sections: [
      {
        id: 'v-appetizers-indian',
        title: 'Appetizers Indian',
        dietary: 'veg',
        items: [
          {name: 'Nazakat Aloo', price: 175},
          {name: 'Paneer Tikka Achaari', price: 249},
          {name: 'Paneer Kalimirch Tikka', price: 249},
          {name: 'Tandoori Mushroom Chatpata', price: 275},
          {name: 'Paneer Malai Tikka', price: 249},
          {name: 'Hariyali Paneer Tikka', price: 249, note: 'handwritten price on menu'},
          {name: 'Veg Seekh Kebab', price: 210},
          {name: 'Dahi Ke Kebab', price: 210},
          {name: 'Hara Bhara Kebab', price: 210},
          {name: 'Tandoori Soya Chaap', price: 175},
          {name: 'Afghani Soya Chaap', price: 185},
          {name: 'Malai Soya Chaap', price: 195},
          {name: 'Tandoori Veg Platter', price: 375},
        ],
      },
      {
        id: 'v-lentils',
        title: 'Lentils',
        dietary: 'veg',
        hasHalfFull: true,
        items: [
          {name: 'Dal Tadka', halfPrice: 110, fullPrice: 180},
          {name: 'Dal Fry', halfPrice: 110, fullPrice: 180},
          {name: 'Dal Panchmail', halfPrice: 110, fullPrice: 180},
          {name: 'Dal Makhani', halfPrice: 120, fullPrice: 200},
        ],
      },
      {
        id: 'v-dry-veg',
        title: 'Dry Vegetables',
        dietary: 'veg',
        hasHalfFull: true,
        items: [
          {name: 'Mix Vegetable', halfPrice: 110, fullPrice: 180},
          {name: 'Subz Jhalfrezi', halfPrice: 110, fullPrice: 180},
          {name: 'Seasonal Veg', halfPrice: 110, fullPrice: 180},
          {name: 'Gobhi Masala', halfPrice: 110, fullPrice: 180},
          {name: 'Bhindi Masala', halfPrice: 110, fullPrice: 180},
          {name: 'Jeera Aloo', halfPrice: 90, fullPrice: 160},
          {name: 'Hing Dhaniya Ke Aloo', halfPrice: 90, fullPrice: 160},
          {name: 'Paneer Bhurji', halfPrice: 145, fullPrice: 275},
        ],
      },
      {
        id: 'v-main-course',
        title: 'Main Course Indian',
        dietary: 'veg',
        hasHalfFull: true,
        items: [
          {name: 'Paneer KSR SPL.', halfPrice: 180, fullPrice: 350},
          {name: 'Paneer Butter Masala', halfPrice: 160, fullPrice: 299},
          {name: 'Paneer Tikka Masala', halfPrice: 160, fullPrice: 299},
          {name: 'Kadhai Paneer', halfPrice: 160, fullPrice: 299},
          {name: 'Paneer Lababdaar', halfPrice: 160, fullPrice: 299},
          {name: 'Methi Malai Paneer', halfPrice: 160, fullPrice: 299},
          {name: 'Palak Paneer', halfPrice: 160, fullPrice: 299},
          {name: 'Shahi Paneer', halfPrice: 160, fullPrice: 299},
          {name: 'Matar Mushroom', halfPrice: 140, fullPrice: 259},
          {name: 'Mushroom Masala', halfPrice: 140, fullPrice: 259},
          {name: 'Malai Kofta', halfPrice: 140, fullPrice: 259},
          {name: 'Veg Kofta', halfPrice: 140, fullPrice: 259},
          {name: 'Pindi Chana Masala', halfPrice: 140, fullPrice: 259},
          {name: 'Dum Aloo Banarasi', halfPrice: 140, fullPrice: 259},
          {name: 'Dum Aloo Kasmiri', halfPrice: 140, fullPrice: 259},
        ],
      },
      {
        id: 'v-oriental-rice-noodles',
        title: 'Oriental Rice and Noodles',
        dietary: 'mixed',
        items: [
          {name: 'Hakka Noodles', price: 135},
          {name: 'Chilli Garlic Noodles', price: 145},
          {name: 'Fried Rice', price: 145},
          {name: 'Mushroom Tomato Fried Rice', price: 175},
          {name: 'Schezwan Fried Rice', price: 175},
          {name: 'Egg Noodles', price: 145, note: 'contains egg'},
          {name: 'Egg Fried Rice', price: 165, note: 'contains egg'},
        ],
      },
      {
        id: 'v-pizzas-pastas',
        title: 'Pizzas & Pastas',
        subtitle: 'Pastas: choice of Penne / Spaghetti / Macaroni',
        dietary: 'veg',
        items: [
          {name: 'The Classic Margherita Pizza', price: 175},
          {name: 'Paneer Tikka Pizza', price: 199},
          {name: 'Mushroom Paprika Pizza', price: 199},
          {name: 'Farm Fresh Veggie Pizza', price: 175},
          {name: 'Paneer Chilli Pizza', price: 199},
          {name: 'Alfredo Pasta White Sauce', price: 175},
          {name: 'Arabiata Pasta Red Sauce', price: 155},
        ],
      },
    ],
  },
  {
    id: 'page-3',
    shortLabel: 'Page 3 · Bites & Drinks',
    pageLabel: 'Page 3',
    title: 'Beverages, Shakes, Quick Bites & Oriental',
    subtitle: 'Tea/coffee, chilled shakes, sandwiches & snacks, veg soups, salads, raita & oriental starters.',
    dietary: 'veg',
    image: '/assets/aistudio/Screenshot_2027-01-01_150458_d0ccae12.png',
    sections: [
      {
        id: 'p3-beverages',
        title: 'Beverages',
        dietary: 'veg',
        items: [
          {name: 'Tea', price: 25},
          {name: 'Masala Tea', price: 30},
          {name: 'Hot Coffee', price: 40, note: 'handwritten price on menu'},
          {name: 'Cold Coffee', price: 75},
          {name: 'Cold Coffee With Ice Cream', price: 95},
          {name: 'Butter Milk (Chach)', price: 50},
          {name: 'Packaged Drinking Water', price: 20},
          {name: 'Fresh Lime Soda', price: 30},
          {name: 'Aerated Soft Drinks', price: 30},
          {name: 'Red Bull', price: 130},
          {name: 'Lassi Sweet / Salted', price: 80},
          {name: 'Canned Juice (Orange / Mango / Mix Fruit)', price: 80},
        ],
      },
      {
        id: 'p3-soup-bowl',
        title: 'Soup Bowl',
        dietary: 'veg',
        items: [
          {name: 'Veg Sweet Corn Soup', price: 80},
          {name: 'Veg Hot Sour Soup', price: 80},
          {name: 'Veg Peking Soup', price: 80},
          {name: 'Veg Manchow Soup', price: 80},
          {name: 'Veg Lemon Coriander', price: 80},
          {name: 'Veg Cream Of Tomato', price: 100},
          {name: 'Veg Cream Of Mushroom', price: 100},
        ],
      },
      {
        id: 'p3-shakes',
        title: 'Shakes',
        dietary: 'veg',
        items: [
          {name: 'Kitkat', price: 110},
          {name: 'Oreo', price: 110},
          {name: 'Butterscotch', price: 100},
          {name: 'Chocolate', price: 100},
          {name: 'KSR SPL.', price: 130},
        ],
      },
      {
        id: 'p3-salad',
        title: 'Salad, Raita & Papad',
        dietary: 'veg',
        items: [
          {name: 'Garden Fresh Green Salad', price: 80},
          {name: 'Russian Salad', price: 100},
          {name: 'Kachumber Salad', price: 80},
          {name: 'Aloo Chaat', price: 80},
          {name: 'Peanut Masala', price: 80},
          {name: 'Mix Raita', price: 80},
          {name: 'Boondi Raita', price: 80},
          {name: 'Pineapple Raita', price: 100},
          {name: 'Fruit Raita', price: 100},
          {name: 'Plain Dahi', price: 50},
          {name: 'Papad (4 pcs) Roasted / Fry', price: 40},
          {name: 'Masala Papad', price: 70},
        ],
      },
      {
        id: 'p3-quick-bites',
        title: 'Quick Bites',
        dietary: 'veg',
        items: [
          {name: 'Veg Grilled Sandwich', price: 120},
          {name: 'Veg Club Sandwich', price: 175},
          {name: 'Veg Grilled Cheese Sandwich', price: 135},
          {name: 'Paneer Kathi Roll', price: 125},
          {name: 'Veg Kathi Roll', price: 110},
          {name: 'Veg Burger', price: 110},
          {name: 'Mix Veg Pakoda', price: 125},
          {name: 'Veg Cutlet', price: 110},
          {name: 'Paneer Pakoda', price: 175, note: 'confirm rate'},
          {name: 'Potato Wedges', price: 125, note: 'confirm rate'},
          {name: 'Cheese Corn Potato', price: 150},
          {name: 'French Fries', price: 80},
        ],
      },
      {
        id: 'p3-appetizers-oriental',
        title: 'Appetizers Oriental',
        dietary: 'veg',
        items: [
          {name: 'Veg Dim Sums (8)', price: 125},
          {name: 'Crispy Honey Chilli Potato', price: 125},
          {name: 'Veg Spring Roll', price: 135},
          {name: 'Veg Manchurian (Dry/Gravy)', price: 175},
          {name: 'Paneer Chilli (Dry/Gravy)', price: 245},
          {name: 'Paneer Manchurian (Dry/Gravy)', price: 245},
          {name: 'Paneer 65', price: 245},
          {name: 'Mushroom Baby Corn Chilli', price: 185},
          {name: 'American Corn With Salt N Pepper', price: 185},
          {name: 'Veg Chinese Platter', price: 275},
        ],
      },
    ],
  },
];
