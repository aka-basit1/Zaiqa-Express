import { useState } from "react";
import { Item, photos } from "./data";

const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

const spots = [[60, 50], [100, 52], [45, 85], [82, 80], [115, 88], [62, 115], [100, 118]];

export function Pizza({ dots }: { dots: string[] }) {
  return (
    <svg className="pizza" viewBox="4 4 152 152" aria-hidden="true">
      <circle cx="80" cy="80" r="76" fill="#E3A857" />
      <circle cx="80" cy="80" r="66" fill="#D8452B" />
      <circle cx="80" cy="80" r="62" fill="#F7C948" />
      {spots.map((p, i) => <circle key={i} cx={p[0]} cy={p[1]} r="8" fill={dots[i % dots.length]} />)}
      <path d="M80 18V142M18 80H142M36 36L124 124M124 36L36 124" stroke="#E3A857" strokeWidth="2" />
    </svg>
  );
}

export function PizzaPhoto({ name, dots }: { name: string; dots: string[] }) {
  const [failed, setFailed] = useState(false);
  if (failed) return <Pizza dots={dots} />;
  return <img className="pizza-photo" src={`/images/hero-${slug(name)}.jpg`} alt={name} onError={() => setFailed(true)} />;
}

const bg: Record<string, string> = {
  Karahi: "#FFE9B0", "Biryani & Rice": "#FFF1D6", BBQ: "#FFD9C7",
  Burgers: "#FFE3A3", Pizza: "#FFE3A3", Sandwiches: "#F6E7C8", Shakes: "#FFD6DE",
};
const pizzaDots: Record<string, string[]> = {
  Pepperoni: ["#B5261E"], Chicken: ["#E8782A", "#3F8F32"], Fajita: ["#2B1A12", "#3F8F32", "#D52B1E"], Vegetable: ["#3F8F32", "#D52B1E", "#2B1A12"],
};

// Draws a simple illustration for each dish. A real photo (see data.ts) replaces it.
export function FoodImage({ item }: { item: Item }) {
  const [failed, setFailed] = useState(false);
  const n = item.name.toLowerCase();
  // Looks for public/images/<dish-name>.jpg. If the file is missing, the illustration shows instead.
  if (!failed) {
    const src = photos[item.name] || `/images/${slug(item.name)}.jpg`;
    return <img src={src} alt={item.name} loading="lazy" onError={() => setFailed(true)} />;
  }

  if (item.cat === "Pizza") {
    return <div className="fi-pizza"><Pizza dots={pizzaDots[item.name.split(" ")[0]]} /></div>;
  }

  let art;
  if (item.cat === "Karahi & Nihari") {
    const c = n.includes("mutton") ? "#A8451E" : n.includes("beef") ? "#8E2F1B" : "#D9822B";
    art = (
      <g>
        <ellipse cx="100" cy="122" rx="62" ry="6" fill="rgba(0,0,0,.12)" />
        <rect x="12" y="60" width="176" height="7" rx="3.5" fill="#2B2B2B" />
        <path d="M30 64 Q100 150 170 64Z" fill="#2B2B2B" />
        <ellipse cx="100" cy="64" rx="70" ry="14" fill="#444" />
        <ellipse cx="100" cy="64" rx="62" ry="10" fill={c} />
        {[[75, 62], [100, 66], [124, 62], [88, 68], [112, 60]].map((p, i) => <circle key={i} cx={p[0]} cy={p[1]} r="5" fill="rgba(0,0,0,.28)" />)}
        <path d="M82 58q10-5 20 0M108 66q8-4 16 0" stroke="#3F8F32" strokeWidth="4" fill="none" strokeLinecap="round" />
        <path d="M80 44q-6-10 0-18M100 40q-6-10 0-18M120 44q-6-10 0-18" stroke="#fff" strokeWidth="4" fill="none" strokeLinecap="round" opacity=".7" />
      </g>
    );
  } else if (item.cat === "Biryani & Rice") {
    const zeera = n.includes("zeera");
    art = (
      <g>
        <ellipse cx="100" cy="104" rx="82" ry="20" fill="#fff" stroke="#DDD" strokeWidth="2" />
        <path d="M45 102Q100 10 155 102Z" fill={zeera ? "#F3E6B3" : "#F2B84B"} />
        {[[80, 80], [105, 60], [125, 85], [95, 92], [70, 96]].map((p, i) => <circle key={i} cx={p[0]} cy={p[1]} r="3" fill="rgba(255,255,255,.7)" />)}
        {!zeera && [[88, 70], [114, 74], [100, 52]].map((p, i) => <circle key={i} cx={p[0]} cy={p[1]} r="9" fill="#8B4A24" />)}
        {!zeera && <circle cx="132" cy="96" r="6" fill="#3F8F32" />}
        <path d="M70 30q-6-10 0-18M130 30q-6-10 0-18" stroke="#fff" strokeWidth="4" fill="none" strokeLinecap="round" opacity=".7" />
      </g>
    );
  } else if (item.cat === "BBQ") {
    const seekh = n.includes("seekh");
    const chunk = n.includes("malai") ? "#F3DFB2" : "#D9622B";
    art = seekh ? (
      <g>{[38, 66, 94].map((y) => <rect key={y} x="26" y={y} width="148" height="18" rx="9" fill="#8E4A2A" />)}
        <path d="M20 128q10-10 20 0t20 0t20 0" stroke="#E4002B" strokeWidth="5" fill="none" /></g>
    ) : (
      <g>{[48, 92].map((y) => (
        <g key={y}><line x1="14" y1={y} x2="186" y2={y} stroke="#999" strokeWidth="4" strokeLinecap="round" />
          {[30, 62, 94, 126].map((x, i) => <rect key={x} x={x} y={y - 15} width="26" height="30" rx="8" fill={i === 2 ? "#3F8F32" : chunk} />)}</g>
      ))}</g>
    );
  } else if (item.cat === "Burgers") {
    const dbl = n.includes("double");
    const patty = n.includes("beef") ? "#5A301C" : "#D9892B";
    const lift = dbl ? 16 : 0;
    art = (
      <g>
        <rect x="42" y="108" width="116" height="18" rx="9" fill="#E0A24A" />
        <rect x="40" y="94" width="120" height="14" rx="7" fill={patty} />
        {dbl && <rect x="40" y="80" width="120" height="14" rx="7" fill={patty} />}
        <rect x="42" y={82 - lift} width="116" height="8" fill="#FFC72C" />
        <path d={`M38 ${82 - lift}q10 10 20 0t20 0t20 0t20 0t20 0t20 0`} fill="none" stroke="#5FA83F" strokeWidth="9" />
        <path d={`M44 ${72 - lift}Q100 ${-12 - lift} 156 ${72 - lift}Z`} fill="#E8A94F" />
        {[[80, 40], [100, 32], [120, 42], [92, 52], [112, 56]].map((p, i) => <ellipse key={i} cx={p[0]} cy={p[1] - lift} rx="4" ry="2" fill="#FFF3D0" />)}
      </g>
    );
  } else if (item.cat === "Sandwiches") {
    art = n.includes("roll") ? (
      <g transform="rotate(-18 100 70)">
        <rect x="36" y="46" width="128" height="48" rx="24" fill="#E8B96A" />
        <ellipse cx="160" cy="70" rx="11" ry="22" fill="#C9603A" />
        <circle cx="160" cy="60" r="5" fill="#3F8F32" /><circle cx="160" cy="80" r="5" fill="#F3E3B3" />
      </g>
    ) : (
      <g>
        <path d="M25 118L100 30L175 118Z" fill="#F0D9A0" stroke="#C99A4A" strokeWidth="3" />
        <path d="M45 118L100 54L155 118Z" fill="#7BB661" />
        <path d="M62 118L100 74L138 118Z" fill="#E8503A" />
        <path d="M78 118L100 92L122 118Z" fill="#FFC72C" />
      </g>
    );
  } else {
    const col = n.includes("mango") ? "#FFB733" : n.includes("oreo") ? "#8A6B5B" : "#5A3425";
    art = (
      <g>
        <line x1="112" y1="34" x2="136" y2="6" stroke="#E4002B" strokeWidth="6" strokeLinecap="round" />
        <path d="M62 36H138L125 122Q100 132 75 122Z" fill={col} stroke="#fff" strokeWidth="3" />
        <ellipse cx="100" cy="34" rx="42" ry="12" fill="#fff" />
        <circle cx="100" cy="24" r="7" fill="#E4002B" />
        {n.includes("oreo") && [[84, 70], [112, 88], [92, 104]].map((p, i) => <rect key={i} x={p[0]} y={p[1]} width="10" height="7" rx="2" fill="#2B1A12" />)}
      </g>
    );
  }
  return <svg className="food" viewBox="0 0 200 140" role="img" aria-label={item.name}>{art}</svg>;
}
