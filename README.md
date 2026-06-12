# Postboom

A React + Vite + Tailwind CSS mobile-first app that connects people anonymously through shared emotional themes.

---

## Project Structure

```
postboom/
├── index.html                        # HTML entry point — mounts <div id="root">
├── vite.config.ts                    # Vite config with React plugin, Tailwind, and @/ path alias
├── tsconfig.json                     # TypeScript config (ESNext, bundler resolution, strict mode)
├── package.json                      # Dependencies and npm scripts
│
└── src/
    ├── main.tsx                      # App entry — renders <App /> into #root with StrictMode
    │
    ├── types/
    │   └── index.ts                  # Shared TypeScript types and palette constants
    │
    ├── data/
    │   └── mockData.ts               # Static mock data used while there is no backend
    │
    ├── components/                   # Reusable UI building blocks (used across multiple screens)
    │   ├── PostboomLogo.tsx          # Inline SVG tree logo
    │   ├── Avatar.tsx                # Initials-based circular avatar (sm / md / lg)
    │   ├── Bubble.tsx                # Chat message bubble (sent vs received styling)
    │   ├── TopBar.tsx                # Shared app header with optional back button
    │   └── BottomNav.tsx             # Bottom navigation bar (Menu / Chats / Profiel)
    │
    ├── screens/                      # Full-page screen components (one per app route/state)
    │   ├── LoginScreen.tsx           # Login form (email + password)
    │   ├── RegisterScreen.tsx        # Registration form (name, email, password, theme)
    │   ├── ChatsScreen.tsx           # List of matched conversations
    │   ├── ChatDetailScreen.tsx      # Individual chat thread with message input
    │   ├── ProfileScreen.tsx         # View and edit user profile
    │   └── MenuScreen.tsx            # About page, how-it-works steps, and logout
    │
    ├── app/
    │   └── App.tsx                   # Root component — manages screen state and navigation
    │
    └── styles/
        ├── index.css                 # Style entry point — imports fonts, Tailwind, and theme
        ├── tailwind.css              # Tailwind v4 directives (@import, @source)
        ├── theme.css                 # CSS custom properties, @theme tokens, and base layer
        └── fonts.css                 # Font-face declarations (Inter)
```

---

## File Responsibilities

### Entry & Config

| File | Purpose |
|------|---------|
| `index.html` | Bare HTML shell. Contains `<div id="root">` and loads `src/main.tsx` as an ES module. |
| `src/main.tsx` | Bootstraps the React app. Imports global styles and renders `<App />` inside `React.StrictMode`. |
| `vite.config.ts` | Configures Vite with the React and Tailwind plugins. Defines the `@/` path alias pointing to `src/`. |
| `tsconfig.json` | TypeScript project config. Enables strict mode, JSX transform, and mirrors the `@/` alias for type resolution. |

---

### Types & Data

| File | Purpose |
|------|---------|
| `src/types/index.ts` | Single source of truth for **TypeScript interfaces** (`Screen`, `Msg`, `Match`, `UserProfile`) and **palette colour constants** (`PURPLE`, `GOLD`, `LAVENDER`, etc.) used across the whole app. |
| `src/data/mockData.ts` | Provides **static mock data** — `MOCK_MATCHES` (three sample chat contacts), `DEFAULT_USER` (demo profile), and the `THEMES` list — until a real backend is connected. |

---

### Components

Shared UI primitives that are imported by multiple screens.

| File | Purpose |
|------|---------|
| `src/components/PostboomLogo.tsx` | Renders the Postboom tree SVG logo. Accepts an optional `className` for sizing. |
| `src/components/Avatar.tsx` | Displays a coloured circle with the contact's first initial. Supports three sizes: `sm`, `md`, `lg`. |
| `src/components/Bubble.tsx` | Renders a single chat message. Aligns right (lavender) for sent messages, left (grey) for received. |
| `src/components/TopBar.tsx` | App-wide top header. Shows the logo + title by default; when `onBack` is provided it shows a back arrow instead. |
| `src/components/BottomNav.tsx` | Three-tab bottom navigation (Menu, Chats, Profiel). Highlights the active tab and proxies navigation via `onNavigate`. |

---

### Screens

Each file represents one full-page view. Navigation is controlled by the `screen` state in `App.tsx`.

| File | Screen | Purpose |
|------|--------|---------|
| `src/screens/LoginScreen.tsx` | `"login"` | Email + password form. Calls `onLogin` on submit (no real auth yet). |
| `src/screens/RegisterScreen.tsx` | `"register"` | Registration form with name, email, password confirmation, and emotional theme picker. |
| `src/screens/ChatsScreen.tsx` | `"chats"` | Scrollable list of matched conversations showing avatar, theme badge, last message, and unread count. |
| `src/screens/ChatDetailScreen.tsx` | `"chat-detail"` | Full chat thread for a selected match. Handles local message state and auto-scrolls to the latest bubble. |
| `src/screens/ProfileScreen.tsx` | `"profile"` | Shows the logged-in user's profile. Toggling the pencil icon switches to an inline edit mode. |
| `src/screens/MenuScreen.tsx` | `"menu"` | About / info page explaining the Postboom concept, mission, privacy policy, and a logout button. |

---

### App Orchestration

| File | Purpose |
|------|---------|
| `src/app/App.tsx` | **Root component.** Holds the `screen` state (a `Screen` union type) that drives all navigation. Conditionally renders the correct screen, wraps authenticated screens in the shared `TopBar` + `BottomNav`, and passes callbacks for navigation events down as props. |

---

### Styles

| File | Purpose |
|------|---------|
| `src/styles/index.css` | Style entry point imported by `main.tsx`. Chains `@import` for fonts → Tailwind → theme. |
| `src/styles/tailwind.css` | Loads Tailwind v4 (`@import 'tailwindcss'`) with a custom `@source` glob so Tailwind scans all TSX/TS files. |
| `src/styles/theme.css` | Defines all design tokens as CSS custom properties (`:root`), maps them to Tailwind colour tokens via `@theme inline`, and sets base layer styles (`@apply border-border`, `bg-background`, etc.). |
| `src/styles/fonts.css` | Declares the Inter font family used throughout the app. |

---

## Navigation Flow

```
login ──────────────────────────────┐
  └── register ──────────────────── │
                                     ▼
                               chats (+ TopBar + BottomNav)
                                 └── chat-detail (full-screen, no TopBar/BottomNav)
                               profile (+ TopBar + BottomNav)
                               menu ──► logout ──► login
```

---

## Scripts

```powershell
npm run dev      # Start Vite dev server with HMR
npm run build    # Type-check and bundle for production → dist/
npm run preview  # Serve the production build locally
```
