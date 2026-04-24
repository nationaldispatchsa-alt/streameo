# Design Brief — Streameo

## Overview
Premium social platform integrating TikTok vertical feed + WhatsApp chat + Facebook pages/groups. Dark mode exclusive (charcoal `L: 0.12`). Content-first UI. **Violet accent** (`L: 0.68, C: 0.22, H: 280°`) — distinctive Streameo signature. Video streaming, voice comments, Spotify links, direct messaging, live presence.

## Tone & Differentiation
Refined brutalism: sharp edges, zero decoration, highest-contrast hierarchy. **General Sans** (display) + **Inter** (body) — premium tech typeface pairing. Violet accent sparsely used for maximum impact (likes, active chats, Spotify links, unread badges). Loading screen with Streameo logo. Bottom navigation (5 tabs: Home, Explore, Create, Chats, Profile). Footer: "From Lee Technologies" in micro-text. Chat uses card-based threads with violet unread pulse.

## Palette

| Token | Light | Dark | Usage |
|-------|-------|------|-------|
| Background | `0.99 0 0` | `0.12 0 0` | Full viewport, near-black |
| Foreground | `0.15 0 0` | `0.92 0 0` | Primary text, 7:1+ contrast |
| Card | `0.96 0 0` | `0.16 0 0` | Video overlay, chat cards, input areas |
| Primary | `0.55 0.12 230` | `0.72 0.15 235` | Secondary UI, indigo CTAs |
| **Accent** | `0.68 0.22 280` | `0.68 0.22 280` | **Violet: likes, Spotify, active chat, unread badges — signature Streameo color** |
| Destructive | `0.55 0.24 22` | `0.65 0.22 22` | Delete, report, block |
| Muted | `0.92 0 0` | `0.20 0 0` | Disabled, secondary |
| Border | `0.88 0 0` | `0.22 0 0` | Dividers, focus rings |

## Typography
**Display**: General Sans (distinctive, geometric, premium weight)
**Body**: DM Sans (refined, universal legibility, warm humanist sans)
**Mono**: Geist Mono (timestamps, debug)
**Scale**: Strict hierarchy via size + weight, no opacity shifts.

## Elevation & Depth
Flat structure with L-contrast hierarchy. Background (`0.12`), card (`0.16`), popover (`0.20`). Subtle gradient overlay on video metadata. No floating shadows; depth via lightness separation only.

## Structural Zones

| Zone | Treatment | Details |
|------|-----------|---------|
| Header | `bg-card border-b border-border h-16` | Logo center, user avatar right, minimal |
| Bottom Nav | `fixed bottom-0 w-full bg-card border-t border-border h-16 flex-5 tabs` | Home, Explore, Create, Chats, Profile (violet active) |
| Video Feed | `bg-background snap-y-mandatory` | Scroll-snap viewport, `object-cover` video |
| Video Overlay | `absolute bottom-0 left-0 right-0 bg-card/80 stream-gradient` | Creator, caption, sound badge, Spotify link (violet) |
| Action Buttons | `fixed right-4 bottom-24 flex-col gap-3` | Like (violet on active), comment, share, `accent-pulse` animation |
| Chat List | `bg-background overflow-y-auto` | Card-based threads, unread via `border-accent/60 accent-pulse` |
| Chat Bubble | Sent right, received left | Message + avatar + time, violet accents on sender highlight |
| Pages/Groups | `bg-card rounded-lg p-4 border border-border` | Cover image, title, member count, violet CTA button |
| Footer | `text-xs text-foreground-subtle font-mono` | "From Lee Technologies" micro-text, appear on profile/settings |

## New Components
**Streameo Signature:**
- **Violet Accent** (`H: 280°`) replaces teal — unmistakable brand color on all active states
- **Loading Screen** — Streameo logo (General Sans, violet), fade-in animation, "From Lee Technologies" micro-text at bottom
- **Bottom Nav Bar** — 5 tabs, violet indicator on active, `h-16` with safe-area inset
- **Spotify Link** — violet button in video overlay, no branding overload
- **Sound Badge** — violet bg, appears in overlay for voice comment/audio availability
- **Chat Unread** — violet border + `accent-pulse` 2s animation for new messages

## Motion & Animation
- **Scroll**: Snap-to-viewport on mobile, smooth scroll on desktop. Scroll event lazy-loads chat messages.
- **Buttons**: `transition-smooth` (0.3s ease-out) on all states. Violet fill on hover, scale 1.05 on press.
- **Loading**: Fade-in sequence: logo → subtext (delay 0.3s) → app ready.
- **Chat**: Unread badge pulses `accent-pulse` (2s infinite, violet). Message bubbles fade-in on arrival.
- **Like/Comment**: Violet pulse on tap (0.35s pop). Spotify link subtle hover (background shift).

## Spacing & Rhythm
- Padding: 16px (standard), 12px (compact), 0 (full-bleed video)
- Gap: 12px (buttons), 8px (metadata), 12px (chat cards)
- Density: Tight action stack, generous video breathing room, medium chat list

## Constraints
- **No**: Gradients (except overlay), neon glows, multi-color shadows, blur effects, bouncy animations, drop shadows
- **Yes**: Flat colors, sharp edges, 7:1+ contrast, geometric precision, deliberate spacing, violet sparsely

## Signature Detail
**Violet accent hierarchy**: Likes pulse with violet glow. Chat unread badges violet + pulsing. Spotify link (no logo) violet text. Sound badge (violet border) minimal. Loading screen centered Streameo logo (General Sans, violet). These sparse, intentional violet uses define the Streameo brand while maintaining brutalist clarity.

## Accessibility
- WCAG AA+: foreground on bg ≥ 7:1, foreground on card ≥ 5:1
- Action buttons: `aria-label` + `aria-pressed` for toggle states
- Chat: `<time>` tags on timestamps, `role="region" aria-live="polite"` on new messages
- Video: `<figure>` + `<figcaption>`, `preload="metadata"`
- Focus ring: `outline-2 outline-offset-2 outline-accent` (violet)
- Loading screen: no interactive elements before app ready
- Bottom nav: semantic `<nav>` + `aria-current="page"` on active tab
