# MSLF 2026 - Mahindra Sanatkada Lucknow Festival

A modern, artsy website celebrating Lucknowi heritage and culture with traditional aesthetics and rich interactive animations.

## 🎨 Design Features

- **Traditional Lucknowi Aesthetic**: Mughal-inspired patterns, ornate borders, and classical motifs
- **Royal Color Palette**: Burgundy (#800020), Gold (#D4AF37), Ivory (#FFFFF0), and complementary royal colors
- **Indian Typography**: Noto Serif Devanagari and EB Garamond fonts for authentic cultural representation
- **Rich Animations**: Parallax scrolling, scroll-triggered animations, and smooth transitions using Framer Motion
- **Responsive Design**: Mobile-first approach ensuring beautiful experience on all devices

## 🏗️ Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Styling**: Tailwind CSS v4 with custom design tokens
- **Animations**: Framer Motion for rich interactions
- **Typography**: Google Fonts (Noto Serif Devanagari, EB Garamond)
- **Icons**: React Icons
- **Language**: TypeScript

## 📂 Project Structure

```
mslf_webtwo/
├── app/
│   ├── layout.tsx          # Root layout with custom fonts
│   ├── page.tsx            # Homepage composition
│   └── globals.css         # Global styles & custom theme
├── components/
│   ├── sections/           # Page sections
│   │   ├── Navigation.tsx  # Sticky navigation with scroll effects
│   │   ├── Hero.tsx        # Hero section with parallax
│   │   ├── About.tsx       # About MSLF section
│   │   ├── Heritage.tsx    # Cultural heritage showcase
│   │   ├── Archive.tsx     # Festival archive grid
│   │   ├── CTABanner.tsx   # Call-to-action section
│   │   └── Footer.tsx      # Footer with social links
│   └── ui/                 # Reusable UI components
│       ├── Button.tsx      # Royal-styled buttons
│       ├── MughalBorder.tsx # Decorative borders
│       ├── PatternOverlay.tsx # Background patterns
│       └── AnimatedSection.tsx # Scroll animations
├── lib/
│   └── data.ts             # Festival data and content
└── public/
    └── patterns/           # SVG patterns
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ or 20+
- npm, yarn, or pnpm

### Installation

1. Clone the repository:
```bash
cd mslf_webtwo
```

2. Install dependencies:
```bash
npm install
# or
pnpm install
# or
yarn install
```

3. Run the development server:
```bash
npm run dev
# or
pnpm dev
# or
yarn dev
```

4. Open [http://localhost:3000](http://localhost:3000) (or the port shown in terminal) in your browser.

### Build for Production

```bash
npm run build
npm start
```

## 🎯 Features Implemented

### Homepage Sections

1. **Hero Section**
   - Full-viewport hero with parallax background
   - Festival title in Urdu and English
   - Ornate Mughal frame with decorative elements
   - Primary CTA button
   - Scroll indicator

2. **About MSLF**
   - Split layout with text and decorative image
   - Organization and supporter information
   - Fade-in animations on scroll

3. **Heritage Story**
   - Immersive cultural showcase
   - Four main aspects: Music, Dance, Culinary Arts, Craftsmanship
   - Parallax effects on cards
   - Bilingual content (English & Urdu)

4. **Festival Archive**
   - Grid of 16 years of festivals (2010-2025)
   - Hover effects revealing themes
   - Statistics section
   - Vintage-style framing

5. **CTA Banner**
   - Three main CTAs: Get Passes, Schedule, Bawarchi Tola
   - Royal styling with gold accents
   - Interactive hover effects

6. **Footer**
   - Social media links (Facebook, Instagram, YouTube, WhatsApp)
   - Quick navigation links
   - Newsletter subscription
   - Credits and copyright

7. **Navigation**
   - Sticky navigation with scroll effects
   - Changes appearance on scroll
   - Mobile-responsive menu
   - Smooth anchor scrolling

## 🎨 Customization

### Colors

Edit the color palette in `app/globals.css`:

```css
:root {
  --burgundy: #800020;
  --gold: #D4AF37;
  --ivory: #FFFFF0;
  /* ... other colors */
}
```

### Content

Update festival data, themes, and content in `lib/data.ts`:

```typescript
export const festivalData = {
  current: { ... },
  heritage: [ ... ],
  archive: [ ... ],
  // ... more data
}
```

### Fonts

Change fonts in `app/layout.tsx`:

```typescript
import { Noto_Serif_Devanagari, EB_Garamond } from "next/font/google";
```

### Images

Replace placeholder images with actual images:
- Update URLs in `lib/data.ts`
- Add to `public/` folder for local images
- Configure `next.config.ts` for external image domains

## 🌐 Deployment

Deploy easily on Vercel:

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/yourusername/mslf_webtwo)

Or follow [Next.js deployment documentation](https://nextjs.org/docs/deployment).

## 📱 Responsive Design

The website is fully responsive with breakpoints for:
- Mobile: < 768px
- Tablet: 768px - 1024px
- Desktop: > 1024px

## ♿ Accessibility

- Semantic HTML structure
- ARIA labels for interactive elements
- Keyboard navigation support
- Alt text for all images
- High contrast color ratios

## 📄 License

© 2025 Sanatkada Trust, Lucknow. All rights reserved.

## 🤝 Contributing

This is a cultural heritage project. For contributions or updates, please contact the Sanatkada Trust team.

## 📞 Contact

- **Website**: [mslf.in](https://mslf.in)
- **Organizer**: Sanatkada Trust, Lucknow
- **Supporter**: Mahindra Group

---

**Built with heritage & culture** | Celebrating Tehzeeb-e-Lucknow Since 2010
