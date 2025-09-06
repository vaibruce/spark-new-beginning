# FreeBee Design System Documentation

## Table of Contents

- [1. Design Philosophy](#1-design-philosophy)
- [2. Color System](#2-color-system)
- [3. Typography](#3-typography)
- [4. Spacing & Layout](#4-spacing--layout)
- [5. Component Patterns](#5-component-patterns)
- [6. Animation & Interactions](#6-animation--interactions)
- [7. Responsive Design](#7-responsive-design)
- [8. Accessibility](#8-accessibility)

---

## 1. Design Philosophy

### Brand Identity
FreeBee embodies a **Gen-Z aesthetic** with modern, vibrant design elements that appeal to young, tech-savvy users. The design system emphasizes:

- **Playful Innovation**: Bold colors and creative layouts
- **Authentic Connection**: Community-driven features and social elements
- **Sustainable Values**: Eco-friendly messaging and responsible consumption
- **Digital Native**: Mobile-first, app-like experience

### Design Principles
1. **Accessibility First**: WCAG 2.1 AA compliance across all components
2. **Mobile-First**: Responsive design optimized for mobile devices
3. **Performance**: Fast loading and smooth interactions
4. **Consistency**: Unified visual language across all touchpoints
5. **Inclusivity**: Design that works for diverse user needs

---

## 2. Color System

### Primary Palette

#### FreeBee Green (Primary)
- **Hex**: `#7BE495`
- **HSL**: `125 84% 67%`
- **Usage**: Primary actions, brand elements, success states
- **Accessibility**: Meets AA contrast requirements on white backgrounds

#### Primary Glow
- **HSL**: `125 100% 80%`
- **Usage**: Hover states, highlights, accent elements
- **Effect**: Creates luminous, energetic feel

### Semantic Colors

#### Success
- **Color**: Same as primary green
- **Usage**: Positive actions, confirmations, achievements
- **Icon**: Checkmark, thumbs up

#### Warning
- **HSL**: `45 93% 47%` (Amber)
- **Usage**: Caution states, pending actions
- **Icon**: Exclamation triangle

#### Error/Destructive
- **HSL**: `0 84.2% 60.2%` (Red)
- **Usage**: Errors, destructive actions, critical alerts
- **Icon**: X mark, alert triangle

#### Info
- **HSL**: `210 100% 50%` (Blue)
- **Usage**: Information, neutral states
- **Icon**: Information circle

### Neutral Palette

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

### Dark Mode Colors

#### Dark Backgrounds
```css
--background: 222.2 84% 4.9%      /* Dark background */
--card: 222.2 84% 4.9%            /* Dark card */
--popover: 222.2 84% 4.9%         /* Dark popover */
--muted: 217.2 32.6% 17.5%        /* Dark muted */
```

#### Dark Text
```css
--foreground: 210 40% 98%         /* Light text */
--muted-foreground: 215 20.2% 65.1%  /* Muted text */
```

### Color Usage Guidelines

#### Primary Actions
- Use FreeBee green for main CTAs
- Apply glow effect on hover
- Ensure sufficient contrast (4.5:1 minimum)

#### Secondary Actions
- Use outline or ghost variants
- Maintain visual hierarchy
- Provide clear state feedback

#### Status Indicators
- Success: Green with checkmark
- Warning: Amber with triangle
- Error: Red with X or alert
- Info: Blue with information icon

---

## 3. Typography

### Font Stack

#### Primary Fonts
**Inter** (Body Text)
- **Weights**: 300, 400, 500, 600, 700
- **Usage**: Body text, UI elements, buttons
- **Characteristics**: Highly legible, modern, neutral

**Poppins** (Headings)
- **Weights**: 400, 500, 600, 700, 800
- **Usage**: Headings, titles, brand elements
- **Characteristics**: Geometric, friendly, contemporary

### Type Scale

#### Heading Hierarchy
```css
h1: 2.25rem (36px) - font-poppins font-bold
h2: 1.875rem (30px) - font-poppins font-semibold
h3: 1.5rem (24px) - font-poppins font-semibold
h4: 1.25rem (20px) - font-poppins font-medium
h5: 1.125rem (18px) - font-poppins font-medium
h6: 1rem (16px) - font-poppins font-medium
```

#### Body Text
```css
--font-size-xs: 0.75rem (12px)
--font-size-sm: 0.875rem (14px)
--font-size-base: 1rem (16px)
--font-size-lg: 1.125rem (18px)
--font-size-xl: 1.25rem (20px)
--font-size-2xl: 1.5rem (24px)
--font-size-3xl: 1.875rem (30px)
--font-size-4xl: 2.25rem (36px)
```

### Typography Guidelines

#### Line Heights
- **Headings**: 1.2 (tight, impactful)
- **Body**: 1.5 (comfortable reading)
- **Small text**: 1.4 (compact but readable)

#### Letter Spacing
- **Headings**: -0.025em (slightly tighter)
- **Body**: 0 (normal)
- **Uppercase**: 0.05em (improved readability)

#### Font Weights
- **Light**: 300 (subtle emphasis)
- **Regular**: 400 (body text)
- **Medium**: 500 (emphasis)
- **Semibold**: 600 (headings)
- **Bold**: 700 (strong emphasis)
- **Extrabold**: 800 (hero text)

---

## 4. Spacing & Layout

### Spacing Scale

#### Base Spacing Unit
- **Base**: 4px (0.25rem)
- **Scale**: 0.25, 0.5, 1, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10, 12, 16, 20, 24, 32, 40, 48, 56, 64

#### Common Spacing Values
```css
--space-1: 0.25rem (4px)    /* Tiny spacing */
--space-2: 0.5rem (8px)     /* Small spacing */
--space-3: 0.75rem (12px)   /* Medium-small */
--space-4: 1rem (16px)      /* Base spacing */
--space-6: 1.5rem (24px)    /* Medium spacing */
--space-8: 2rem (32px)      /* Large spacing */
--space-12: 3rem (48px)     /* Extra large */
--space-16: 4rem (64px)     /* Hero spacing */
```

### Layout Patterns

#### Container System
```css
.container {
  width: 100%;
  margin-left: auto;
  margin-right: auto;
  padding-left: 2rem;
  padding-right: 2rem;
}

/* Responsive breakpoints */
.sm: max-width: 640px
.md: max-width: 768px
.lg: max-width: 1024px
.xl: max-width: 1280px
.2xl: max-width: 1400px
```

#### Grid System
- **12-column grid** for complex layouts
- **CSS Grid** for modern layouts
- **Flexbox** for simple alignments
- **Auto-fit/auto-fill** for responsive grids

### Component Spacing

#### Card Spacing
```css
.card {
  padding: 1.5rem;           /* 24px */
  gap: 1rem;                 /* 16px between elements */
  margin-bottom: 1.5rem;     /* 24px bottom margin */
}
```

#### Form Spacing
```css
.form-group {
  margin-bottom: 1.5rem;     /* 24px between groups */
}

.form-label {
  margin-bottom: 0.5rem;     /* 8px below labels */
}

.form-input {
  padding: 0.75rem 1rem;     /* 12px vertical, 16px horizontal */
}
```

#### Button Spacing
```css
.btn {
  padding: 0.5rem 1rem;      /* 8px vertical, 16px horizontal */
  gap: 0.5rem;               /* 8px between icon and text */
}
```

---

## 5. Component Patterns

### Button Patterns

#### Primary Button
```css
.btn-primary {
  background: hsl(var(--primary));
  color: hsl(var(--primary-foreground));
  font-weight: 600;
  padding: 0.5rem 1rem;
  border-radius: 0.75rem;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  transform: scale(1) on hover;
}

.btn-primary:hover {
  background: hsl(var(--primary) / 0.9);
  transform: scale(1.02);
  box-shadow: 0 0 20px hsl(var(--primary) / 0.3);
}
```

#### Secondary Button
```css
.btn-secondary {
  background: hsl(var(--secondary));
  color: hsl(var(--secondary-foreground));
  border: 1px solid hsl(var(--border));
  font-weight: 500;
}
```

#### Ghost Button
```css
.btn-ghost {
  background: transparent;
  color: hsl(var(--foreground));
  font-weight: 500;
}

.btn-ghost:hover {
  background: hsl(var(--accent));
  color: hsl(var(--accent-foreground));
}
```

### Card Patterns

#### Standard Card
```css
.card {
  background: hsl(var(--card));
  border: 1px solid hsl(var(--card-border));
  border-radius: 0.75rem;
  box-shadow: 0 4px 6px -1px rgb(0 0 0 / 0.1);
  transition: all 0.3s ease;
}

.card:hover {
  box-shadow: 0 10px 25px -3px rgb(0 0 0 / 0.1);
  transform: translateY(-2px);
}
```

#### Glass Card
```css
.card-glass {
  background: hsl(var(--card-glass));
  backdrop-filter: blur(8px);
  border: 1px solid hsl(var(--card-border));
  border-radius: 0.75rem;
}
```

### Input Patterns

#### Text Input
```css
.input {
  background: hsl(var(--background));
  border: 1px solid hsl(var(--input));
  border-radius: 0.5rem;
  padding: 0.75rem 1rem;
  font-size: 0.875rem;
  transition: border-color 0.2s ease;
}

.input:focus {
  outline: none;
  border-color: hsl(var(--ring));
  box-shadow: 0 0 0 2px hsl(var(--ring) / 0.2);
}
```

#### Search Input
```css
.search-input {
  background: hsl(var(--muted));
  border: 1px solid hsl(var(--border));
  border-radius: 2rem;
  padding: 0.75rem 1rem 0.75rem 2.5rem;
  background-image: url('search-icon.svg');
  background-repeat: no-repeat;
  background-position: 1rem center;
}
```

---

## 6. Animation & Interactions

### Animation Principles

#### Timing Functions
```css
--transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
--transition-fast: all 0.15s ease-out;
--transition-slow: all 0.5s cubic-bezier(0.4, 0, 0.2, 1);
```

#### Micro-interactions
- **Hover**: Subtle scale (1.02x) and shadow changes
- **Focus**: Ring outline with primary color
- **Click**: Brief scale down (0.98x) for feedback
- **Loading**: Smooth opacity and transform transitions

### Keyframe Animations

#### Fade In Up
```css
@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.animate-fade-in-up {
  animation: fadeInUp 0.6s ease-out forwards;
}
```

#### Confetti Animation
```css
@keyframes confetti {
  0% { transform: rotate(0deg) translateY(0px) scale(1); }
  50% { transform: rotate(180deg) translateY(-20px) scale(1.2); }
  100% { transform: rotate(360deg) translateY(0px) scale(1); }
}

.animate-confetti {
  animation: confetti 0.6s ease-in-out;
}
```

#### Glow Effect
```css
.hover-glow {
  transition: all 0.3s ease;
}

.hover-glow:hover {
  filter: drop-shadow(0 0 8px rgba(123, 228, 149, 0.3));
}
```

### Interaction States

#### Button States
```css
.btn {
  /* Default state */
  transform: scale(1);
  transition: all 0.2s ease;
}

.btn:hover {
  /* Hover state */
  transform: scale(1.02);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
}

.btn:active {
  /* Active state */
  transform: scale(0.98);
}

.btn:focus {
  /* Focus state */
  outline: 2px solid hsl(var(--ring));
  outline-offset: 2px;
}
```

#### Card Interactions
```css
.card {
  transition: all 0.3s ease;
}

.card:hover {
  transform: translateY(-4px);
  box-shadow: 0 12px 24px rgba(0, 0, 0, 0.1);
}

.card:focus-within {
  outline: 2px solid hsl(var(--ring));
  outline-offset: 2px;
}
```

---

## 7. Responsive Design

### Breakpoint System

#### Mobile First Approach
```css
/* Base styles (mobile) */
.component {
  padding: 1rem;
  font-size: 0.875rem;
}

/* Tablet (768px+) */
@media (min-width: 768px) {
  .component {
    padding: 1.5rem;
    font-size: 1rem;
  }
}

/* Desktop (1024px+) */
@media (min-width: 1024px) {
  .component {
    padding: 2rem;
    font-size: 1.125rem;
  }
}
```

#### Tailwind Breakpoints
- **sm**: 640px (small tablets)
- **md**: 768px (tablets)
- **lg**: 1024px (laptops)
- **xl**: 1280px (desktops)
- **2xl**: 1536px (large screens)

### Responsive Patterns

#### Grid Layouts
```css
.grid {
  display: grid;
  gap: 1rem;
  grid-template-columns: 1fr;
}

@media (min-width: 768px) {
  .grid {
    grid-template-columns: repeat(2, 1fr);
    gap: 1.5rem;
  }
}

@media (min-width: 1024px) {
  .grid {
    grid-template-columns: repeat(3, 1fr);
    gap: 2rem;
  }
}
```

#### Typography Scaling
```css
.text-hero {
  font-size: 2rem;
  line-height: 1.2;
}

@media (min-width: 768px) {
  .text-hero {
    font-size: 3rem;
  }
}

@media (min-width: 1024px) {
  .text-hero {
    font-size: 4rem;
  }
}
```

#### Navigation Patterns
- **Mobile**: Hamburger menu, bottom navigation
- **Tablet**: Horizontal menu with icons
- **Desktop**: Full horizontal navigation with dropdowns

---

## 8. Accessibility

### Color Contrast

#### Minimum Contrast Ratios
- **Normal text**: 4.5:1
- **Large text**: 3:1
- **UI components**: 3:1
- **Graphics**: 3:1

#### Contrast Testing
```css
/* High contrast mode support */
@media (prefers-contrast: high) {
  .btn {
    border: 2px solid currentColor;
  }
}
```

### Focus Management

#### Visible Focus Indicators
```css
.focus-visible {
  outline: 2px solid hsl(var(--ring));
  outline-offset: 2px;
  border-radius: 0.25rem;
}
```

#### Focus Order
- Logical tab order
- Skip links for main content
- Focus trapping in modals
- Focus restoration after interactions

### Screen Reader Support

#### ARIA Labels
```html
<button aria-label="Add to wishlist">
  <HeartIcon />
</button>

<div role="status" aria-live="polite">
  Product added to cart
</div>
```

#### Semantic HTML
```html
<nav role="navigation" aria-label="Main navigation">
  <ul role="menubar">
    <li role="none">
      <a role="menuitem" href="/shop">Shop</a>
    </li>
  </ul>
</nav>
```

### Motion Preferences

#### Reduced Motion Support
```css
@media (prefers-reduced-motion: reduce) {
  * {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}
```

### Keyboard Navigation

#### Interactive Elements
- All interactive elements are keyboard accessible
- Custom keyboard shortcuts for power users
- Escape key closes modals and dropdowns
- Arrow keys navigate through lists and menus

---

## Design System Implementation

### CSS Custom Properties
All design tokens are defined as CSS custom properties for easy theming and maintenance:

```css
:root {
  /* Colors */
  --primary: 125 84% 67%;
  --background: 0 0% 100%;
  
  /* Typography */
  --font-size-base: 1rem;
  --font-family-sans: 'Inter', sans-serif;
  
  /* Spacing */
  --space-4: 1rem;
  --radius: 0.75rem;
  
  /* Transitions */
  --transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}
```

### Component Library
The design system is implemented through a component library built on:
- **Radix UI**: Accessible primitives
- **shadcn/ui**: Pre-built components
- **Tailwind CSS**: Utility-first styling
- **Class Variance Authority**: Component variants

### Documentation
- **Storybook**: Component documentation and testing
- **Design Tokens**: Centralized design values
- **Accessibility Guidelines**: WCAG 2.1 AA compliance
- **Performance Metrics**: Core Web Vitals optimization

This design system ensures consistency, accessibility, and maintainability across the FreeBee application while providing a modern, engaging user experience that aligns with the brand's Gen-Z aesthetic.
