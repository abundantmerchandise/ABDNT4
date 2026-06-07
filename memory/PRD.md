# Abundant Merchandise — PRD

## Original problem statement
Continuation build on an existing FastAPI + React MongoDB e-commerce app (GitHub: abundantmerchandise/AB-PROJ). Twelve scoped tasks were added without rewriting any existing functionality.

## Architecture
- Backend: FastAPI + Motor (MongoDB Atlas), Stripe Checkout, JWT auth, supervisor on :8001
- Frontend: React 19 + Tailwind + shadcn/ui + sonner toasts, supervisor on :3000
- Public API base: REACT_APP_BACKEND_URL → /api routes

## User personas
- Shopper (guest/authenticated): browses, adds to cart, checks out, tracks orders, manages wishlist
- Admin: manages products, views/updates orders, replies to contact messages, sees catalog stats

## Implemented in this iteration (2026-06-07)
1. **Admin stats** — `/api/admin/stats` now returns `total_orders`, `total_revenue` (paid only), `total_subscribers`. AdminDashboard renders 7 StatCards.
2. **Footer newsletter** — wired to `POST /api/newsletter/subscribe` with loading state; 409/“already” treated as success.
3. **New pages** — `/blog`, `/careers`, `/privacy` registered in App.js with polished content.
4. **SEO** — `public/index.html` updated (title, description, OG, twitter, theme-color #E8621A). `document.title` set on every page via `useEffect`.
5. **Homepage** — New Arrivals section (sort=newest, 8 products) + Blog Preview section inserted between promo banners and TopBrands.
6. **Admin messages Sheet** — clicking a row opens a right-side Sheet with full message body + "Reply via email" mailto link.
7. **Admin orders pagination** — backend returns `{items,total,page,pages}`; UI shows page controls + total label.
8. **Promo codes** — new `POST /api/promo/validate` with WELCOME10 (10%), FREESHIP (free shipping), SAVE20 ($20 off, min $100). Cart shows green chip + discount line + recomputed total.
9. **BackToTop** — fixed button appears after 400px scroll.
10. **CookieBanner** — first-visit banner persisting `am_cookie_consent` in localStorage; positioned above MobileBottomNav on mobile.
11. **Breadcrumbs** — Shop page (and Category pages via Shop component) renders Home › Shop › <Category>.
12. **Seed expansion** — idempotent `extra_seed_2.py` added 10 products including 5 in new `automotive` category. `automotive` added to CATEGORIES list. Total = **101 products**.

## Pre-existing (untouched) working systems
JWT auth, product catalog + filters + facets + trending search, Cart/Wishlist contexts, Stripe hosted checkout, ReviewSection, QuickView, RecentlyViewedRail, SearchAutocomplete, Profile page, Track page, MyOrders, Admin order status modal, ScrollToTop, MobileBottomNav, MegaMenuBar.

## Testing
Backend: 15/15 pytest cases in `/app/backend/tests/test_iteration3_features.py` pass on localhost:8001.
Frontend: all required `data-testid` attributes present, routes registered, document titles set on every route.

## Backlog / next priorities
- P1: Build dedicated /blog/[slug] detail pages (currently static cards link to /blog)
- P1: Promo codes — persist usage tracking + admin-managed codes via DB (currently a static dict in commerce_routes.py)
- P2: Order list "filter by status" in admin
- P2: Saved-search alerts + email digest for subscribers
- P2: Server-side prerender / sitemap.xml for SEO crawlability
- P3: Replace newsletter `{**existing, '_id': None}` splat with strip_mongo helper (cosmetic)
