# Furniture City frontend demo

A responsive, frontend-only furniture showroom and catalogue proposal. It is an
independent concept demo and is not affiliated with or operated by Furniture
City Nigeria. Product names, prices, contact details, and availability are
illustrative.

The application and its Vite configuration live in [`frontend/`](./frontend/).

## Features

- Responsive showroom homepage, category catalogue, and product detail pages.
- Client-side search, category browsing, and product sorting.
- Cart enquiry list and wishlist persisted in the browser's local storage.
- Accessible navigation, dialogs, drawers, and reduced-motion behavior.
- Hash-based routing so the production build also works on static hosting.

There is no backend, account system, inventory connection, payment processing,
or real checkout. The cart is an enquiry list, not an order or payment flow.

## Requirements

- Node.js 20 or newer
- npm

## Local development

```sh
cd frontend
npm ci
npm run dev
```

The development server prints its local URL when ready.

## Validation and production build

```sh
cd frontend
npm run typecheck
npm run build
npm run preview
```

The production output is written to `frontend/dist/`. `npm run build` runs the
TypeScript project build before Vite creates the static site.

## Main routes

| Route | Page |
| --- | --- |
| `/#/` | Homepage |
| `/#/shop` | Catalogue |
| `/#/product/:slug` | Product detail |
| `/#/design-system` | Design-system preview |
| `/#/inspiration`, `/#/about`, `/#/contact` | Content placeholders |

Unknown routes show the custom not-found page.

## Vercel deployment

Vercel can deploy this as a static Vite project:

1. Import the Git repository into Vercel and set the Root Directory to `frontend`.
2. Select the Vite framework preset (or leave it auto-detected).
3. Use `npm run build` as the build command and `dist` as the output directory.
4. Deploy; no environment variables or server-side functions are required.

Routing uses URL hashes, so no history fallback or custom rewrite is needed.
# fcity
