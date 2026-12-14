# BiteRush 🍔

Big cravings, delivered fast. A fast food ordering and table booking app for a kitchen in Kudlu Gate, Bengaluru, built with React and TypeScript.

It is a demo: there are no real orders or payments, and everything you do is saved only in your own browser.

**Live demo: https://biterush-mu.vercel.app**

![Home page](docs/home.png)

## Features

- **Menu of 30 dishes** with categories, search, a veg-only switch and price sorting.
- **Customise** pizzas, burgers and more with sizes and extras; the price updates as you choose.
- **Wishlist:** tap the heart, then add everything to the cart at once.
- **Cart** with quantities, coupon codes (`BITE50`, `FIRST10`), 5% GST and free delivery from ₹499.
- **Checkout** with address checks and a demo UPI, card or cash choice. No card or UPI details are ever asked for.
- **Order tracking:** Placed → Preparing → On the way → Delivered, with cancel, history and one-tap reorder.
- **Table booking** with time slots that fill up, validation and cancellation.
- **Admin demo** at `/admin`: orders, sales, top dishes and bookings.
- Light and dark themes, works on phones, keyboard friendly.

| Customise a dish | Track an order |
| --- | --- |
| ![Dish](docs/dish.png) | ![Tracking](docs/track.png) |

| Book a table | Admin demo |
| --- | --- |
| ![Booking](docs/book.png) | ![Admin](docs/admin.png) |

![Dark theme](docs/dark.png)

## Run it locally

Needs Node 18 or newer.

```bash
npm install
npm run dev        # http://localhost:5173
npm run lint && npm test && npm run build
```

## Deploy on Vercel

Import the repository and click **Deploy**. The Vite preset is detected, no environment variables are needed, and `vercel.json` makes page links work on refresh.

## How it is organised

```
src/data        menu, shop details, photo credits
src/lib         cart, orders, bookings, validation (plain TypeScript, unit tested)
src/components  header, cards, dialogs, cart
src/pages       home, menu, wishlist, checkout, orders, booking, about, admin
public/photos   dish photos
```

## Demo limits

- Data is stored with `localStorage`, so it stays on one device and the admin page only sees that browser's orders.
- The order status follows a timer (about six minutes), since there is no real kitchen.

## Credits

Dish photos are from Wikimedia Commons under their own licences: see [CREDITS.md](CREDITS.md). The map is from OpenStreetMap.

## Tech

React 19, TypeScript, Vite, React Router, Vitest, ESLint, GitHub Actions, Vercel.
