# CraveFinds (React + Vite + Tailwind)

A ReactJS rebuild of my **USERDES** project (CraveFinds, a food discovery site), originally a static
HTML/CSS/Bootstrap prototype. Colors, fonts (Fraunces + Poppins), spacing and the mobile-first
responsive layout follow the original design.

## Run it

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
```

## Tech
- [Vite](https://vite.dev) + React 19
- Tailwind CSS v4 via `@tailwindcss/vite` (design tokens live in `src/index.css`)
- Font Awesome icons + Google Fonts loaded in `index.html`

## Components (`src/components/`)
| Component | Props it receives | Purpose |
|---|---|---|
| `Navbar` | `favoritesCount`, `onShowFavorites` | Sticky nav, saved counter, mobile menu toggle |
| `Hero` | `search`, `onSearchChange`, `onSearchSubmit`, `popularSearches` | Controlled search bar + popular searches |
| `SectionHeading` | `label`, `title`, `subtitle`, `actionHref`, `actionText` | Reusable section title |
| `CategoryCard` | `name`, `icon`, `blurb`, `count`, `active`, `onSelect` | Clickable category |
| `DishExplorer` | dishes + all filter state/handlers | Live search, category tabs, saved filter |
| `DishCard` / `FavoriteButton` | `dish`, `isFavorite`, `onToggleFavorite`, `onOpen` | Dish tile with like toggle |
| `RecipeModal` | `dish`, `isFavorite`, `onToggleFavorite`, `onClose` | Ingredients and cooking steps |
| `SurpriseMe` | `dishes`, `onOpenDish` | Random dish picker |
| `Newsletter` / `Footer` / `Logo` | | Validated signup form, footer, brand mark |

## Dynamic data
`src/data/dishes.js` holds the dishes as an array of objects (name, category, image, ingredients, steps).
They are rendered with `.map()` and a unique `key` (the dish `id`) in `DishExplorer`, `RecipeModal`,
`Navbar`, `CategoryCard` lists, and the popular-search buttons.

## useState features
1. **Live search** (`Hero` + `DishExplorer`): one controlled `search` string lifted to `App`.
2. **Category tabs / category cards**: `category` state filters the list.
3. **Favorites (like / bookmark)** with a counter in the navbar and a "Saved" filter.
4. **Mobile menu toggle** in `Navbar`.
5. **Controlled newsletter form** with validation in `Newsletter`.
6. **Surprise Me** random pick with a rolling state.
7. Recipe modal open/close (`activeDish`).
