import { useEffect, useRef, useState } from "react";
import { menu, sizes, sections, contact, dealCards, Item } from "./data";
import { CartLine } from "./chat";
import Chatbot from "./Chatbot";
import { PizzaPhoto, FoodImage } from "./FoodImage";
import Herbs from "./Herbs";

const rs = (n: number) => "Rs. " + n.toLocaleString();

const allCats = sections.flatMap((s) => s.cats);
const idOf = (c: string) => "cat-" + c.toLowerCase().replace(/[^a-z0-9]+/g, "-");

// Hero pizzas (illustrations, see FoodImage.tsx)
const pizzas = [
  { name: "Pepperoni Pizza", dots: ["#B5261E"] },
  { name: "Chicken Tikka Pizza", dots: ["#E8782A", "#3F8F32"] },
  { name: "Fajita Pizza", dots: ["#2B1A12", "#3F8F32", "#D52B1E"] },
  { name: "Vegetable Pizza", dots: ["#3F8F32", "#D52B1E", "#2B1A12"] },
];

export default function App() {
  const [active, setActive] = useState(allCats[0]);
  const lock = useRef(false);
  const bar = useRef<HTMLDivElement>(null);

  // Highlights the category the customer is currently looking at.
  useEffect(() => {
    const onScroll = () => {
      if (lock.current) return;
      let current = allCats[0];
      for (const c of allCats) {
        const el = document.getElementById(idOf(c));
        if (el && el.getBoundingClientRect().top <= 150) current = c;
      }
      setActive(current);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Keeps the highlighted button in view inside the bar.
  useEffect(() => {
    const b = bar.current;
    const el = b?.querySelector<HTMLElement>(".on");
    if (b && el) b.scrollTo({ left: el.offsetLeft - b.clientWidth / 2 + el.clientWidth / 2, behavior: "smooth" });
  }, [active]);

  const goTo = (c: string) => {
    setActive(c);
    lock.current = true;
    document.getElementById(idOf(c))?.scrollIntoView({ behavior: "smooth", block: "start" });
    setTimeout(() => { lock.current = false; }, 900);
  };
  const [cart, setCart] = useState<CartLine[]>([]);
  const [showCart, setShowCart] = useState(false);
  const [placed, setPlaced] = useState(false);

  const [pick, setPick] = useState<Record<number, string>>({});

  // For pizzas, returns a copy of the item with the chosen size, its price and calories.
  const sizedItem = (i: Item): Item => {
    if (i.cat !== "Pizza") return i;
    const n = sizes.findIndex((s) => s.label === (pick[i.id] || "Medium"));
    const s = sizes[n];
    return { ...i, id: i.id * 100 + n + 1, name: `${i.name} (${s.label})`, price: Math.round((i.price * s.factor) / 50) * 50, cal: Math.round(i.cal * s.factor) };
  };

  const change = (item: Item, d: number) =>
    setCart((c) => {
      const line = c.find((l) => l.item.id === item.id);
      if (!line) return d > 0 ? [...c, { item, qty: 1 }] : c;
      return c.map((l) => (l.item.id === item.id ? { ...l, qty: l.qty + d } : l)).filter((l) => l.qty > 0);
    });

  const count = cart.reduce((s, l) => s + l.qty, 0);
  const total = cart.reduce((s, l) => s + l.qty * l.item.price, 0);

  return (
    <>
      <header className="nav">
        <b className="logo">ZAIQA EXPRESS</b>
        <button className="btn yellow" onClick={() => { setShowCart(true); setPlaced(false); }}>Cart ({count})</button>
      </header>

      <section className="hero">
        <Herbs className="herb-a" />
        <div className="hero-text">
          <p className="tag">Desi + fast food</p>
          <h1>We provide the best food for you</h1>
          <p>Order your favourites or ask our AI what to eat for your budget.</p>
          <a className="btn red" href="#menu">Order now</a>
        </div>
        <div className="hero-art">
          <img className="hero-photo" src="/images/chicken-karahi.jpg" alt="Chicken karahi" />
          <div className="ring">
            {pizzas.map((p, i) => (
              <div key={p.name} className={"slide s" + (i + 1)}>
                <PizzaPhoto name={p.name} dots={p.dots} />
                <b>{p.name}</b>
              </div>
            ))}
          </div>
        </div>
        <Herbs className="herb-b" />
      </section>

      <main id="menu" className="menu">
        <div className="catbar" ref={bar}>
          {allCats.map((c) => (
            <button key={c} className={c === active ? "on" : ""} onClick={() => goTo(c)}>{c}</button>
          ))}
        </div>
        {sections.map((sec) => (
          <section key={sec.title} className="sec">
            {sec.cats.length > 1 && (
              <>
                <h2>{sec.title}</h2>
                <p className="sec-sub">{sec.subtitle}</p>
              </>
            )}
            {sec.cats.map((c) => (
              <div key={c} id={idOf(c)} className="cat-block">
                {sec.cats.length > 1 ? (
                  <h3 className="cat-title">{c}</h3>
                ) : (
                  <>
                    <h2>{sec.title}</h2>
                    <p className="sec-sub">{sec.subtitle}</p>
                  </>
                )}
                <div className="grid">
                  {c === "Deals" && dealCards.map((d) => (
                    <article key={d.item.id} className="card deal">
                      <div className="deal-head">
                        <span className="cat">{d.deal.serves}</span>
                        <span className="save">Save {rs(d.save)}</span>
                        <h3>{d.deal.name}</h3>
                      </div>
                      <div className="body">
                        <ul className="deal-list">
                          {d.lines.map((l) => (
                            <li key={l} className={l.startsWith("Free") ? "free" : ""}>{l}</li>
                          ))}
                        </ul>
                        <div className="pills"><span>{d.item.cal} kcal</span><span>{d.item.protein}g protein</span></div>
                        <div className="row">
                          <div>
                            <b className="price">{rs(d.item.price)}</b>
                            <s className="was">{rs(d.worth)}</s>
                          </div>
                          <button className="add" onClick={() => change(d.item, 1)} aria-label={"Add " + d.deal.name}>+</button>
                        </div>
                      </div>
                    </article>
                  ))}

                  {menu.filter((i) => i.cat === c).map((i) => {
                    const v = sizedItem(i);
                    return (
                      <article key={i.id} className="card">
                        <div className="photo">
                          <FoodImage item={i} />
                          <span className="cat">{i.cat}</span>
                        </div>
                        <div className="body">
                          <h3>{i.name}</h3>
                          <p className="ing">{i.ingredients}</p>
                          {i.cat === "Pizza" && (
                            <div className="sizes">
                              {sizes.map((s) => (
                                <button key={s.label} className={(pick[i.id] || "Medium") === s.label ? "on" : ""} onClick={() => setPick({ ...pick, [i.id]: s.label })}>
                                  {s.label}
                                </button>
                              ))}
                            </div>
                          )}
                          <div className="pills"><span>{v.cal} kcal</span><span>{i.protein}g protein</span></div>
                          <div className="row">
                            <b className="price">{rs(v.price)}</b>
                            <button className="add" onClick={() => change(v, 1)} aria-label={"Add " + v.name}>+</button>
                          </div>
                        </div>
                      </article>
                    );
                  })}
                </div>
              </div>
            ))}
          </section>
        ))}
      </main>

      <footer className="foot">
        <div className="foot-grid">
          <div>
            <b className="foot-logo">ZAIQA EXPRESS</b>
            <p>Desi Pakistani food, pizzas, burgers and shakes, made fresh and delivered fast.</p>
          </div>
          <div>
            <h4>Contact</h4>
            <p><a href={"tel:" + contact.phone.replace(/\s/g, "")}>{contact.phone}</a></p>
            <p><a href={"https://wa.me/" + contact.whatsapp} target="_blank" rel="noreferrer">WhatsApp us</a></p>
            <p><a href={"mailto:" + contact.email}>{contact.email}</a></p>
          </div>
          <div>
            <h4>Visit us</h4>
            <p>{contact.address}</p>
            <p>{contact.hours}</p>
          </div>
          <div>
            <h4>Reviews</h4>
            <p>Enjoyed your meal? Tell us how we did.</p>
            {contact.reviewLink && <a className="btn red" href={contact.reviewLink} target="_blank" rel="noreferrer">Write a review</a>}
          </div>
        </div>
        <p className="foot-note">Zaiqa Express. Demo restaurant: no real payments are taken.</p>
      </footer>


      {showCart && (
        <aside className="drawer">
          <div className="row">
            <h2>Your order</h2>
            <button className="btn" onClick={() => setShowCart(false)}>Close</button>
          </div>
          {placed ? (
            <p className="ok">Order placed! This is a demo, so nothing was charged. Thank you.</p>
          ) : !cart.length ? (
            <p>Your cart is empty. Add something from the menu.</p>
          ) : (
            <>
              {cart.map((l) => (
                <div key={l.item.id} className="line">
                  <span>{l.item.name}</span>
                  <span className="qty">
                    <button onClick={() => change(l.item, -1)} aria-label="Remove one">-</button>
                    {l.qty}
                    <button onClick={() => change(l.item, 1)} aria-label="Add one">+</button>
                  </span>
                  <b>{rs(l.qty * l.item.price)}</b>
                </div>
              ))}
              <p className="total">Total: {rs(total)}</p>
              <form onSubmit={(e) => { e.preventDefault(); setPlaced(true); setCart([]); }}>
                <input required placeholder="Full name" aria-label="Full name" />
                <input required type="tel" placeholder="Phone number" aria-label="Phone number" />
                <input required placeholder="Delivery address" aria-label="Delivery address" />
                <button className="btn red" type="submit">Place order (cash on delivery)</button>
              </form>
            </>
          )}
        </aside>
      )}

      <Chatbot cart={cart} />
    </>
  );
}
