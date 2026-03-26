# Frontend Architecture - Birth Certificate Management System

## Folder Structure

```
src/
├── components/          # Reusable UI components
│   ├── Button.jsx      # Button component (primary, secondary, outline, ghost variants)
│   ├── Card.jsx        # Card component for content containers
│   ├── Container.jsx   # Responsive container wrapper
│   └── Section.jsx     # Section wrapper with consistent spacing
│
├── layout/             # Layout components
│   ├── Header.jsx      # Navigation header with logo and menu
│   └── Footer.jsx      # Site footer with links and information
│
├── pages/              # Page components
│   └── Home.jsx        # Landing page (public, no login required)
│
├── constants/          # Constants and configuration
│   ├── design.js       # Design system (colors, typography, spacing, shadows)
│   └── routes.js       # API endpoints and route definitions
│
├── lib/                # Utility functions and helpers
│   ├── cn.js           # Class name utility for conditional styling
│   └── constant.js     # App constants (menu, features, testimonials)
│
├── global/             # Global styles
│   └── globals.css     # Tailwind imports and base styles
│
├── App.jsx             # Main app component with routing
├── main.jsx            # Entry point
└── index.html          # HTML template
```

## Design System

### Colors
- **Primary**: Sky Blue (Trust, Professional) - `#0ea5e9`
- **Secondary**: Emerald Green (Growth, Verification) - `#22c55e`
- **Accent**: Amber (Important, Warnings) - `#f59e0b`
- **Neutral**: Gray Scale for typography and backgrounds

### Typography
- **Font**: Inter (System UI fallback)
- **Sizes**: xs → 5xl for different heading and text levels
- **Weights**: Light (300) → ExtraBold (800)

### Spacing
- Consistent 4px base unit
- Responsive padding and margins
- 16px (lg) is the standard spacing unit

### Components

#### Button
```jsx
<Button variant="primary|secondary|outline|ghost" size="sm|md|lg" fullWidth disabled={false}>
  Label
</Button>
```

#### Container
```jsx
<Container size="sm|default|lg">
  {children}
</Container>
```

#### Section
```jsx
<Section id="features" className="bg-gray-50">
  {children}
</Section>
```

#### Card
```jsx
<Card clickable={false}>
  {children}
</Card>
```

## Landing Page Sections

1. **Header** - Fixed navigation with logo, menu, and CTA buttons
2. **Hero** - Main value proposition with gradient text and trust badges
3. **Features** - 6 feature cards showcasing platform benefits
4. **How It Works** - 4-step process visualization
5. **Testimonials** - User reviews in card format
6. **CTA Section** - Final call-to-action with gradient background
7. **Footer** - Links, social media, and copyright

## Code Quality Standards

- Clean, readable code matching server-side quality
- Proper component separation and reusability
- Consistent naming conventions
- JSDoc comments for complex functions
- No code duplication or redundancy
- Professional SaaS aesthetic with ample whitespace
- Mobile-first responsive design

## Responsive Breakpoints

- Mobile: default (< 640px)
- Tablet: `sm:` (≥ 640px)
- Desktop: `lg:` (≥ 1024px)

## Getting Started

```bash
npm run dev
```

Visit `http://localhost:5173` to see the landing page.

The application is fully responsive and works seamlessly across all devices.
