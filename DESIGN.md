# Design Brief

## Direction
Aetheria — the first app that understands life as a complete, interconnected system and acts like it. Premium calm intelligence, never busy.

## Tone
Refined minimalism with purposeful detail. Whispers rather than shouts. Luxury lifestyle brand built for humans first, optimization second.

## Differentiation
ARIA as a living, breathing animated luminous presence (CSS-only flowing light) + Life Wheel as the iconic circular centerpiece for holistic life tracking. Both imbue the interface with meaningful soul.

## Color Palette

### Midnight Theme (Default)
| Token      | OKLCH           | Role                           |
|-----------|-----------------|--------------------------------|
| background | 0.145 0 0       | Deep navy, premium dark canvas |
| foreground | 0.95 0 0        | Warm white for text clarity    |
| card       | 0.18 0 0        | Subtle lift above background   |
| primary    | 0.6 0.18 265    | Cool indigo, intellectual calm |
| accent     | 0.65 0.22 40    | Warm amber for highlights      |
| muted      | 0.22 0 0        | UI tertiary layer              |

### Additional Themes
**Dawn:** 0.96 0.02 72 bg, 0.6 0.16 30 primary (warm cream + rose gold) | **Forest:** 0.15 0.03 150 bg, 0.55 0.15 150 primary (deep green + emerald) | **Deep Water:** 0.14 0.05 260 bg, 0.58 0.18 255 primary (ocean blue + cyan) | **Sakura:** 0.94 0.04 10 bg, 0.6 0.15 350 primary (soft pink + cherry rose) | **Dusk:** 0.16 0.04 280 bg, 0.62 0.16 275 primary (purple-charcoal + lavender) | **Sand:** 0.92 0.04 60 bg, 0.62 0.14 45 primary (warm beige + gold terracotta) | **Slate:** 0.18 0.01 250 bg, 0.58 0.1 250 primary (cool grey + slate blue)

## Typography
- **Display:** Space Grotesk — headlines, hero text, bold statements; modern calm weight
- **Body:** DM Sans — paragraphs, UI labels, readable refinement with optimal line height (1.6)
- **Scale:** hero `text-5xl md:text-7xl font-bold tracking-tight` | h2 `text-3xl md:text-4xl font-bold tracking-tight` | label `text-xs font-semibold tracking-widest uppercase` | body `text-base leading-relaxed`

## Elevation & Depth
Glassmorphism with subtle depth: cards have `backdrop-filter: blur(20px)`, delicate `border-border/40`, and layered box-shadow (subtle + elevated tiers). Surfaces feel elevated without floating.

## Structural Zones

| Zone    | Treatment                              | Border              | Notes                                |
|---------|----------------------------------------|---------------------|--------------------------------------|
| Header  | bg-card with thin border-bottom        | border-border/30    | ARIA breathing orb positioned left   |
| Content | Alternating bg-background/bg-card/80  | —                   | Spacious 32px vertical rhythm        |
| Cards   | card-premium (24px padding, rounded-2xl) | border-border/50    | Shadow: 0 8px 24px rgba(0,0,0,0.24) |
| Footer  | bg-muted/20 with border-top            | border-border/20    | Text-muted-foreground, soft weight   |

## Spacing & Rhythm
Generous breathing: 32px section gaps, 24px card padding, 16px element nesting. Premium apps reward whitespace. Life Wheel centered with 48px margin on mobile, 64px desktop. Cards never cramped.

## Component Patterns
- **Buttons:** rounded-lg, primary bg, smooth hover (scale 1.02 + shadow lift), 12px padding
- **Cards:** rounded-2xl, border-border/40, backdrop blur, shadow-subtle default / shadow-elevated on hover
- **Life Area Chips:** inline-flex, px-3 py-1.5, rounded-full, bg-primary/10, border-primary/30, text-xs semibold
- **ARIA Insight Card:** card-premium with gradient background (primary @ 5% opacity), border-accent/20

## Motion
- **ARIA Animations:** Four mood states (Calm 4s pulse, Alert 2.5s rapid pulse, Heavy 3.5s slow pulse, Celebrate 3s with micro-rotate). Glow via stacked box-shadow, scale on breathing.
- **Entrance:** fade-in 0.5s ease-out for cards, 0.3s for interactive elements
- **Hover:** scale-102 + shadow-lift on interactive elements, transition-smooth 0.3s cubic-bezier
- **Decorative:** Life Wheel segments animate on fill (0.6s cubic-bezier for center-outward expansion)

## Constraints
- No engineering diagnostics visible (no badges, latency, connection indicators)
- Mobile-first responsive: sm (640px), md (1024px), lg (1280px) breakpoints
- Maximum 2 proactive notifications per day (design space reservation)
- ARIA always visible on dashboard, scales 80px mobile to 120px desktop

## Signature Detail
ARIA is an abstract luminous figure built entirely in CSS — flowing light, breathing animation, mood-based color states — not an image. She is the soul of the interface, embodying calm intelligence through animation alone. Every breath, every glow shift, every color change tells the user how Aetheria perceives their life right now.

