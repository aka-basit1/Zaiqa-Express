# Zaiqa Express

Online restaurant: desi Pakistani food, fast food, shakes, cart, demo checkout and an AI food assistant (English + Roman Urdu).

## Run it
Needs Node.js 18 or newer.

    npm install
    npm run dev      # open the link it prints
    npm run build    # production files go to /dist

## Where things are
- `src/data.ts`    menu, prices (PKR), calories, nutrition, ingredients. Edit this to change the menu.
- `src/App.tsx`    page: header, animated pizza hero, menu, cart, demo checkout.
- `src/Chatbot.tsx` chat window.
- `src/chat.ts`    the assistant's logic (works offline from the menu data).
- `src/styles.css` all colours and layout (responsive for mobile, iPad and PC).

## Next steps
- Real food photos: put images in `public/images` and show them in the `.photo` block in `App.tsx`.
- Smarter AI: send the user's message and the menu data to the Claude API from a small backend (never put an API key in the browser code) and show the reply in `Chatbot.tsx`.
- Real payments and orders need a backend. Checkout here is a demo only.
