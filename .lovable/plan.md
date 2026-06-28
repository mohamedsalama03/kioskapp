
# Self-Ordering Kiosk — Build Plan

A white-label, portrait-orientation kiosk UI built with React + Tailwind on the existing TanStack Start template. Fully functional prototype with mock menu data, working cart, customization, and screen-to-screen flow. English-first with a stubbed AR toggle (RTL plumbing in place, full translations later).

## Design direction (one committed look)

**"Bold Appetite — White-label"**

- **Palette (tokens, easily reskinned):** off-white base `#FAF7F2`, ink `#1A1A1A`, muted `#6B6B6B`, hairline `#ECE7DE`, single swappable accent (default vivid red-orange `#E8431F`) + accent-soft tint. All accents driven by ONE CSS variable (`--brand-accent`) so a restaurant can re-skin from an admin panel later.
- **Typography:** Display = "Outfit" (700/800) for headings & prices; Body = "Figtree" (400/500) for descriptions. Loaded via `@fontsource`.
- **Shape language:** `rounded-3xl` product cards, `rounded-full` primary CTAs, soft layered shadows, generous spacing, big food photos that bleed slightly off the card top.
- **Motion (subtle):** card press-scale, total-price count-up on add, category tab sliding indicator, cart badge pop, success check draw on confirmation.
- **Touch sizing:** all primary actions ≥ 72px tall; product Add buttons ≥ 64px; safe tap padding everywhere.
- **Viewport target:** designed for 1080×1920 portrait (24" kiosk). Preview defaults to a portrait frame.

## Screens & flow

```text
Welcome → Order Type → Menu (with cart drawer + product detail modal)
       → Cart Review → Checkout (payment method) → Confirmation → (loop)
```

1. **Welcome** — full-bleed hero food image, centered brand logo placeholder, "Start Order" pill CTA, EN/AR language pill toggle, today's-offer ribbon, ambient gradient.
2. **Order Type** — two giant illustrated cards: Dine In / Takeaway, each with icon + title + helper text. Back button top-left.
3. **Menu** — sticky top: logo + order-type chip + cart icon w/ badge + back. Horizontal scrollable category pill bar (Meals, Burgers, Chicken, Sandwiches, Drinks, Desserts, Offers) with sliding active indicator. 2-column product grid (portrait-friendly): image, name, short desc, price, round `+` Add. Best-seller / Offer badges.
4. **Product Detail** — full-screen modal/sheet: large image, name, desc, base price, quantity stepper, customization groups (Size radio cards, Extras checkboxes with +price, Sauce select, Remove ingredients chips). Sticky bottom bar: live total + "Add to Cart".
5. **Cart Review** — list of items with thumbnail, name, modifiers, qty stepper, line total, remove. Upsell strip ("Add a drink?" / "Make it a combo?"). Totals block (subtotal, tax, total). Two CTAs: "Continue Ordering" (ghost) + "Checkout" (primary).
6. **Checkout** — order summary collapsed at top, three big payment-method cards: Pay at Counter, Card, QR. Selecting one shows method-specific instruction panel. Loading state on confirm.
7. **Confirmation** — animated check, large order number (e.g. `#A104`), order type chip, "Please wait until your number appears on the screen", "Start New Order" button. Auto-reset countdown.
- **Inactivity overlay (bonus):** dim screen + "Still there? Tap to continue / Start Over" after N seconds of idle on any screen post-Welcome.

## Component system

Reusable, all tokenized to the accent variable:
- `KioskShell` (header + safe areas + RTL-aware), `BrandLogo`, `LangToggle`
- `PrimaryButton`, `GhostButton`, `IconButton`, `PillToggle`
- `CategoryTabs` (sliding indicator), `ProductCard`, `ProductBadge`
- `ProductDetailSheet`, `QuantityStepper`, `OptionCard` (radio), `OptionCheck` (extras), `IngredientChip`
- `StickyActionBar`, `CartIconBadge`, `CartLineItem`, `UpsellStrip`, `TotalsBlock`
- `PaymentMethodCard`, `LoadingDots`, `SuccessCheck` (SVG draw)
- `InactivityOverlay`, `BackButton`, `EmptyState`

## State & data

- **Cart state:** Zustand store (`useCartStore`) — items, addItem, updateQty, removeItem, clear, derived subtotal/tax/total. Persists in memory (no backend).
- **Order-type & language:** lightweight context.
- **Mock menu:** `src/data/menu.ts` — categories + ~20 products with name, desc, price, image, modifier groups, badges.
- **Food imagery:** generated via image-placeholder blocks (burger, chicken bucket, loaded fries, wrap, soda, sundae, etc.), saved under `src/assets/`.
- **Routing:** TanStack file routes — `/` (welcome), `/order-type`, `/menu`, `/cart`, `/checkout`, `/confirmation`. Product detail is an overlay on `/menu` (state-driven, not a route) so the cart context stays warm.

## i18n / RTL

- `dir` attribute toggled at `<html>` based on language.
- All layout uses logical Tailwind utilities (`ps-`, `pe-`, `ms-`, `me-`, `text-start`).
- Translation hook stub (`useT`) returns English now; Arabic dictionary scaffolded but empty — easy to fill in a follow-up.

## Technical notes

- Stack: existing TanStack Start + Tailwind v4 + shadcn primitives where useful (Dialog for product sheet, etc.).
- Tokens added to `src/styles.css` under `@theme` (brand accent, surfaces, radii, shadows).
- Fonts: `bun add @fontsource/outfit @fontsource/figtree`.
- State: `bun add zustand`.
- Animations: Tailwind keyframes already available + a couple of custom ones (count-up via small hook, check-draw via SVG `stroke-dashoffset`).
- Preview viewport set to mobile/portrait so the kiosk frame matches the target hardware ratio.

## Out of scope (call out)

- Real payment integration, real backend, admin panel for re-skinning, full Arabic translations, kiosk-printer/Electron packaging. All hooks/tokens are in place so these are straightforward follow-ups.

## Deliverable

A polished, clickable kiosk prototype you can demo end-to-end: tap Start → pick Dine In → browse menu → customize a burger → add to cart → review → pick Pay at Counter → see confirmation with order number → loop back. Every visual token swappable from one place for white-labeling.
