// Menu data. Nutrition values are per serving and approximate: edit freely.
export type Item = {
  id: number;
  name: string;
  cat: string;
  price: number;
  cal: number;
  protein: number;
  carbs: number;
  fat: number;
  ingredients: string;
  meals: string[];
};

export const categories = [
  "Karahi",
  "Biryani & Rice",
  "BBQ",
  "Burgers",
  "Pizza",
  "Sandwiches",
  "Shakes",
];

const L = "lunch",
  D = "dinner",
  S = "snack";
// name, category, price (PKR), calories, protein g, carbs g, fat g, ingredients, best for
const rows: [
  string,
  string,
  number,
  number,
  number,
  number,
  number,
  string,
  string[],
][] = [
  [
    "Chicken Karahi",
    "Karahi",
    1850,
    780,
    62,
    14,
    52,
    "Chicken, tomato, ginger, garlic, green chilli, oil, spices",
    [L, D],
  ],
  [
    "Mutton Karahi",
    "Karahi",
    2600,
    920,
    58,
    12,
    70,
    "Mutton, tomato, ginger, garlic, green chilli, ghee, spices",
    [D],
  ],
  [
    "Beef Karahi",
    "Karahi",
    2300,
    880,
    60,
    12,
    64,
    "Beef, tomato, ginger, garlic, green chilli, oil, spices",
    [D],
  ],
  [
    "Chicken Biryani",
    "Biryani & Rice",
    650,
    720,
    32,
    88,
    24,
    "Basmati rice, chicken, yogurt, fried onion, biryani masala",
    [L, D],
  ],
  [
    "Beef Biryani",
    "Biryani & Rice",
    750,
    780,
    34,
    88,
    30,
    "Basmati rice, beef, yogurt, fried onion, biryani masala",
    [L, D],
  ],
  [
    "Zeera Rice",
    "Biryani & Rice",
    300,
    330,
    6,
    62,
    6,
    "Basmati rice, cumin, ghee, salt",
    [L, D],
  ],
  [
    "Chicken Tikka",
    "BBQ",
    700,
    420,
    40,
    5,
    26,
    "Chicken leg, yogurt, tikka masala, lemon, charcoal grilled",
    [L, D],
  ],
  [
    "Seekh Kebab",
    "BBQ",
    650,
    480,
    30,
    6,
    36,
    "Minced beef, onion, green chilli, coriander, spices",
    [D, S],
  ],
  [
    "Malai Boti",
    "BBQ",
    800,
    520,
    38,
    6,
    38,
    "Chicken, cream, cheese, white pepper, garlic",
    [D],
  ],
  [
    "Zinger Burger",
    "Burgers",
    650,
    620,
    26,
    58,
    32,
    "Crispy chicken fillet, bun, lettuce, mayo",
    [L, S],
  ],
  [
    "Beef Burger",
    "Burgers",
    750,
    680,
    30,
    52,
    38,
    "Beef patty, bun, cheese, lettuce, tomato, sauce",
    [L, D],
  ],
  [
    "Double Zinger Burger",
    "Burgers",
    950,
    890,
    44,
    70,
    46,
    "Two crispy chicken fillets, bun, cheese, mayo",
    [L, D],
  ],
  [
    "Pepperoni Pizza",
    "Pizza",
    1200,
    560,
    22,
    60,
    26,
    "Dough, tomato sauce, mozzarella, beef pepperoni",
    [L, D],
  ],
  [
    "Chicken Tikka Pizza",
    "Pizza",
    1350,
    540,
    26,
    58,
    22,
    "Dough, tikka chicken, capsicum, onion, mozzarella",
    [L, D],
  ],
  [
    "Fajita Pizza",
    "Pizza",
    1300,
    520,
    24,
    58,
    20,
    "Dough, fajita chicken, capsicum, olives, mozzarella",
    [L, D],
  ],
  [
    "Vegetable Pizza",
    "Pizza",
    1150,
    500,
    18,
    62,
    20,
    "Dough, tomato sauce, mozzarella, capsicum, onion, olives, mushrooms",
    [L, D],
  ],
  [
    "Club Sandwich",
    "Sandwiches",
    550,
    560,
    28,
    52,
    26,
    "Bread, chicken, egg, cheese, lettuce, fries",
    [L, S],
  ],
  [
    "Chicken Tikka Roll",
    "Sandwiches",
    500,
    480,
    28,
    44,
    20,
    "Paratha, tikka chicken, onion, mint chutney",
    [S, L],
  ],
  [
    "Oreo Shake",
    "Shakes",
    450,
    520,
    10,
    70,
    22,
    "Milk, Oreo biscuits, ice cream",
    [S],
  ],
  [
    "Mango Shake",
    "Shakes",
    400,
    360,
    8,
    62,
    10,
    "Mango, milk, sugar, ice",
    [S],
  ],
  [
    "Chocolate Shake",
    "Shakes",
    450,
    480,
    10,
    64,
    20,
    "Milk, chocolate syrup, ice cream",
    [S],
  ],
];

export const menu: Item[] = rows.map((r, i) => ({
  id: i + 1,
  name: r[0],
  cat: r[1],
  price: r[2],
  cal: r[3],
  protein: r[4],
  carbs: r[5],
  fat: r[6],
  ingredients: r[7],
  meals: r[8],
}));



// Medium uses the price listed in the menu. Change the factors to set your own prices.
export const sizes = [
  { label: "Small", factor: 0.7 },
  { label: "Medium", factor: 1 },
  { label: "Large", factor: 1.4 },
];




// Footer details. Replace every value with your real ones.
export const contact = {
  phone: "0300 0000000",
  whatsapp: "920000000000", // international format, digits only (no + or spaces)
  email: "example@zaiqaexpress.com",
  address: "Shop # 0, Street name 0, City Bahawalpur, Pakistan",
  hours: "Daily, 12:00 PM to 12:00 AM",
  reviewLink: "", // paste your Google Maps or Facebook review link, or leave empty
};


// Real photos: save images in /public/images and list them here, e.g.
// "Chicken Karahi": "/images/chicken-karahi.jpg". Dishes without a photo show an illustration.
export const photos: Record<string, string> = {};
