
# Check-in @ Jack & Tory's

A fictional Italian-inspired takeaway restaurant,
developed as an end-to-end simulation of a commercial
web development assignment.

The project combines original branding, commercial
copywriting and responsive interface design with an
interactive ordering experience.

## Live Demo

[Explore the live project](https://portfolio.wiredbyweyer.be/projectsShowcase/check-in-jack-torys/)

## Technology Stack

- React
- TypeScript
- Vite
- Tailwind CSS
- Custom CSS
- shadcn/ui

## Features

- Responsive restaurant landing page
- Data-driven product menu
- Featured signature dish
- Interactive shopping cart
- Product quantity management
- Automatic item count and price calculations
- Slide-out cart drawer
- Checkout preview dialog
- Localised EUR currency formatting

## Technical Implementation

### Data Model

Menu items are defined through a typed `Dish` model,
containing identifiers, names, descriptions, prices,
categories and image references.

Product data is separated from the presentation layer
in `src/data/menu.ts`.

### State Management

Cart functionality is implemented using React's
`useState` hook and a typed `Record<number, number>`
to associate product identifiers with quantities.

State updates are handled immutably. Products are
automatically removed when their quantity reaches zero.

Cart contents, item counts and order totals are derived
from the current state.

### User Interface

The interface combines Tailwind CSS utility classes
with custom styling and reusable shadcn/ui components.

Sheet and Dialog components provide the cart drawer
and checkout preview respectively.

Responsive layouts, lazy-loaded product imagery and
a consistent visual identity support the customer
journey from menu discovery to order composition.

## Project Structure

```text
src/
├── components/
│   └── ui/
│       ├── button.tsx
│       ├── dialog.tsx
│       └── sheet.tsx
├── data/
│   └── menu.ts
├── lib/
│   └── utils.ts
├── App.tsx
├── App.css
├── index.css
└── main.tsx
```

## Getting Started

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Create a production build:

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

## Deployment

Vite is configured for deployment under the portfolio's
project showcase directory.

Image references use `import.meta.env.BASE_URL` to
support deployment within a nested URL path.

## Project Scope

This application is a frontend demonstration.

Cart state is maintained in memory. No real orders
are submitted, payments processed or customer data
stored.

## Author

Joeri Van De Weyer

Wired by Weyer | GORILLAX
