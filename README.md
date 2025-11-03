This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://github.com/vercel/next.js/tree/canary/packages/create-next-app).

## Getting Started/ Set up Instructions

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.js`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.


## Checklist of Rubric Requirements

Catalog.jsx: 
Fetch API data (initial load), shared state for filters + cart, interval stock updates with cleanup

ProductList.jsx: 
Maps products to cards (key={id})

ProductCard.jsx: 
Disable Add button if out of stock; show “Out of stock”

CategoryFilter + PriceFilter: 
Controlled inputs that update parent state

CartSummary.jsx: 
Show item count + total price; decrement and reset actions

StatusMessage.jsx: 
Shows correct message based on state (loading, error, or empty)

