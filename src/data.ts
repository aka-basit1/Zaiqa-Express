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

// Menu layout: the page and the sticky category bar follow this order.
export const sections = [
  { title: "Deals", subtitle: "Combos for one, two, a family and late-night cravings", cats: ["Deals"] },
  { title: "Desi Dastarkhwan", subtitle: "Traditional Pakistani flavours, cooked the desi way", cats: ["Karahi & Nihari", "Biryani & Rice", "BBQ", "Desi Specials", "Breads & Sides"] },
  { title: "Fast Bites", subtitle: "Pizzas, burgers, pasta, steaks and fries", cats: ["Burgers", "Pizza", "Sandwiches", "Pasta & Steaks", "Fries & Snacks"] },
  { title: "Desserts", subtitle: "Desi mithai, cakes and pastries", cats: ["Desserts"] },
  { title: "Drinks", subtitle: "Shakes, mocktails and cold drinks", cats: ["Drinks"] },
];
export const categories = sections.flatMap((s) => s.cats);

const L = "lunch", D = "dinner", S = "snack";
// name, category, price (PKR), calories, protein g, carbs g, fat g, ingredients, best for
const rows: [string, string, number, number, number, number, number, string, string[]][] = [
  // Karahi & Nihari
  ["Chicken Karahi", "Karahi & Nihari", 1850, 780, 62, 14, 52, "Chicken, tomato, ginger, garlic, green chilli, oil, spices", [L, D]],
  ["Mutton Karahi", "Karahi & Nihari", 2600, 920, 58, 12, 70, "Mutton, tomato, ginger, garlic, green chilli, ghee, spices", [D]],
  ["Beef Karahi", "Karahi & Nihari", 2300, 880, 60, 12, 64, "Beef, tomato, ginger, garlic, green chilli, oil, spices", [D]],
  ["Nihari", "Karahi & Nihari", 950, 520, 34, 12, 38, "Slow-cooked beef shank, nihari masala, ginger, ghee (one bowl)", [L, D]],
  // Biryani & Rice
  ["Chicken Biryani", "Biryani & Rice", 650, 720, 32, 88, 24, "Basmati rice, chicken, yogurt, fried onion, biryani masala", [L, D]],
  ["Beef Biryani", "Biryani & Rice", 750, 780, 34, 88, 30, "Basmati rice, beef, yogurt, fried onion, biryani masala", [L, D]],
  ["Kabuli Pulao", "Biryani & Rice", 850, 780, 28, 105, 28, "Basmati rice, beef, carrot, raisins, almonds, spices", [L, D]],
  ["Zeera Rice", "Biryani & Rice", 300, 330, 6, 62, 6, "Basmati rice, cumin, ghee, salt", [L, D]],
  // BBQ
  ["Chicken Tikka", "BBQ", 700, 420, 40, 5, 26, "Chicken leg, yogurt, tikka masala, lemon, charcoal grilled", [L, D]],
  ["Seekh Kebab", "BBQ", 650, 480, 30, 6, 36, "Minced beef, onion, green chilli, coriander, spices", [D, S]],
  ["Malai Boti", "BBQ", 800, 520, 38, 6, 38, "Chicken, cream, cheese, white pepper, garlic", [D]],
  ["Chapli Kebab", "BBQ", 700, 420, 26, 14, 29, "Minced beef, tomato, onion, coriander, pomegranate seeds, crushed spices (2 pieces)", [L, D, S]],
  // Desi Specials
  ["Chicken Sajji", "Desi Specials", 1200, 850, 60, 75, 32, "Spice-marinated roast chicken, spiced rice, lemon (half chicken)", [L, D]],
  ["Fried Fish", "Desi Specials", 1500, 420, 36, 12, 26, "Fresh fish, gram flour coating, carom seeds, lemon, spices", [L, D]],
  // Breads & Sides
  ["Roti", "Breads & Sides", 40, 110, 3, 21, 2, "Wheat flour, water, salt (1 piece)", [L, D]],
  ["Raita", "Breads & Sides", 100, 110, 5, 8, 6, "Yogurt, cucumber, mint, cumin, salt", [L, D]],
  // Burgers
  ["Zinger Burger", "Burgers", 650, 620, 26, 58, 32, "Crispy chicken fillet, bun, lettuce, mayo", [L, S]],
  ["Beef Burger", "Burgers", 750, 680, 30, 52, 38, "Beef patty, bun, cheese, lettuce, tomato, sauce", [L, D]],
  ["Double Zinger Burger", "Burgers", 950, 890, 44, 70, 46, "Two crispy chicken fillets, bun, cheese, mayo", [L, D]],
  // Pizza
  ["Pepperoni Pizza", "Pizza", 1200, 560, 22, 60, 26, "Dough, tomato sauce, mozzarella, beef pepperoni", [L, D]],
  ["Chicken Tikka Pizza", "Pizza", 1350, 540, 26, 58, 22, "Dough, tikka chicken, capsicum, onion, mozzarella", [L, D]],
  ["Fajita Pizza", "Pizza", 1300, 520, 24, 58, 20, "Dough, fajita chicken, capsicum, olives, mozzarella", [L, D]],
  ["Vegetable Pizza", "Pizza", 1150, 500, 18, 62, 20, "Dough, tomato sauce, mozzarella, capsicum, onion, olives, mushrooms", [L, D]],
  // Sandwiches
  ["Club Sandwich", "Sandwiches", 550, 560, 28, 52, 26, "Bread, chicken, egg, cheese, lettuce, fries", [L, S]],
  ["Chicken Tikka Roll", "Sandwiches", 500, 480, 28, 44, 20, "Paratha, tikka chicken, onion, mint chutney", [S, L]],
  // Pasta & Steaks
  ["White Sauce Pasta", "Pasta & Steaks", 900, 700, 22, 76, 34, "Penne, cream, cheese, garlic, white pepper, herbs", [L, D]],
  ["Chicken Steak", "Pasta & Steaks", 1400, 760, 48, 55, 36, "Grilled chicken, mushroom sauce, fries, vegetables, salad", [L, D]],
  ["Beef Steak", "Pasta & Steaks", 2200, 700, 52, 28, 40, "Grilled beef steak, roast potatoes, herb butter", [D]],
  // Fries & Snacks
  ["Fries", "Fries & Snacks", 350, 340, 4, 44, 17, "Potato, vegetable oil, salt (medium portion)", [S, L]],
  ["Loaded Chicken Cheese Fries", "Fries & Snacks", 750, 850, 32, 70, 48, "Fries, fried chicken pieces, cheese sauce, mayo, jalapenos", [L, D, S]],
  ["Samosa", "Fries & Snacks", 120, 330, 4, 33, 20, "Pastry, spiced potato and peas, oil (2 pieces)", [S]],
  // Desserts
  ["Gulab Jamun", "Desserts", 200, 290, 6, 35, 14, "Milk solids, flour, sugar syrup, cardamom (2 pieces)", [S]],
  ["Gajrela", "Desserts", 300, 380, 7, 42, 20, "Carrot, milk, sugar, ghee, nuts (one bowl)", [S]],
  ["Sohan Halwa", "Desserts", 350, 300, 4, 36, 16, "Wheat, sugar, ghee, almonds, pistachio (2 pieces)", [S]],
  ["Choco Lava Cake", "Desserts", 450, 420, 6, 48, 24, "Chocolate, flour, butter, eggs, sugar", [S]],
  ["Red Velvet Cake", "Desserts", 500, 450, 5, 58, 22, "Flour, cocoa, cream cheese frosting, sugar, butter (1 slice)", [S]],
  ["Chocolate Pastry", "Desserts", 350, 400, 5, 48, 22, "Chocolate sponge, chocolate ganache, cream", [S]],
  // Drinks
  ["Oreo Shake", "Drinks", 450, 520, 10, 70, 22, "Milk, Oreo biscuits, ice cream", [S]],
  ["Mango Shake", "Drinks", 400, 360, 8, 62, 10, "Mango, milk, sugar, ice", [S]],
  ["Chocolate Shake", "Drinks", 450, 480, 10, 64, 20, "Milk, chocolate syrup, ice cream", [S]],
  ["Mint Margarita", "Drinks", 300, 130, 0, 33, 0, "Fresh mint, lemon, sugar, soda", [S, L, D]],
  ["Soft Drink", "Drinks", 150, 210, 0, 53, 0, "Carbonated soft drink (500 ml)", [S, L, D]],
  ["Mineral Water", "Drinks", 100, 0, 0, 0, 0, "Drinking water (600 ml)", [S, L, D]],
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
// "Chicken Karahi": "/images/chicken-karahi.jpg". Dishes without a listed photo
// use /images/<dish-name>.jpg automatically, or an illustration if that file is missing.
export const photos: Record<string, string> = {};

// ---------- Deals ----------
// Each deal is built from menu dishes: [dish name, quantity]. The names must match the menu exactly.
// "free" items cost nothing. "extra" is a free item that is not on the menu. Prices are in PKR.
type Deal = {
  name: string;
  serves: string;
  items: [string, number][];
  free: [string, number][];
  extra?: { label: string; value: number; cal: number };
  price: number;
};

export const deals: Deal[] = [
  { name: "Solo Zinger Meal", serves: "1 person", items: [["Zinger Burger", 1], ["Fries", 1], ["Soft Drink", 1]], free: [], price: 1000 },
  { name: "Desi Solo Plate", serves: "1 person", items: [["Chicken Biryani", 1], ["Soft Drink", 1]], free: [["Raita", 1]], price: 750 },
  { name: "Duo Deal", serves: "2 persons", items: [["Pepperoni Pizza", 1], ["Fries", 1], ["Soft Drink", 2]], free: [], price: 1650 },
  { name: "Trio Table", serves: "3 persons", items: [["Chicken Karahi", 1], ["Zeera Rice", 1], ["Roti", 4], ["Soft Drink", 3]], free: [["Raita", 1]], price: 2450 },
  { name: "Family Feast", serves: "4 to 5 persons", items: [["Chicken Karahi", 1], ["Chicken Biryani", 2], ["Chicken Tikka", 1], ["Roti", 8], ["Soft Drink", 5]], free: [["Raita", 2]], price: 4400 },
  { name: "Late Night Cravings", serves: "1 to 2 persons", items: [["Loaded Chicken Cheese Fries", 1], ["Zinger Burger", 1], ["Choco Lava Cake", 1], ["Soft Drink", 1]], free: [], price: 1750 },
  { name: "Zaiqa Express Special", serves: "3 to 4 persons", items: [["Chicken Karahi", 1], ["Roti", 4], ["Pepperoni Pizza", 1], ["Chicken Tikka", 1], ["Gulab Jamun", 1], ["Mango Shake", 2]], free: [["Raita", 1]], extra: { label: "Large Soft Drink bottle (1.5 L)", value: 300, cal: 630 }, price: 4200 },
];

type Key = "price" | "cal" | "protein" | "carbs" | "fat";
const find = (name: string) => {
  const m = menu.find((x) => x.name === name);
  if (!m) throw new Error("Deal item not found in menu: " + name);
  return m;
};
const total = (list: [string, number][], k: Key) => list.reduce((t, [n, q]) => t + find(n)[k] * q, 0);
const label = (n: string, q: number) => (q > 1 ? q + " x " : "") + n;

// Ready-to-show deal cards. "item" is what goes into the cart as one line.
export const dealCards = deals.map((d, i) => {
  const all = [...d.items, ...d.free];
  const lines = [
    ...d.items.map(([n, q]) => label(n, q)),
    ...d.free.map(([n, q]) => "Free: " + label(n, q)),
    ...(d.extra ? ["Free: " + d.extra.label] : []),
  ];
  const worth = total(all, "price") + (d.extra ? d.extra.value : 0);
  const item: Item = {
    id: 9000 + i, name: d.name, cat: "Deals", price: d.price,
    cal: total(all, "cal") + (d.extra ? d.extra.cal : 0),
    protein: total(all, "protein"), carbs: total(all, "carbs"), fat: total(all, "fat"),
    ingredients: lines.join(", "), meals: [L, D],
  };
  return { deal: d, item, lines, worth, save: worth - d.price };
});
