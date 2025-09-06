# FreeBee Application - Technical Documentation

## Table of Contents

- [1. Project Overview](#1-project-overview)
- [2. Architecture & Technology Stack](#2-architecture--technology-stack)
- [3. Code Breakdown](#3-code-breakdown)
  - [3.1 Frontend UI Components](#31-frontend-ui-components)
  - [3.2 State Management](#32-state-management)
  - [3.3 Routing & Navigation](#33-routing--navigation)
  - [3.4 Data Layer](#34-data-layer)
  - [3.5 Utility Functions](#35-utility-functions)
- [4. External Asset References](#4-external-asset-references)
  - [4.1 Fonts](#41-fonts)
  - [4.2 Colors & Design System](#42-colors--design-system)
  - [4.3 Icons & UI Libraries](#43-icons--ui-libraries)
  - [4.4 Images & Media](#44-images--media)
- [5. Best Practices & Standards](#5-best-practices--standards)
- [6. Development Guidelines](#6-development-guidelines)
- [7. Deployment & Build Process](#7-deployment--build-process)

---

## 1. Project Overview

**FreeBee** is a modern React-based e-commerce platform that allows users to claim free products in exchange for honest reviews. The application features a Gen-Z aesthetic with neon green accents, glassmorphic design elements, and a comprehensive product catalog.

### Key Features
- Product claiming system with credit-based economy
- User authentication and profile management
- Community-driven reviews and ratings
- Brand partnerships and product showcases
- Responsive design with modern UI/UX
- Real-time notifications and toast messages

### Project Structure
```
claim-free-with-freebee-main/
├── src/
│   ├── components/          # Reusable UI components
│   ├── pages/              # Route-based page components
│   ├── context/            # React Context providers
│   ├── data/               # Mock data and API layer
│   ├── hooks/              # Custom React hooks
│   ├── lib/                # Utility functions
│   └── assets/             # Static assets
├── public/                 # Public assets
└── configuration files     # Build and styling configs
```

---

## 2. Architecture & Technology Stack

### Core Technologies
- **Frontend Framework**: React 18.3.1 with TypeScript
- **Build Tool**: Vite 5.4.19
- **Styling**: Tailwind CSS 3.4.17 with custom design system
- **UI Components**: shadcn/ui with Radix UI primitives
- **State Management**: React Context API
- **Routing**: React Router DOM 6.30.1
- **Data Fetching**: TanStack Query 5.83.0
- **Form Handling**: React Hook Form 7.61.1 with Zod validation

### Development Tools
- **TypeScript**: 5.8.3 for type safety
- **ESLint**: 9.32.0 for code quality
- **PostCSS**: 8.5.6 for CSS processing
- **SWC**: Fast React compilation

### Key Dependencies
- **Radix UI**: Accessible component primitives
- **Lucide React**: Icon library
- **Class Variance Authority**: Component variant management
- **Date-fns**: Date manipulation utilities
- **Recharts**: Data visualization
- **Sonner**: Toast notifications

---

## 3. Code Breakdown

### 3.1 Frontend UI Components

#### Component Architecture
The application follows a modular component architecture with clear separation of concerns:

**Base Components** (`src/components/ui/`)
- Reusable UI primitives built on Radix UI
- Consistent design tokens and variants
- Accessibility-first approach

**Feature Components** (`src/components/`)
- Business logic components
- Page-specific functionality
- Complex interactive elements

**Page Components** (`src/pages/`)
- Route-based page layouts
- Data fetching and state management
- User interaction handling

#### Key Component Examples

**Button Component** (`src/components/ui/button.tsx`)
```typescript
// Uses Class Variance Authority for variant management
const buttonVariants = cva(
  "inline-flex items-center justify-center...",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground",
        destructive: "bg-destructive text-destructive-foreground",
        outline: "border border-input bg-background",
        // ... more variants
      },
      size: {
        default: "h-10 px-4 py-2",
        sm: "h-9 rounded-md px-3",
        lg: "h-11 rounded-md px-8",
        icon: "h-10 w-10",
      },
    },
  }
)
```

**Design System Integration**
- Consistent spacing and typography
- Responsive breakpoints
- Dark/light mode support
- Animation and transition systems

### 3.2 State Management

#### Context Providers
The application uses React Context for global state management:

**AuthContext** (`src/context/AuthContext.tsx`)
- User authentication state
- Login/logout functionality
- User profile management
- Social features (following, brand follows)

**CartContext** (`src/context/CartContext.tsx`)
- Shopping cart state
- Product claiming logic
- Credit management

**WishlistContext** (`src/context/WishlistContext.tsx`)
- User wishlist management
- Product favoriting

#### State Structure
```typescript
interface User {
  name: string;
  username: string;
  email: string;
  avatar: string;
  credits: number;
  address: AddressFormValues | null;
  claimedProductIds: number[];
  following: string[];
  followingBrands: string[];
}
```

### 3.3 Routing & Navigation

#### Route Configuration (`src/App.tsx`)
```typescript
<Routes>
  <Route path="/" element={<Index />} />
  <Route path="/shop" element={<Shop />} />
  <Route path="/shop/category/:categoryName" element={<CategoryProducts />} />
  <Route path="/products" element={<AllProducts />} />
  <Route path="/brands" element={<Brands />} />
  <Route path="/brands/:brandId" element={<BrandDetail />} />
  <Route path="/products/:productId" element={<ProductDetail />} />
  <Route path="/community" element={<Community />} />
  <Route path="/profile" element={<Profile />} />
  <Route path="/checkout" element={<Checkout />} />
  {/* ... more routes */}
</Routes>
```

#### Navigation Features
- Dynamic route parameters
- Nested routing for categories
- Protected routes for authenticated users
- Scroll restoration on navigation

### 3.4 Data Layer

#### Mock Data Structure (`src/data/mock.ts`)
The application uses comprehensive mock data for development:

**Products**
```typescript
export const products = [
  {
    id: 1,
    brandId: "technova",
    name: "NovaView 4K Monitor",
    image: smartphoneImg,
    creditCost: 4500,
    category: "Electronics",
    rating: 4.9,
    reviewsCount: 1340,
    description: "...",
    details: [...],
    longDescription: "...",
    stock: 5
  }
  // ... more products
];
```

**Brands**
```typescript
export const brands = [
  {
    id: "technova",
    name: "TechNova",
    logo: "/brands/technova.svg",
    banner: "/brands/technova-banner.jpg",
    description: "Cutting-edge electronics...",
    followers: "1.2M",
    about: "...",
    specialties: ["4K Displays", "Wearable Tech"],
    founded: 2015,
    location: "Cupertino, CA",
    rating: 4.9,
    website: "#"
  }
  // ... more brands
];
```

#### Data Management
- Centralized mock data for consistency
- Type-safe data structures
- Easy migration to real API endpoints
- Comprehensive product and brand information

### 3.5 Utility Functions

#### Styling Utilities (`src/lib/utils.ts`)
```typescript
import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}
```

#### Custom Hooks
- `useMobile`: Responsive design detection
- `useToast`: Notification management
- Form validation with Zod schemas

---

## 4. External Asset References

### 4.1 Fonts

#### Primary Fonts
**Inter** (Body Text)
- **Source**: Google Fonts
- **License**: Open Font License
- **Usage**: Primary body text, UI elements
- **Link**: https://fonts.google.com/specimen/Inter
- **Implementation**: `font-inter` class in Tailwind config

**Poppins** (Headings)
- **Source**: Google Fonts
- **License**: Open Font License
- **Usage**: Headings, titles, brand elements
- **Link**: https://fonts.google.com/specimen/Poppins
- **Implementation**: `font-poppins` class in Tailwind config

#### Font Loading
```css
/* Google Fonts import in index.html */
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Poppins:wght@400;500;600;700;800&display=swap" rel="stylesheet">
```

### 4.2 Colors & Design System

#### FreeBee Color Palette
**Primary Colors**
- **Neon Lime**: `#7BE495` (hsl(125 84% 67%))
- **Primary Glow**: `hsl(125 100% 80%)`
- **Usage**: Buttons, accents, highlights

**Semantic Colors**
- **Success**: `hsl(125 84% 67%)` - Green for positive actions
- **Destructive**: `hsl(0 84.2% 60.2%)` - Red for errors/warnings
- **Muted**: `hsl(240 4.8% 95.9%)` - Subtle backgrounds

**Neutral Colors**
- **Background**: `hsl(0 0% 100%)` - Pure white
- **Foreground**: `hsl(240 10% 3.9%)` - Dark text
- **Border**: `hsl(240 5.9% 90%)` - Subtle borders

#### Color Implementation
```css
:root {
  --primary: 125 84% 67%;
  --primary-glow: 125 100% 80%;
  --background: 0 0% 100%;
  --foreground: 240 10% 3.9%;
  /* ... more color variables */
}
```

#### Design Tokens
- **Border Radius**: `0.75rem` (12px) default
- **Shadows**: Custom glow effects for primary elements
- **Transitions**: `0.3s cubic-bezier(0.4, 0, 0.2, 1)`

### 4.3 Icons & UI Libraries

#### Lucide React Icons
- **Source**: https://lucide.dev/
- **License**: MIT License
- **Usage**: Navigation, actions, status indicators
- **Implementation**: Direct import from `lucide-react`

#### Radix UI Components
- **Source**: https://www.radix-ui.com/
- **License**: MIT License
- **Usage**: Accessible component primitives
- **Components Used**:
  - Dialog, Popover, Tooltip
  - Accordion, Tabs, Select
  - Avatar, Checkbox, Switch
  - Navigation Menu, Dropdown Menu

#### shadcn/ui
- **Source**: https://ui.shadcn.com/
- **License**: MIT License
- **Usage**: Pre-built component library
- **Implementation**: Custom components built on Radix UI

### 4.4 Images & Media

#### Product Images
- **Source**: Local assets in `src/assets/`
- **Formats**: JPG, PNG, SVG
- **Categories**:
  - `smartphone.jpg` - Electronics
  - `headphones.jpg` - Audio equipment
  - `skincare.jpg` - Beauty products
  - `fitness.jpg` - Fitness gear

#### Brand Assets
- **Location**: `/public/brands/`
- **Types**: Logos, banners, product images
- **Naming Convention**: `{brandId}-{type}.{extension}`

#### Avatar System
- **Implementation**: Username-based avatar generation
- **Format**: Uses username as seed for consistent avatars
- **Usage**: User profiles, community posts

---

## 5. Best Practices & Standards

### 5.1 Code Quality Standards

#### TypeScript Best Practices
- Strict type checking enabled
- Interface-first design
- Proper type exports and imports
- Generic component typing

#### React Best Practices
- Functional components with hooks
- Proper prop typing
- Memoization where appropriate
- Accessibility-first development

#### CSS/Styling Standards
- Tailwind CSS utility classes
- CSS custom properties for theming
- Responsive design principles
- Consistent spacing and typography

### 5.2 Accessibility Standards

#### WCAG 2.1 Compliance
- **Level**: AA compliance target
- **Focus Management**: Proper keyboard navigation
- **Screen Reader Support**: ARIA labels and roles
- **Color Contrast**: Minimum 4.5:1 ratio

#### Implementation
- Radix UI components for accessibility
- Semantic HTML structure
- Proper heading hierarchy
- Alt text for images

### 5.3 Performance Standards

#### Optimization Techniques
- **Code Splitting**: Route-based lazy loading
- **Image Optimization**: Proper sizing and formats
- **Bundle Analysis**: Regular size monitoring
- **Caching Strategy**: Static asset caching

#### Monitoring
- Lighthouse performance audits
- Core Web Vitals tracking
- Bundle size monitoring
- Runtime performance profiling

---

## 6. Development Guidelines

### 6.1 Component Development

#### Component Structure
```typescript
// 1. Imports
import React from 'react';
import { cn } from '@/lib/utils';

// 2. Types/Interfaces
interface ComponentProps {
  // Define props
}

// 3. Component Definition
export const Component: React.FC<ComponentProps> = ({ ... }) => {
  // Component logic
  return (
    // JSX
  );
};
```

#### Naming Conventions
- **Components**: PascalCase (`ProductCard.tsx`)
- **Files**: kebab-case for pages (`product-detail.tsx`)
- **Variables**: camelCase (`productName`)
- **Constants**: UPPER_SNAKE_CASE (`API_ENDPOINTS`)

### 6.2 State Management Guidelines

#### Context Usage
- Use Context for global state
- Keep contexts focused and specific
- Provide proper TypeScript interfaces
- Include error boundaries

#### Local State
- Use `useState` for component-specific state
- Use `useReducer` for complex state logic
- Implement proper cleanup in `useEffect`

### 6.3 Testing Strategy

#### Testing Levels
- **Unit Tests**: Component functionality
- **Integration Tests**: Component interactions
- **E2E Tests**: User workflows
- **Accessibility Tests**: Screen reader compatibility

#### Testing Tools
- **Jest**: Unit testing framework
- **React Testing Library**: Component testing
- **Cypress**: E2E testing
- **axe-core**: Accessibility testing

---

## 7. Deployment & Build Process

### 7.1 Build Configuration

#### Vite Configuration (`vite.config.ts`)
```typescript
export default defineConfig({
  server: {
    host: "::",
    port: 8080,
  },
  plugins: [
    react(),
    mode === 'development' && componentTagger(),
  ].filter(Boolean),
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
});
```

#### Build Scripts
```json
{
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "build:dev": "vite build --mode development",
    "preview": "vite preview",
    "lint": "eslint ."
  }
}
```

### 7.2 Environment Configuration

#### Development Environment
- **Port**: 8080
- **Host**: All interfaces (`::`)
- **Hot Reload**: Enabled
- **Source Maps**: Enabled

#### Production Build
- **Optimization**: Enabled
- **Minification**: Enabled
- **Tree Shaking**: Enabled
- **Asset Optimization**: Enabled

### 7.3 Deployment Platforms

#### Lovable Platform
- **Platform**: https://lovable.dev/
- **Features**: Automatic deployment
- **Custom Domain**: Supported
- **SSL**: Automatic

#### Alternative Platforms
- **Vercel**: Static site deployment
- **Netlify**: Static site hosting
- **GitHub Pages**: Free hosting
- **AWS S3**: Scalable hosting

---

## Summary & Key Takeaways

### Architecture Highlights
- **Modern React Stack**: Latest React 18 features with TypeScript
- **Component-Driven**: Modular, reusable component architecture
- **Design System**: Consistent, accessible UI components
- **Performance-First**: Optimized build and runtime performance

### Design Decisions
- **Gen-Z Aesthetic**: Neon green accents with glassmorphic elements
- **Accessibility-First**: WCAG 2.1 AA compliance
- **Mobile-First**: Responsive design principles
- **Developer Experience**: Excellent tooling and documentation

### Future Expansion Notes
- **API Integration**: Ready for backend service integration
- **Real-time Features**: WebSocket support for live updates
- **PWA Support**: Service worker implementation ready
- **Internationalization**: i18n framework integration ready
- **Analytics**: User behavior tracking implementation ready

### External Resources
- **Design System**: Based on shadcn/ui and Radix UI
- **Icons**: Lucide React icon library
- **Fonts**: Google Fonts (Inter, Poppins)
- **Colors**: Custom FreeBee palette with semantic naming
- **Build Tool**: Vite for fast development and optimized builds

This documentation provides a comprehensive overview of the FreeBee application's technical architecture, implementation details, and development guidelines. The application is built with modern best practices, accessibility in mind, and is ready for production deployment and future expansion.
