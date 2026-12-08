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

## Pages / routes (`src/pages/`)
Routing uses a tiny History-API router (`src/components/Router.jsx`: `Link`, `navigate`, `useLocation`), so no extra dependency is needed.

| Route | Page (original USERDES file) |
|---|---|
| `/` | LandingPage (landingpage.html) |
| `/login`, `/signup`, `/forgot-password` | Auth pages (login / signup / forgotpassword.html) |
| `/home` | HomePage (homepage.html) |
| `/dishes?category=Pasta` | DishesPage (dishes, maindishes, pasta, desserts, drinks.html) |
| `/surprise` | SurprisePage (surpriseme.html) |
| `/notebook` | NotebookPage (Figma notebook design) |
| `/profile`, `/profile/edit` | ProfilePage, EditProfilePage |
| `/settings`, `/settings/security`, `/settings/communications`, `/settings/ads` | Settings pages |

Demo notes: any non-empty login works; the forgot-password verification code is `1234` (3 wrong tries show the "Too Much Attempt" screen).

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
8. Login / signup / edit-profile / security forms with validation, a multi-step forgot-password flow,
   settings toggle switches, profile "My Notebook" (shows saved dishes) and notification bell dropdown.
9. **Notebook** (`/notebook`): hearting a dish automatically adds a recipe card; cards can be edited,
   deleted, or created by hand (`NoteModal`). Saved in `localStorage`, so notes survive a refresh.
10. **Playable YouTube videos** under each recipe's cooking steps (`VideoPlayer`, click-to-play, no redirect).
11. **Surprise Me** slot-machine shuffle animation (dishes flash by, slow down, then pop in).
The Notebook state, favorites and profile are lifted to `App.jsx` so every page shares them.
Price and time values on the notebook cards are rough estimates.
