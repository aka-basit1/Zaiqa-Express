import { menu, Item } from "./data";

export type CartLine = { item: Item; qty: number };

const romanUrduWords = [
  "kya",
  "kitna",
  "kitni",
  "mujhe",
  "chahiye",
  "batao",
  "raat",
  "dopahar",
  "bhook",
  "paise",
  "nashta",
  "naashta",
  "khana",
  "aap",
  "salam",
];
const mealWords: Record<string, string[]> = {
  lunch: ["lunch", "dopahar"],
  dinner: ["dinner", "raat"],
  snack: ["snack", "snacks", "nashta", "naashta"],
};
const rs = (n: number) => "Rs. " + n.toLocaleString();

const sides = ["Drinks", "Desserts", "Breads & Sides", "Fries & Snacks"];

// Simple rule-based assistant. It reads the menu data, so no API key is needed.
// Fixes common spellings so "briyani" or "karhai" still match.
const alias: [RegExp, string][] = [
  [/briyani|biriyani|biryaani/g, "biryani"],
  [/karhai|karai|kadai/g, "karahi"],
  [/chiken|chikken/g, "chicken"],
  [/burgar|berger/g, "burger"],
  [/pizzas/g, "pizza"],
  [/shakes/g, "shake"],
];
const clean = (s: string) =>
  alias.reduce((t, [a, b]) => t.replace(a, b), s.toLowerCase());

// prev = the user's previous message, so short follow-ups like "chicken" still work.
export function reply(text: string, cart: CartLine[], prev = ""): string {
  const q = clean(text);
  const words = q.split(/\W+/);
  const withPrev = clean(prev + " " + text).split(/\W+/);
  const ur = romanUrduWords.some((w) => words.includes(w));
  const t = (en: string, u: string) => (ur ? u : en);

  if (/^(hi|hello|hey|salam|assalam)\b/.test(q)) {
    return t(
      "Hello! Ask about any dish, or tell me your budget and meal time.",
      "Salam! Kisi bhi dish ke baare mein poochein, ya budget aur meal time batayein.",
    );
  }

  // 1. Order summary
  if (/order|cart/.test(q)) {
    if (!cart.length)
      return t(
        "Your cart is empty. Add something from the menu first.",
        "Aap ka cart khali hai. Pehle menu se kuch add karein.",
      );
    const sum = (k: "cal" | "protein" | "carbs" | "fat") =>
      cart.reduce((s, l) => s + l.item[k] * l.qty, 0);
    const lines = cart.map((l) => `${l.qty} x ${l.item.name}`).join("\n");
    return `${lines}\n\n${t("Total", "Kul")}: ${sum("cal")} kcal, ${t("protein", "protein")} ${sum("protein")}g, ${t("carbs", "carbs")} ${sum("carbs")}g, ${t("fat", "fat")} ${sum("fat")}g`;
  }

  // 2. A specific dish: calories, nutrition and ingredients
  const find = (ws: string[]) =>
    menu.filter((i) =>
      i.name
        .toLowerCase()
        .split(" ")
        .every((w) => ws.includes(w)),
    );
  const isShort = words.filter(Boolean).length <= 3 && !/\d{3}/.test(q);
  const exact = find(words).length || !isShort ? find(words) : find(withPrev);
  if (exact.length) {
    const i = exact.sort((a, b) => b.name.length - a.name.length)[0];
    return `${i.name} (${rs(i.price)})\n${i.cal} kcal | ${t("Protein", "Protein")} ${i.protein}g | ${t("Carbs", "Carbs")} ${i.carbs}g | ${t("Fat", "Fat")} ${i.fat}g\n${t("Ingredients", "Ingredients")}: ${i.ingredients}`;
  }
  const partial = menu.filter((i) =>
    i.name
      .toLowerCase()
      .split(" ")
      .some((w) => w.length > 4 && words.includes(w)),
  );
  if (partial.length && !/\d{3}/.test(q)) {
    const list = partial
      .slice(0, 4)
      .map((i) => `- ${i.name}: ${i.cal} kcal, ${rs(i.price)}`)
      .join("\n");
    return (
      `${list}\n\n` +
      t(
        `Type a dish name (for example ${partial[0].name}) for full nutrition and ingredients.`,
        `Poori detail ke liye dish ka naam likhein, jaise ${partial[0].name}.`,
      )
    );
  }

  // 3. Meal and budget suggestions
  const meal = Object.keys(mealWords).find((m) =>
    mealWords[m].some((w) => words.includes(w)),
  );
  const num = q.replace(/,/g, "").match(/\d{3,5}/);
  const budget = num ? Number(num[0]) : 0;
  if (meal || budget) {
    const pool = menu.filter(
      (i) =>
        (!meal || i.meals.includes(meal)) && (!budget || i.price <= budget),
    );
    const mains = pool
      .filter((i) => !sides.includes(i.cat))
      .sort((a, b) => (budget ? b.price - a.price : b.protein - a.protein));
    if (!mains.length) {
      return t(
        "Nothing fits that budget. Our cheapest item is Zeera Rice at Rs. 300.",
        "Is budget mein kuch nahi milta. Sab se sasta Zeera Rice hai, Rs. 300.",
      );
    }
    const drink = menu
      .filter(
        (i) =>
          i.name.endsWith("Shake") && (!budget || i.price + mains[0].price <= budget),
      )
      .sort((a, b) => a.cal - b.cal)[0];
    const top = mains
      .slice(0, 3)
      .map((i) => `- ${i.name}: ${rs(i.price)}, ${i.cal} kcal`)
      .join("\n");
    const combo = drink
      ? `\n\n${t("Combo", "Combo")}: ${mains[0].name} + ${drink.name} = ${rs(mains[0].price + drink.price)}`
      : "";
    return `${t("Good picks", "Acchay options")}${meal ? " (" + meal + ")" : ""}${budget ? ` ${t("under", "andar")} ${rs(budget)}` : ""}:\n${top}${combo}`;
  }

  return t(
    "I can share calories, ingredients and nutrition for any dish, summarise your order, or suggest a meal. Try: Lunch under 1000.",
    "Main kisi bhi dish ki calories, ingredients aur nutrition bata sakta hoon, order ka summary de sakta hoon, ya meal suggest kar sakta hoon. Try karein: Lunch under 1000.",
  );
}
