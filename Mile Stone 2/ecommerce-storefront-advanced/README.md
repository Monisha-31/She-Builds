# ShopEasy - E-Commerce Storefront (Advanced)

A responsive online store built with React and the free [Fake Store API](https://fakestoreapi.com).

**Live demo:** https://ecommerce-storefront-advanced.onrender.com

## Features
**Core**
- Product listing (image, title, price, rating) fetched from the API, with loading and error states
- Product details page (`/product/:id`)
- Cart: add, increase, decrease, remove, item totals, grand total, live navbar badge
- Category filter, search by title, sort by price
- Cart saved in localStorage; empty cart state; 404 page; responsive layout

**Bonus**
- Wishlist (heart button, `/wishlist` page, saved in localStorage)
- Checkout form with validation and a demo order confirmation
- Pagination (8 products per page)
- Dark / light mode (remembers your choice)
- Custom hooks: `useFetch`, `useLocalStorage`, `useTheme`

## Tech stack
React 18, Vite, React Router, Context API, plain CSS, Fake Store API

## Setup
```bash
npm install
npm run dev
```
Open the address shown in the terminal (usually http://localhost:5173). Do not open `index.html` by double-clicking it: a Vite app only runs through the dev server. Build for production with `npm run build`.

## Deployment
Vercel or Netlify: build command `npm run build`, output folder `dist`. `vercel.json` and `public/_redirects` make routes such as `/cart` work after a refresh.

## Screenshots
| Mobile | Desktop |
|---|---|
| ![mobile](screenshots/mobile.png) | ![desktop](screenshots/desktop.png) |

## AI usage note
AI was used for <describe: e.g. planning, debugging, explanations>. I reviewed and understand every component in this project.
