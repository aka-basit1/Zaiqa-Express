// Downloads one free Pixabay photo per dish into public/images.
// Usage: npm run photos -- YOUR_PIXABAY_API_KEY   (free key: https://pixabay.com/api/docs/)
import fs from "node:fs";

const key = process.argv[2];
if (!key) {
  console.log("Usage: npm run photos -- YOUR_PIXABAY_API_KEY");
  process.exit(1);
}

const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const dishes = [...fs.readFileSync("src/data.ts", "utf8").matchAll(/^\s+\["([^"]+)", "([^"]+)"/gm)].map((m) => m[1]);
// Better search words for dishes that are hard to find by name.
const search = {
  "Zinger Burger": "crispy chicken burger", "Double Zinger Burger": "double chicken burger",
  "Beef Biryani": "beef biryani", "Zeera Rice": "cooked basmati rice plate", "Malai Boti": "chicken malai boti",
  "Fajita Pizza": "chicken pizza", "Chicken Tikka Pizza": "chicken tikka pizza", "Chicken Tikka Roll": "chicken roll wrap", "Seekh Kebab": "seekh kebab",
  "Mutton Karahi": "mutton karahi", "Beef Karahi": "beef karahi cooked", "Oreo Shake": "oreo milkshake",
  "Mango Shake": "mango shake", "Chocolate Shake": "chocolate milkshake", "Chicken Karahi": "chicken karahi curry",
};
// The three hero pizzas are also in the dish list, so they get photos too.
fs.mkdirSync("public/images", { recursive: true });
const credits = [];

for (const name of dishes) {
  const file = `public/images/${slug(name)}.jpg`;
  if (fs.existsSync(file)) { console.log("already have", name); continue; }
  const q = search[name] || name;
  const url = `https://pixabay.com/api/?key=${key}&q=${encodeURIComponent(q)}&image_type=photo&orientation=horizontal&safesearch=true&per_page=3`;
  const res = await fetch(url);
  if (!res.ok) { console.log("Pixabay error", res.status, "- check your API key"); break; }
  const photo = (await res.json()).hits?.[0];
  if (!photo) { console.log("no photo found for", name); continue; }
  const img = await fetch(photo.largeImageURL);
  fs.writeFileSync(file, Buffer.from(await img.arrayBuffer()));
  credits.push(`${name}: photo by ${photo.user} on Pixabay (${photo.pageURL})`);
  console.log("saved", name);
}
if (credits.length) fs.appendFileSync("public/images/CREDITS.txt", credits.join("\n") + "\n");
console.log("Done. Open the site and check each photo; delete a file and re-run, or replace it by hand, if one looks wrong.");
