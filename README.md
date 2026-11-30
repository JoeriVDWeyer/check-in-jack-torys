
# Check-in @ Jack & Tory's

**React Frontend Development · Branding · 2026**

![Check-in @ Jack & Tory's](hero.png)

A fictional Italian-inspired takeaway restaurant developed as an end-to-end simulation of a commercial client assignment.

The project combines original branding, commercial copywriting and responsive interface design with an interactive takeaway ordering experience.

## Project Links

- [Live Demo](https://portfolio.wiredbyweyer.be/projectsShowcase/check-in-jack-torys/)
- [Portfolio Case Study — Wired by Weyer](https://portfolio.wiredbyweyer.be/projects/check-in-jack-torys)

## Technology Stack

| Technology | Purpose |
|---|---|
| React | Component-based frontend development |
| TypeScript | Type-safe application logic |
| Vite | Development and build tooling |
| Tailwind CSS | Utility-based styling |
| Custom CSS | Visual identity and interface styling |
| shadcn/ui | Reusable interface components |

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

Menu items are defined through a typed `Dish` model containing identifiers, names, descriptions, prices, categories and image references.

Product data is separated from the presentation layer in `src/data/menu.ts`.

### State Management

Cart functionality is implemented using React's `useState` hook and a typed `Record<number, number>` to associate product identifiers with quantities.

State updates are handled immutably. Products are automatically removed when their quantity reaches zero.

Cart contents, item counts and order totals are derived from the current state.

### User Interface

The interface combines Tailwind CSS utility classes with custom styling and reusable shadcn/ui components.

Sheet and Dialog components provide the cart drawer and checkout preview respectively.

Responsive layouts, lazy-loaded product imagery and a consistent visual identity support the customer journey from menu discovery to order composition.

## Branding and Creative Concept

The project simulates the complete creative and technical process of a commercial assignment, from initial client intake to brand development and frontend implementation.

The restaurant name, Check-in @ Jack & Tory's, is a phonetic play on Chicken Cacciatore.

The fictional chef GiacaMULTO MANGARE contributes to the playful brand narrative.

Original naming, visual storytelling, commercial copywriting and interface design were combined to create a distinctive restaurant experience.

## Project Structure

```text
src/
├── assets/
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
npm ci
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

Vite is configured for deployment under the Wired by Weyer portfolio's project showcase directory.

Image references use `import.meta.env.BASE_URL` to support deployment within a nested URL path.

## Build Status

The production build was successfully verified in November 2026.

A non-blocking Vite configuration compatibility warning remains concerning the use of `__dirname`.

## Project Scope

This application is a functional frontend demonstration rather than a production restaurant ordering platform.

Cart state is maintained in memory. No real orders are submitted, payments processed or customer data stored.

## Competencies Demonstrated

- Frontend engineering
- TypeScript
- Component-based architecture
- State management
- Responsive web design
- UI/UX design
- Branding and visual identity
- Commercial copywriting
- Creative concept development

## Author

**Joeri Van De Weyer**

Wired by Weyer — Engineering & Integration

GORILLAX — Branding & Experience

[Visit my portfolio](https://portfolio.wiredbyweyer.be/)
