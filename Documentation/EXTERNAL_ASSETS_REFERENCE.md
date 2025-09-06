# FreeBee Application - External Assets Reference

## Table of Contents

- [1. Fonts](#1-fonts)
- [2. Colors & Design System](#2-colors--design-system)
- [3. Icons & UI Libraries](#3-icons--ui-libraries)
- [4. Images & Media](#4-images--media)
- [5. Development Libraries](#5-development-libraries)
- [6. Build Tools & Configuration](#6-build-tools--configuration)

---

## 1. Fonts

### Primary Fonts

#### Inter (Body Text)
- **Source**: Google Fonts
- **License**: Open Font License (OFL)
- **Weights Available**: 300, 400, 500, 600, 700
- **Usage**: Primary body text, UI elements, buttons, forms
- **Direct Link**: https://fonts.google.com/specimen/Inter
- **Download**: https://fonts.google.com/download?family=Inter
- **Implementation**: 
  ```html
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap" rel="stylesheet">
  ```
- **CSS Class**: `font-inter`
- **Fallback**: `sans-serif`

#### Poppins (Headings)
- **Source**: Google Fonts
- **License**: Open Font License (OFL)
- **Weights Available**: 400, 500, 600, 700, 800
- **Usage**: Headings, titles, brand elements, hero text
- **Direct Link**: https://fonts.google.com/specimen/Poppins
- **Download**: https://fonts.google.com/download?family=Poppins
- **Implementation**:
  ```html
  <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700;800&display=swap" rel="stylesheet">
  ```
- **CSS Class**: `font-poppins`
- **Fallback**: `sans-serif`

### Font Loading Strategy
- **Preload**: Critical fonts loaded with `rel="preload"`
- **Display**: `swap` for better performance
- **Subset**: Latin characters only for faster loading
- **Fallbacks**: System fonts as backup

### Font Usage Guidelines
- **Inter**: All body text, buttons, form inputs, navigation
- **Poppins**: All headings (h1-h6), brand elements, CTAs
- **Weights**: 400 (regular), 500 (medium), 600 (semibold), 700 (bold)
- **Responsive**: Font sizes scale with viewport

---

## 2. Colors & Design System

### FreeBee Brand Colors

#### Primary Green
- **Hex**: `#7BE495`
- **HSL**: `125 84% 67%`
- **RGB**: `123, 228, 149`
- **Usage**: Primary actions, brand elements, success states
- **Accessibility**: AA compliant on white backgrounds
- **Source**: Custom brand color
- **Reference**: FreeBee brand guidelines

#### Primary Glow
- **HSL**: `125 100% 80%`
- **Usage**: Hover states, highlights, accent elements
- **Effect**: Creates luminous, energetic feel
- **Source**: Custom brand color variation

### Semantic Color Palette

#### Success Colors
- **Primary Success**: Same as brand green (`#7BE495`)
- **Success Light**: `hsl(125 84% 85%)`
- **Success Dark**: `hsl(125 84% 45%)`
- **Usage**: Positive actions, confirmations, achievements
- **Icons**: Checkmark, thumbs up, success indicators

#### Warning Colors
- **Warning**: `hsl(45 93% 47%)` (Amber)
- **Warning Light**: `hsl(45 93% 65%)`
- **Warning Dark**: `hsl(45 93% 35%)`
- **Usage**: Caution states, pending actions, alerts
- **Icons**: Exclamation triangle, warning signs

#### Error/Destructive Colors
- **Error**: `hsl(0 84.2% 60.2%)` (Red)
- **Error Light**: `hsl(0 84.2% 75%)`
- **Error Dark**: `hsl(0 84.2% 45%)`
- **Usage**: Errors, destructive actions, critical alerts
- **Icons**: X mark, alert triangle, error indicators

#### Info Colors
- **Info**: `hsl(210 100% 50%)` (Blue)
- **Info Light**: `hsl(210 100% 65%)`
- **Info Dark**: `hsl(210 100% 35%)`
- **Usage**: Information, neutral states, help text
- **Icons**: Information circle, help icons

### Neutral Color Palette

#### Background Colors
```css
--background: 0 0% 100%        /* Pure white */
--card: 0 0% 100%             /* Card backgrounds */
--popover: 0 0% 100%          /* Popover backgrounds */
--muted: 240 4.8% 95.9%       /* Subtle backgrounds */
```

#### Text Colors
```css
--foreground: 240 10% 3.9%    /* Primary text */
--muted-foreground: 240 3.8% 46.1%  /* Secondary text */
--card-foreground: 240 10% 3.9%     /* Card text */
```

#### Border Colors
```css
--border: 240 5.9% 90%        /* Standard borders */
--input: 240 5.9% 90%         /* Input borders */
--ring: 125 84% 67%           /* Focus rings */
```

### Color Resources & Tools

#### Color Palette Tools
- **Adobe Color**: https://color.adobe.com/
- **Coolors**: https://coolors.co/
- **Color Hunt**: https://colorhunt.co/
- **Paletton**: https://paletton.com/

#### Accessibility Tools
- **WebAIM Contrast Checker**: https://webaim.org/resources/contrastchecker/
- **Stark Contrast Checker**: https://www.getstark.co/contrast-checker
- **Color Oracle**: https://colororacle.org/

#### Color Naming Conventions
- **Semantic naming**: `primary`, `success`, `error`
- **Functional naming**: `background`, `foreground`, `border`
- **State naming**: `hover`, `active`, `disabled`
- **Reference**: Tailwind CSS color system

---

## 3. Icons & UI Libraries

### Lucide React Icons
- **Source**: https://lucide.dev/
- **License**: MIT License
- **Version**: 0.462.0
- **Usage**: Navigation, actions, status indicators, UI elements
- **Installation**: `npm install lucide-react`
- **Documentation**: https://lucide.dev/guide/packages/lucide-react
- **Icon Gallery**: https://lucide.dev/icons
- **Implementation**:
  ```tsx
  import { Heart, ShoppingCart, User, Search } from 'lucide-react'
  ```

#### Commonly Used Icons
- **Navigation**: `Home`, `Shop`, `User`, `Settings`
- **Actions**: `Heart`, `ShoppingCart`, `Search`, `Filter`
- **Status**: `Check`, `X`, `AlertTriangle`, `Info`
- **Social**: `Share`, `MessageCircle`, `ThumbsUp`

### Radix UI Components
- **Source**: https://www.radix-ui.com/
- **License**: MIT License
- **Usage**: Accessible component primitives
- **Documentation**: https://www.radix-ui.com/docs/primitives
- **Installation**: Individual packages for each component

#### Components Used
- **Dialog**: `@radix-ui/react-dialog`
- **Popover**: `@radix-ui/react-popover`
- **Tooltip**: `@radix-ui/react-tooltip`
- **Accordion**: `@radix-ui/react-accordion`
- **Tabs**: `@radix-ui/react-tabs`
- **Select**: `@radix-ui/react-select`
- **Avatar**: `@radix-ui/react-avatar`
- **Checkbox**: `@radix-ui/react-checkbox`
- **Switch**: `@radix-ui/react-switch`
- **Navigation Menu**: `@radix-ui/react-navigation-menu`
- **Dropdown Menu**: `@radix-ui/react-dropdown-menu`

### shadcn/ui
- **Source**: https://ui.shadcn.com/
- **License**: MIT License
- **Usage**: Pre-built component library
- **Documentation**: https://ui.shadcn.com/docs
- **Installation**: CLI tool for component installation
- **Components**: Built on top of Radix UI primitives

#### Available Components
- **Layout**: Card, Container, Separator
- **Forms**: Input, Button, Checkbox, Switch, Select
- **Navigation**: Navigation Menu, Breadcrumb
- **Feedback**: Toast, Alert, Progress
- **Data Display**: Table, Badge, Avatar
- **Overlay**: Dialog, Popover, Tooltip, Sheet

### Icon Resources
- **Feather Icons**: https://feathericons.com/ (Lucide predecessor)
- **Heroicons**: https://heroicons.com/
- **Phosphor Icons**: https://phosphoricons.com/
- **Tabler Icons**: https://tabler-icons.io/

---

## 4. Images & Media

### Product Images
- **Source**: Local assets in `src/assets/`
- **Formats**: JPG, PNG, SVG
- **Optimization**: WebP conversion, responsive images
- **Storage**: Bundled with application

#### Image Categories
- **Electronics**: `smartphone.jpg`
- **Audio**: `headphones.jpg`
- **Beauty**: `skincare.jpg`
- **Fitness**: `fitness.jpg`

### Brand Assets
- **Location**: `/public/brands/`
- **Types**: Logos, banners, product images
- **Naming Convention**: `{brandId}-{type}.{extension}`
- **Formats**: SVG (logos), JPG/PNG (banners)

#### Brand Asset Structure
```
/public/brands/
├── technova/
│   ├── logo.svg
│   ├── banner.jpg
│   └── products/
├── aurabeauty/
│   ├── logo.svg
│   ├── banner.jpg
│   └── products/
└── ...
```

### Avatar System
- **Implementation**: Username-based avatar generation
- **Library**: Custom implementation using username as seed
- **Format**: Consistent avatars based on user identifiers
- **Usage**: User profiles, community posts, comments

### Image Optimization Tools
- **Sharp**: https://sharp.pixelplumbing.com/
- **ImageOptim**: https://imageoptim.com/
- **TinyPNG**: https://tinypng.com/
- **Squoosh**: https://squoosh.app/

### Stock Photo Resources
- **Unsplash**: https://unsplash.com/
- **Pexels**: https://www.pexels.com/
- **Pixabay**: https://pixabay.com/
- **Adobe Stock**: https://stock.adobe.com/

---

## 5. Development Libraries

### React Ecosystem
- **React**: https://react.dev/
- **React DOM**: https://react.dev/reference/react-dom
- **React Router**: https://reactrouter.com/
- **React Hook Form**: https://react-hook-form.com/

### State Management
- **TanStack Query**: https://tanstack.com/query
- **React Context**: Built-in React feature
- **Zustand**: https://github.com/pmndrs/zustand (alternative)

### Form Handling
- **React Hook Form**: https://react-hook-form.com/
- **Zod**: https://zod.dev/
- **@hookform/resolvers**: https://github.com/react-hook-form/resolvers

### Styling & UI
- **Tailwind CSS**: https://tailwindcss.com/
- **Class Variance Authority**: https://cva.style/docs
- **clsx**: https://github.com/lukeed/clsx
- **tailwind-merge**: https://github.com/dcastil/tailwind-merge

### Utilities
- **date-fns**: https://date-fns.org/
- **cmdk**: https://cmdk.paco.me/
- **vaul**: https://vaul.emilkowal.ski/
- **sonner**: https://sonner.emilkowal.ski/

### Data Visualization
- **Recharts**: https://recharts.org/
- **Chart.js**: https://www.chartjs.org/ (alternative)

### Carousel & Sliders
- **Embla Carousel**: https://www.embla-carousel.com/

### Date & Time
- **React Day Picker**: https://react-day-picker.js.org/
- **date-fns**: https://date-fns.org/

### Input Components
- **Input OTP**: https://input-otp.vercel.app/

### Resizable Panels
- **React Resizable Panels**: https://react-resizable-panels.vercel.app/

---

## 6. Build Tools & Configuration

### Vite
- **Source**: https://vitejs.dev/
- **License**: MIT License
- **Version**: 5.4.19
- **Usage**: Build tool and development server
- **Documentation**: https://vitejs.dev/guide/
- **Configuration**: `vite.config.ts`

### TypeScript
- **Source**: https://www.typescriptlang.org/
- **License**: Apache License 2.0
- **Version**: 5.8.3
- **Usage**: Type safety and development experience
- **Documentation**: https://www.typescriptlang.org/docs/
- **Configuration**: `tsconfig.json`

### ESLint
- **Source**: https://eslint.org/
- **License**: MIT License
- **Version**: 9.32.0
- **Usage**: Code linting and quality
- **Documentation**: https://eslint.org/docs/latest/
- **Configuration**: `eslint.config.js`

### PostCSS
- **Source**: https://postcss.org/
- **License**: MIT License
- **Version**: 8.5.6
- **Usage**: CSS processing and optimization
- **Documentation**: https://postcss.org/docs/
- **Configuration**: `postcss.config.js`

### Tailwind CSS
- **Source**: https://tailwindcss.com/
- **License**: MIT License
- **Version**: 3.4.17
- **Usage**: Utility-first CSS framework
- **Documentation**: https://tailwindcss.com/docs
- **Configuration**: `tailwind.config.ts`

### Development Tools
- **SWC**: https://swc.rs/ (Fast JavaScript/TypeScript compiler)
- **Autoprefixer**: https://autoprefixer.github.io/
- **Lovable Tagger**: https://lovable.dev/ (Development tool)

---

## Asset Management Best Practices

### Performance Optimization
- **Font Loading**: Preload critical fonts, use `font-display: swap`
- **Image Optimization**: WebP format, responsive images, lazy loading
- **Bundle Splitting**: Code splitting for better performance
- **Tree Shaking**: Remove unused code and dependencies

### Accessibility Compliance
- **Color Contrast**: Minimum 4.5:1 for normal text, 3:1 for large text
- **Focus Indicators**: Visible focus states for keyboard navigation
- **Screen Reader Support**: Proper ARIA labels and semantic HTML
- **Motion Preferences**: Respect `prefers-reduced-motion`

### Licensing Compliance
- **MIT License**: Most libraries (React, Vite, Tailwind)
- **Open Font License**: Google Fonts (Inter, Poppins)
- **Apache License**: TypeScript
- **Commercial Use**: Verify licensing for production use

### Version Management
- **Lock Files**: `package-lock.json`, `pnpm-lock.yaml`, `bun.lockb`
- **Dependency Updates**: Regular security and feature updates
- **Breaking Changes**: Test thoroughly before major version updates
- **Compatibility**: Ensure all dependencies work together

### Asset Organization
- **File Structure**: Logical organization by type and purpose
- **Naming Conventions**: Consistent, descriptive file names
- **Documentation**: Keep asset references updated
- **Backup**: Version control for all assets

This external assets reference provides comprehensive information about all external resources used in the FreeBee application, including direct links, licensing information, and implementation details. All assets are carefully selected for performance, accessibility, and compliance with modern web standards.
