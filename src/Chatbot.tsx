import { useEffect, useRef, useState } from "react";
import { reply, CartLine } from "./chat";

type Msg = { from: "bot" | "me"; text: string };
const chips = ["Lunch under 1000", "Calories in Chicken Biryani", "My order", "Raat ko kya khaoon"];

function ChatIcon() {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true">
      <path d="M4 8a4 4 0 0 1 4-4h16a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H14l-6 5v-5H8a4 4 0 0 1-4-4z" fill="#FFFFFF" />
      <circle cx="11" cy="13" r="2" fill="#D9480F" /><circle cx="16" cy="13" r="2" fill="#D9480F" /><circle cx="21" cy="13" r="2" fill="#D9480F" />
    </svg>
  );
}

export default function Chatbot({ cart }: { cart: CartLine[] }) {
  const [open, setOpen] = useState(false);
  const [text, setText] = useState("");
  const [typing, setTyping] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([
    { from: "bot", text: "Salam! Ask me about calories, ingredients or what to eat. Budget bata dein, main meal suggest karunga." },
  ]);
  const end = useRef<HTMLDivElement>(null);
  useEffect(() => {
    end.current?.scrollIntoView({ block: "end" });
  }, [msgs, open, typing]);

  const send = (t: string) => {
    if (!t.trim() || typing) return;
    const prev = [...msgs].reverse().find((m) => m.from === "me")?.text ?? "";
    setMsgs((m) => [...m, { from: "me", text: t }]);
    setText("");
    setTyping(true);
    setTimeout(() => {
      setMsgs((m) => [...m, { from: "bot", text: reply(t, cart, prev) }]);
      setTyping(false);
    }, 2000 + Math.random() * 1000);
  };

  if (!open) return <button className="chat-fab" onClick={() => setOpen(true)} aria-label="Open Zaiqa AI chat"><ChatIcon /><span>Ask Zaiqa AI</span></button>;

  return (
    <div className="chat">
      <div className="chat-head">
        <b><ChatIcon /> Zaiqa AI</b>
        <button onClick={() => setOpen(false)} aria-label="Close chat">Close</button>
      </div>
      <div className="chat-body">
        {msgs.map((m, i) => <p key={i} className={"msg " + m.from}>{m.text}</p>)}
        {typing && <p className="msg bot typing"><span></span><span></span><span></span></p>}
        <div ref={end} />
      </div>
      <div className="chips">{chips.map((c) => <button key={c} onClick={() => send(c)}>{c}</button>)}</div>
      <form onSubmit={(e) => { e.preventDefault(); send(text); }}>
        <input value={text} onChange={(e) => setText(e.target.value)} placeholder="Type your question" aria-label="Message" />
        <button type="submit">Send</button>
      </form>
    </div>
  );
}
