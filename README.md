# Capital Rides — Rent a Car & Pick and Drop, Islamabad

A complete, responsive React website for a car rental / pick & drop business in
Islamabad, built with Vite, React Router and React Helmet Async.

## Getting started

```bash
npm install
npm run dev
```

Then open the local URL Vite prints (usually `http://localhost:5173`).

To build for production:

```bash
npm run build
npm run preview
```

## First things to edit

1. **`src/config.js`** — business name, phone number, WhatsApp number, email,
   and Google Maps link/embed. This one file drives every "Book Now" and
   floating WhatsApp button across the site.
2. **`src/data/vehicles.js`** — your fleet. Swap the placeholder Unsplash
   images for real photos of your cars.
3. **`src/data/services.js`, `src/data/locations.js`, `src/data/faqs.js`** —
   service copy, service-area copy and FAQ content.
4. **`public/favicon.svg`** — replace with your own logo mark if you have one.

## Structure

```
src/
├── components/   Navbar, Footer, Hero, cards, FAQ accordion, booking form, etc.
├── pages/        One file per route (see App.jsx for the route list)
├── data/         Editable content: services, vehicles, FAQs, locations
├── config.js     Business info + WhatsApp message builder
└── index.css     Design system (colors, type, components) — no CSS framework
```

## Design notes

- Palette: near-black charcoal + brushed-steel light backgrounds with a brass
  gold accent, aimed at a premium/trustworthy transportation feel.
- Type: Space Grotesk for headings, Inter for body text, JetBrains Mono for
  the "plate" badges.
- Signature element: number-plate-style badges (`.plate` / `PlateBadge.jsx`)
  used as section eyebrows, spec chips and tags — a nod to the vehicle
  registration plate, tying the UI back to the subject matter.

## WhatsApp booking

All "Book Now" buttons and the contact form build a `wa.me` link with a
pre-filled message via `buildWhatsAppLink()` / `buildBookingMessage()` in
`src/config.js`. No backend is required. If you later want the contact form
to hit an API instead, swap the `handleSubmit` in
`src/components/BookingForm.jsx`.
