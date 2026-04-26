# Vertex — Crypto Scroll-telling Landing Page

## Original problem statement
User wants a crypto landing page that looks alive — scroll-telling story, 3D isometric playful (Coinbase/Phantom inspired), objects move on scroll, mouse-interactive. Tech: Framer Motion + GSAP ScrollTrigger + Lottie. Build home page first. Brand placeholder: Vertex (with multi-color rainbow sphere logo). User chose: tone matching logo, standard crypto landing sections, real-time CoinGecko prices, frontend only (no backend yet).

## Architecture
- Frontend only: React 19 + Tailwind + Framer Motion 12 + GSAP 3 + react-fast-marquee + lottie-react + sonner toasts
- No backend integration this iteration (user said "chưa gắn backend")
- Live prices via CoinGecko public API (no key, with static fallback if rate-limited/blocked)
- Fonts: Unbounded (display), Outfit (body), JetBrains Mono (accent)
- Theme: Dark (#0B0A0F) with accent gradient magenta→orange→cyan to match Vertex sphere logo

## User personas
- Crypto-curious newcomer (smooth scroll-telling teaches the product)
- Pro trader / DeFi power user (live prices, "Pro Trading" surface)
- Builder/investor scanning landing page for trust signals (stats, testimonials)

## What's been implemented (2025-12)
- Hero with mouse-parallax 3D scene (logo sphere, floating coin/card/ticker/abstract shape) + scroll fade-out
- Sticky floating glass navbar with logo, links, mobile menu, gradient Connect Wallet CTA
- Scroll progress indicator (top-of-page gradient bar)
- Live Prices marquee (CoinGecko, 30s refresh, fallback static, pause-on-hover)
- Features (scroll-telling): pinned text + 3 image stage swapped via GSAP ScrollTrigger as scroll progresses
- How It Works: GSAP horizontal-scroll pinned section, 3 cards
- Stats: animated counters in glass cards
- Testimonials: 3-col grid with quote glass cards
- CTA: gradient panel with email-waitlist input + sonner toast confirmation
- Footer: brand, link columns, socials, legal

## Backlog / Next
- P0: Real backend for waitlist email capture (FastAPI POST /api/waitlist + MongoDB)
- P0: Lottie animation file integration in CTA / hero (currently lottie-react installed but not used)
- P1: Cursor-follow custom cursor across whole page
- P1: Add small Lottie loader on Live Prices while fetching
- P1: SEO meta + OG image
- P2: i18n VN/EN toggle
- P2: Analytics events on CTA click / waitlist submit

## Test credentials
None — no auth in this build.
