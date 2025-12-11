# MSLF 2026 Website - Visual Design Guide

## 🎨 Visual Overview

This document describes the visual design and aesthetic choices for the MSLF 2026 website.

---

## 📐 Layout Structure

### Homepage Flow
```
┌─────────────────────────────────────┐
│         NAVIGATION BAR              │ ← Sticky, changes on scroll
├─────────────────────────────────────┤
│                                     │
│         HERO SECTION                │ ← Full viewport, parallax
│      (Ornate Mughal Frame)          │   Festival title & CTA
│                                     │
├─────────────────────────────────────┤
│         ABOUT MSLF                  │ ← Split layout
│   [Image] | [Text Content]          │   Decorative frame
│                                     │
├─────────────────────────────────────┤
│      HERITAGE SECTION               │ ← 2x2 Grid
│   [Music]    [Dance]                │   Parallax cards
│   [Food]     [Crafts]               │   Bilingual content
│                                     │
├─────────────────────────────────────┤
│      FESTIVAL ARCHIVE               │ ← 4-column grid
│  [2025][2024][2023][2022]           │   16 years
│  [2021][2020][2019][2018]           │   Hover effects
│  [2017][2016][2015][2014]           │   Vintage frames
│  [2013][2012][2011][2010]           │
│                                     │
├─────────────────────────────────────┤
│       CTA BANNER                    │ ← 3 CTAs
│  [Passes] [Schedule] [Entries]      │   Royal styling
│                                     │
├─────────────────────────────────────┤
│         FOOTER                      │ ← 3-column layout
│  [About] [Links] [Connect]          │   Social media
│  ─────────────────────────          │   Newsletter
│        Copyright                     │
└─────────────────────────────────────┘
```

---

## 🎨 Color System

### Primary Colors
```
┌─────────────┬──────────┬─────────────────┐
│ Color Name  │ Hex      │ Usage           │
├─────────────┼──────────┼─────────────────┤
│ Burgundy    │ #800020  │ Primary brand   │
│ Gold        │ #D4AF37  │ Accents/CTAs    │
│ Ivory       │ #FFFFF0  │ Backgrounds     │
│ Deep Maroon │ #5C0A2C  │ Dark text       │
└─────────────┴──────────┴─────────────────┘
```

### Secondary Colors
```
┌──────────────┬──────────┬─────────────────┐
│ Color Name   │ Hex      │ Usage           │
├──────────────┼──────────┼─────────────────┤
│ Sage Green   │ #9CAF88  │ Complementary   │
│ Warm Beige   │ #F5F5DC  │ Alt backgrounds │
│ Antique Gold │ #C9A961  │ Secondary gold  │
│ Cream        │ #FFF8E7  │ Soft backgrounds│
│ Terracotta   │ #E07A5F  │ Warm accents    │
└──────────────┴──────────┴─────────────────┘
```

### Color Palette Visualization
```
████ Burgundy    Primary brand color, headings
████ Gold        Borders, accents, highlights
████ Ivory       Main background, light areas
████ Deep Maroon Dark text, footer background
████ Sage Green  Subtle complementary touches
████ Warm Beige  Secondary backgrounds
```

---

## 🔤 Typography System

### Font Families
```
Headings:   Noto Serif Devanagari
            Weights: 400, 600, 700, 900
            Usage: All headings (h1-h6), Urdu text

Body:       EB Garamond
            Weights: 400, 500, 600, 700
            Usage: Body text, paragraphs, navigation
```

### Type Scale
```
┌──────────────┬─────────┬──────────┬─────────────┐
│ Element      │ Mobile  │ Desktop  │ Weight      │
├──────────────┼─────────┼──────────┼─────────────┤
│ Hero Title   │ 3rem    │ 5rem     │ 900         │
│ H1           │ 2.5rem  │ 4rem     │ 700         │
│ H2           │ 2rem    │ 3rem     │ 700         │
│ H3           │ 1.5rem  │ 2rem     │ 600         │
│ Body Large   │ 1.125rem│ 1.25rem  │ 400         │
│ Body         │ 1rem    │ 1.125rem │ 400         │
│ Small        │ 0.875rem│ 1rem     │ 400         │
└──────────────┴─────────┴──────────┴─────────────┘
```

### Bilingual Text Display
```
English:  EB Garamond (serif, elegant)
Urdu:     Noto Serif Devanagari (proper script support)

Example:
╔════════════════════════════════╗
║  MSLF 2026                     ║  ← English (EB Garamond)
║  لکھنؤ کی گلی کوچے            ║  ← Urdu (Noto Serif Devanagari)
║  Lucknow ki Gali kooche        ║  ← English transliteration
╚════════════════════════════════╝
```

---

## 🖼️ Visual Elements

### Mughal Border Component
```
┌─╮                                  ╭─┐
│ ╰──────────────────────────────╯ │  ← Ornate corners
│                                    │
│         CONTENT AREA               │  ← Framed content
│                                    │
│ ╭──────────────────────────────╮ │
└─╯                                  ╰─┘

Features:
• SVG-based decorative corners
• Gold color (#D4AF37)
• Can be applied to all 4 corners or individually
• Scales responsively
```

### Pattern Overlay Options
```
Paisley Pattern:     Geometric Pattern:    Floral Pattern:
  ╭─╮                  ╱╲                    ✿
 ╱   ╲               ╱  ╲                 ✿ ❀ ✿
│  ●  │             ╱────╲                  ❀ ✿
 ╲   ╱             ╲    ╱                 ✿ ❀ ✿
  ╰─╯               ╲╱                      ✿

Usage: Subtle background texture (3-5% opacity)
Colors: Burgundy or Gold
Applied to: Hero, Heritage, Archive sections
```

### Decorative Elements
```
Section Dividers:
─────────────────────  ← Simple line
═════════════════════  ← Double line
━━━━━━━━━━━━━━━━━━━  ← Bold line
▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬▬  ← Decorative

Gold Accent Line:
▬▬▬▬▬▬▬▬▬▬▬▬▬▬  (24px wide, 4px height)

Dot Decorations:
● ─── ● ─── ●  (Navigation dots)
◆ ◇ ◆  (Feature bullets)
```

---

## 🎭 Component Styles

### Button Styles

**Primary Button:**
```
┌─────────────────────────┐
│  GET PASSES FOR 2026    │ ← White text
│  ▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓  │ ← Burgundy bg, gold border
└─────────────────────────┘
   
Hover: Gold background, burgundy text
Effects: Scale 1.05, shimmer animation
```

**Secondary Button:**
```
┌─────────────────────────┐
│    LEARN MORE           │ ← Burgundy text
│    ░░░░░░░░░░░░░░░░░░  │ ← Transparent bg, burgundy border
└─────────────────────────┘

Hover: Burgundy background, white text
Effects: Scale 1.05, border glow
```

### Card Styles

**Archive Card:**
```
╔═══════════════════════╗
║ ┌───┐                 ║ ← Gold border frame
║ │2025│                ║ ← Year badge (gold bg)
║ └───┘                 ║
║                       ║
║    [Image]            ║ ← Festival poster
║                       ║
║  Theme: Gali kooche   ║ ← Reveals on hover
╚═══════════════════════╝

Hover: Lifts up (-10px), shows theme, glows
```

**Heritage Card:**
```
╔══════════════════════════╗
║                          ║
║      [Image]             ║ ← Cultural image
║      Gradient overlay    ║
║                          ║
║  Urdu Title (Top Right)  ║
╠══════════════════════════╣
║  Title (English)         ║
║  ─────                   ║
║  Subtitle                ║
║  Description text...     ║
║  ● ● ●                   ║ ← Decorative dots
╚══════════════════════════╝

Background: Ivory to warm beige gradient
Border: Gold (4px), thicker on hover
```

### Navigation States

**Transparent (Top of Page):**
```
╔════════════════════════════════════╗
║ MSLF 2026  [Home][About][Heritage] ║ ← Burgundy text
╚════════════════════════════════════╝
Background: Transparent/white fade
```

**Scrolled (After 100px):**
```
╔════════════════════════════════════╗
║ MSLF 2026  [Home][About][Heritage] ║ ← Ivory text
╠════════════════════════════════════╣ ← Gold border
Background: Burgundy (98% opacity)
```

---

## 📱 Responsive Behavior

### Breakpoint Changes

**Mobile (< 768px):**
```
┌─────────────┐
│   Hero      │ ← Single column
│   (Full)    │   Reduced padding
├─────────────┤   Smaller fonts
│   About     │   Stacked layout
│   [Image]   │
│   [Text]    │
├─────────────┤
│  Heritage   │
│   [Card 1]  │ ← Single column
│   [Card 2]  │   Cards stack
│   [Card 3]  │
│   [Card 4]  │
└─────────────┘
```

**Tablet (768px - 1024px):**
```
┌───────────────────────┐
│      Hero             │
├───────────────────────┤
│  About                │
│  [Image] | [Text]     │ ← 2 columns
├───────────────────────┤
│  Heritage             │
│  [Card 1] [Card 2]    │ ← 2 columns
│  [Card 3] [Card 4]    │
├───────────────────────┤
│  Archive              │
│  [C1][C2][C3]         │ ← 3 columns
│  [C4][C5][C6]         │
└───────────────────────┘
```

**Desktop (> 1024px):**
```
┌─────────────────────────────────┐
│          Hero (Full)            │
├─────────────────────────────────┤
│    About                        │
│    [Image]  |  [Text Content]   │ ← 50/50 split
├─────────────────────────────────┤
│    Heritage                     │
│    [Card 1]  [Card 2]           │ ← 2x2 grid
│    [Card 3]  [Card 4]           │
├─────────────────────────────────┤
│    Archive                      │
│  [C1][C2][C3][C4]               │ ← 4 columns
│  [C5][C6][C7][C8]               │
├─────────────────────────────────┤
│    CTAs                         │
│  [Pass][Schedule][Bawarchi]     │ ← 3 columns
└─────────────────────────────────┘
```

---

## ✨ Animation Specifications

### Parallax Effects
```
Hero Background:
  Scroll: 0px → 1000px
  Movement: 0% → 50% (slower than scroll)
  Opacity: 100% → 30%

Heritage Cards:
  Even cards: 0% → 20% down
  Odd cards: 0% → 20% up
  Creates alternating wave effect
```

### Scroll-Triggered Animations
```
Entry Animation:
  Initial: opacity: 0, y: 40px
  Final: opacity: 1, y: 0
  Duration: 0.8s
  Easing: cubic-bezier(0.21, 0.47, 0.32, 0.98)
  
Staggered Delays:
  First item: 0s
  Second item: 0.1s
  Third item: 0.2s
  (0.1s increment per item)
```

### Hover Animations
```
Button Hover:
  - Scale: 1.0 → 1.05
  - Shimmer effect sweeps across
  - Duration: 0.3s

Card Hover:
  - Transform: translateY(0) → translateY(-10px)
  - Border: Gold opacity 50% → 100%
  - Shadow: Increases
  - Duration: 0.3s
  
Archive Card Hover:
  - Scale: 1.0 → 1.05
  - Theme text reveals (fade in)
  - Border glow effect
```

### Continuous Animations
```
Scroll Indicator:
  - Bounce up/down
  - Repeat: infinite
  - Duration: 2s (1s up, 1s down)

Navigation Transition:
  - Background: transparent → burgundy
  - Text color: burgundy → ivory
  - Duration: 0.3s
  - Trigger: scroll > 100px
```

---

## 🎪 Special Design Features

### Urdu Typography Display
```
┌─────────────────────────────────┐
│                                 │
│   تہذیبِ لکھنؤ                   │ ← Right-aligned Urdu
│   Tehzeeb-e-Lucknow             │ ← Left-aligned English
│                                 │
│   موسیقی • رقص • ذائقہ • ہنر    │ ← Urdu with separators
│   Music • Dance • Food • Craft  │ ← English translation
│                                 │
└─────────────────────────────────┘

Font: Noto Serif Devanagari
Size: 1.5x larger than English equivalent
Color: Deep Maroon or Burgundy
```

### Gold Accent Elements
```
Section Separator:
▬▬▬▬▬▬▬▬▬▬▬▬▬▬  (32px wide)

Feature Bullets:
● ▬▬▬  Text item
● ▬▬▬  Text item
● ▬▬▬  Text item

Quote Marks:
" Elegant quote in EB Garamond "

Decorative Border:
╔══════════════════════╗
║   Content Here       ║
╚══════════════════════╝
```

### Image Treatment
```
Standard Frame:
┌─────────────────┐
│ ╔═════════════╗ │ ← 4px gold border
│ ║   [Image]   ║ │ ← 8px white padding
│ ╚═════════════╝ │ ← 4px shadow
└─────────────────┘

With Mughal Corners:
╔─╗             ╔─╗
╚═╩═════════════╩═╝
│                 │
│    [Image]      │
│                 │
╔═╦═════════════╦═╗
╚─╝             ╚─╝
```

---

## 🎯 Visual Hierarchy

### Importance Levels
```
Level 1 (Most Important):
  • Hero title (MSLF 2026)
  • Primary CTA buttons
  Size: 5-8rem, Weight: 900, Color: Burgundy

Level 2:
  • Section headings
  • Urdu translations
  Size: 3-4rem, Weight: 700, Color: Burgundy/Deep Maroon

Level 3:
  • Subheadings
  • Card titles
  Size: 2-3rem, Weight: 600-700, Color: Burgundy

Level 4:
  • Body text
  • Descriptions
  Size: 1-1.25rem, Weight: 400, Color: Foreground/80%

Level 5:
  • Captions
  • Small text
  Size: 0.875-1rem, Weight: 400, Color: Foreground/70%
```

---

## 📐 Spacing System

### Consistent Spacing Scale
```
┌──────────┬────────┬────────────────┐
│ Name     │ Value  │ Usage          │
├──────────┼────────┼────────────────┤
│ xs       │ 0.5rem │ Tight spacing  │
│ sm       │ 1rem   │ Small gaps     │
│ md       │ 1.5rem │ Default        │
│ lg       │ 2rem   │ Comfortable    │
│ xl       │ 3rem   │ Section gaps   │
│ 2xl      │ 4rem   │ Major sections │
│ 3xl      │ 6rem   │ Hero padding   │
└──────────┴────────┴────────────────┘
```

### Section Padding
```
Mobile:  py-16 (4rem top/bottom)
Tablet:  py-20 (5rem top/bottom)
Desktop: py-24 (6rem top/bottom)

Container: max-width: 1280px, mx-auto
Horizontal: px-6 (1.5rem left/right)
```

---

## 🎨 Design Principles

### 1. Cultural Authenticity
- Mughal-inspired patterns and motifs
- Traditional color combinations
- Proper Urdu typography
- Heritage imagery

### 2. Visual Balance
- Symmetrical layouts
- Centered content
- Equal spacing
- Harmonious colors

### 3. Rich Detail
- Ornate decorations
- Multiple pattern layers
- Textured backgrounds
- Decorative elements

### 4. Modern Usability
- Clear hierarchy
- Readable fonts
- Sufficient contrast
- Intuitive navigation

### 5. Cultural Storytelling
- Bilingual content
- Historical context
- Visual narratives
- Immersive experience

---

## 🌟 Key Visual Moments

### 1. Hero Reveal
```
[ Fade in from bottom ]
    MSLF 2026
  (Ornate frame)
[ Gold lines extend ]
  Urdu title appears
[ Theme name glows ]
  CTA button pulses
```

### 2. Heritage Cards Entry
```
[ Scroll into view ]
  Card 1 slides in (left)
  Card 2 slides in (right)
  [ Staggered timing ]
  Card 3 slides in (left)
  Card 4 slides in (right)
```

### 3. Archive Grid Build
```
[ Rapid stagger ]
  2025, 2024, 2023, 2024...
  [ All cards appear ]
  Hover reveals themes
  Frames glow on hover
```

### 4. Footer Reveal
```
[ Final scroll ]
  Social icons pop in
  Links fade in
  [ Bottom reached ]
  Decorative elements shimmer
```

---

## 📸 Asset Guidelines

### Image Requirements
```
┌──────────────┬──────────────┬─────────────┐
│ Location     │ Dimensions   │ Format      │
├──────────────┼──────────────┼─────────────┤
│ Hero BG      │ 1920x1080    │ JPG/WebP    │
│ About Image  │ 800x1000     │ JPG/WebP    │
│ Heritage     │ 800x600      │ JPG/WebP    │
│ Archive      │ 600x800      │ JPG/WebP    │
│ Decorations  │ Vector       │ SVG         │
└──────────────┴──────────────┴─────────────┘
```

### Image Treatment
- Sepia filter: 0.3 (30%)
- Brightness: 0.8 (80%)
- Gradient overlays for text contrast
- Blur backgrounds behind text

---

**Visual Guide Version**: 1.0.0
**Last Updated**: December 10, 2025

*This guide ensures consistent visual implementation across the MSLF website.*

