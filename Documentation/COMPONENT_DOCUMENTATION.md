# FreeBee Application - Component Documentation

## Table of Contents

- [1. UI Components](#1-ui-components)
- [2. Feature Components](#2-feature-components)
- [3. Page Components](#3-page-components)
- [4. Context Providers](#4-context-providers)
- [5. Custom Hooks](#5-custom-hooks)

---

## 1. UI Components

### Button Component

**File**: `src/components/ui/button.tsx`

**Description**: A versatile button component with multiple variants and sizes, built using Class Variance Authority for consistent styling.

**Props**:
```typescript
interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'default' | 'destructive' | 'outline' | 'secondary' | 'ghost' | 'link'
  size?: 'default' | 'sm' | 'lg' | 'icon'
  asChild?: boolean
}
```

**Variants**:
- `default`: Primary button with neon green background
- `destructive`: Red button for destructive actions
- `outline`: Bordered button with transparent background
- `secondary`: Secondary button with muted background
- `ghost`: Transparent button with hover effects
- `link`: Text button that looks like a link

**Sizes**:
- `default`: Standard button size (h-10 px-4 py-2)
- `sm`: Small button (h-9 px-3)
- `lg`: Large button (h-11 px-8)
- `icon`: Square button for icons (h-10 w-10)

**Usage Example**:
```tsx
import { Button } from "@/components/ui/button"

// Primary button
<Button>Claim Product</Button>

// Destructive button
<Button variant="destructive">Delete Account</Button>

// Icon button
<Button size="icon" variant="ghost">
  <Heart className="h-4 w-4" />
</Button>
```

**Implementation Details**:
- Uses Radix UI Slot for composition
- Implements hover scale effects (1.02x)
- Includes focus-visible states for accessibility
- Supports disabled states with proper styling

### Card Component

**File**: `src/components/ui/card.tsx`

**Description**: A flexible card component with header, content, and footer sections.

**Sub-components**:
- `Card`: Main container
- `CardHeader`: Header section with title and description
- `CardTitle`: Card title
- `CardDescription`: Card description
- `CardContent`: Main content area
- `CardFooter`: Footer section

**Usage Example**:
```tsx
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from "@/components/ui/card"

<Card>
  <CardHeader>
    <CardTitle>Product Name</CardTitle>
    <CardDescription>Product description</CardDescription>
  </CardHeader>
  <CardContent>
    <p>Product details...</p>
  </CardContent>
  <CardFooter>
    <Button>Claim Now</Button>
  </CardFooter>
</Card>
```

### Dialog Component

**File**: `src/components/ui/dialog.tsx`

**Description**: Modal dialog component built on Radix UI Dialog primitive.

**Sub-components**:
- `Dialog`: Main container
- `DialogTrigger`: Trigger element
- `DialogContent`: Dialog content
- `DialogHeader`: Header section
- `DialogTitle`: Dialog title
- `DialogDescription`: Dialog description
- `DialogFooter`: Footer section

**Usage Example**:
```tsx
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"

<Dialog>
  <DialogTrigger asChild>
    <Button>Open Dialog</Button>
  </DialogTrigger>
  <DialogContent>
    <DialogHeader>
      <DialogTitle>Dialog Title</DialogTitle>
    </DialogHeader>
    <p>Dialog content...</p>
  </DialogContent>
</Dialog>
```

---

## 2. Feature Components

### ProductCard Component

**File**: `src/components/ProductCard.tsx`

**Description**: Displays product information in a card format with claiming functionality.

**Props**:
```typescript
interface ProductCardProps {
  product: Product
  onClaim?: (productId: number) => void
  isClaimed?: boolean
  showBadge?: boolean
}
```

**Features**:
- Product image display
- Credit cost display
- Rating and review count
- Claim button with credit validation
- "Free" badge for promotional items
- Hover effects and animations

**Implementation Details**:
- Uses CSS Grid for responsive layout
- Implements glassmorphic design with backdrop blur
- Includes loading states for claim actions
- Handles out-of-stock scenarios

### BrandPostCard Component

**File**: `src/components/BrandPostCard.tsx`

**Description**: Displays brand announcements and updates in a card format.

**Props**:
```typescript
interface BrandPostCardProps {
  post: BrandPost
  onFollow?: (brandId: string) => void
  isFollowing?: boolean
}
```

**Features**:
- Brand logo and name
- Post content with rich text support
- Follow/unfollow functionality
- Post date display
- Brand-specific styling

### AuthDialog Component

**File**: `src/components/AuthDialog.tsx`

**Description**: Modal dialog for user authentication with login and signup forms.

**Props**:
```typescript
interface AuthDialogProps {
  isOpen: boolean
  onClose: () => void
  view: 'login' | 'signup'
  redirectPath?: string
}
```

**Features**:
- Toggle between login and signup views
- Form validation with React Hook Form
- Password visibility toggle
- Social login options (placeholder)
- Error handling and success states

**Implementation Details**:
- Uses React Hook Form for form management
- Implements Zod schema validation
- Includes loading states for form submission
- Handles authentication state updates

### CommunityPostForm Component

**File**: `src/components/CommunityPostForm.tsx`

**Description**: Form component for creating community posts.

**Props**:
```typescript
interface CommunityPostFormProps {
  onSubmit: (post: CreatePostData) => void
  isSubmitting?: boolean
}
```

**Features**:
- Rich text editor
- Tag selection
- Image upload support
- Character count validation
- Draft saving functionality

---

## 3. Page Components

### Index Page

**File**: `src/pages/Index.tsx`

**Description**: Landing page with hero section, featured products, and brand showcases.

**Components Used**:
- Hero component with call-to-action
- Featured products grid
- Brand showcase section
- Testimonials carousel
- Newsletter signup

**Features**:
- Responsive hero section with animated elements
- Product filtering by category
- Brand following functionality
- Scroll-triggered animations
- SEO-optimized content structure

### Shop Page

**File**: `src/pages/Shop.tsx`

**Description**: Main shopping page with product catalog and filtering.

**Components Used**:
- Product grid with pagination
- Category filter sidebar
- Search functionality
- Sort options (price, rating, popularity)
- Wishlist integration

**Features**:
- Infinite scroll or pagination
- Advanced filtering options
- Product comparison tools
- Quick view modals
- Recently viewed products

### ProductDetail Page

**File**: `src/pages/ProductDetail.tsx`

**Description**: Detailed product page with images, specifications, and reviews.

**Components Used**:
- Product image gallery
- Product information section
- Review and rating display
- Related products
- Claim/checkout functionality

**Features**:
- Image zoom and gallery navigation
- Product variant selection
- Review submission form
- Social sharing buttons
- Stock availability tracking

### Community Page

**File**: `src/pages/Community.tsx`

**Description**: Social community page with user posts and interactions.

**Components Used**:
- Post feed with infinite scroll
- Post creation form
- User profile cards
- Follow/unfollow functionality
- Post interaction (like, comment, share)

**Features**:
- Real-time post updates
- Content moderation tools
- User reputation system
- Trending topics
- Community guidelines

---

## 4. Context Providers

### AuthContext

**File**: `src/context/AuthContext.tsx`

**Description**: Manages user authentication state and related functionality.

**State**:
```typescript
interface AuthContextType {
  isLoggedIn: boolean
  user: User | null
  login: () => void
  logout: () => void
  updateUser: (updatedFields: Partial<User>) => void
  isAuthDialogOpen: boolean
  authView: "login" | "signup"
  openAuthDialog: (view: "login" | "signup", redirectPath?: string) => void
  closeAuthDialog: () => void
  redirectPath: string
  toggleFollow: (username: string) => void
  isFollowing: (username: string) => boolean
  toggleBrandFollow: (brandId: string) => void
  isFollowingBrand: (brandId: string) => boolean
}
```

**Features**:
- User authentication state management
- Login/logout functionality
- User profile updates
- Social following system
- Authentication dialog management
- Redirect path handling

**Usage Example**:
```tsx
import { useAuth } from "@/context/AuthContext"

const MyComponent = () => {
  const { user, isLoggedIn, login, logout } = useAuth()
  
  if (!isLoggedIn) {
    return <button onClick={login}>Login</button>
  }
  
  return (
    <div>
      <p>Welcome, {user?.name}!</p>
      <button onClick={logout}>Logout</button>
    </div>
  )
}
```

### CartContext

**File**: `src/context/CartContext.tsx`

**Description**: Manages shopping cart state and product claiming functionality.

**State**:
```typescript
interface CartContextType {
  cart: CartItem[]
  addToCart: (product: Product) => void
  removeFromCart: (productId: number) => void
  clearCart: () => void
  getCartTotal: () => number
  isInCart: (productId: number) => boolean
}
```

**Features**:
- Cart item management
- Product claiming with credit validation
- Cart total calculation
- Local storage persistence
- Cart item quantity management

### WishlistContext

**File**: `src/context/WishlistContext.tsx`

**Description**: Manages user wishlist and favorite products.

**State**:
```typescript
interface WishlistContextType {
  wishlist: Product[]
  addToWishlist: (product: Product) => void
  removeFromWishlist: (productId: number) => void
  isInWishlist: (productId: number) => boolean
  clearWishlist: () => void
}
```

**Features**:
- Wishlist item management
- Favorite product tracking
- Wishlist sharing functionality
- Wishlist to cart conversion
- Wishlist analytics

---

## 5. Custom Hooks

### useMobile Hook

**File**: `src/hooks/use-mobile.tsx`

**Description**: Detects mobile device and screen size for responsive design.

**Return Value**:
```typescript
interface MobileState {
  isMobile: boolean
  isTablet: boolean
  isDesktop: boolean
  screenSize: 'sm' | 'md' | 'lg' | 'xl' | '2xl'
}
```

**Usage Example**:
```tsx
import { useMobile } from "@/hooks/use-mobile"

const MyComponent = () => {
  const { isMobile, screenSize } = useMobile()
  
  return (
    <div className={isMobile ? 'mobile-layout' : 'desktop-layout'}>
      <p>Current screen size: {screenSize}</p>
    </div>
  )
}
```

### useToast Hook

**File**: `src/hooks/use-toast.ts`

**Description**: Manages toast notifications throughout the application.

**Functions**:
```typescript
interface ToastFunctions {
  toast: (props: ToastProps) => void
  dismiss: (toastId?: string) => void
  error: (message: string) => void
  success: (message: string) => void
  warning: (message: string) => void
  info: (message: string) => void
}
```

**Usage Example**:
```tsx
import { useToast } from "@/hooks/use-toast"

const MyComponent = () => {
  const { toast, success, error } = useToast()
  
  const handleAction = async () => {
    try {
      await someAsyncAction()
      success('Action completed successfully!')
    } catch (err) {
      error('Something went wrong!')
    }
  }
  
  return <button onClick={handleAction}>Perform Action</button>
}
```

---

## Component Best Practices

### 1. TypeScript Integration
- All components use TypeScript interfaces
- Props are properly typed with generics where needed
- Event handlers use proper event types
- Component return types are explicitly defined

### 2. Accessibility
- All interactive elements have proper ARIA labels
- Keyboard navigation is supported
- Focus management is implemented
- Screen reader compatibility is maintained

### 3. Performance Optimization
- Components use React.memo where appropriate
- Expensive calculations are memoized
- Event handlers are properly debounced/throttled
- Lazy loading is implemented for heavy components

### 4. Styling Consistency
- Components use Tailwind CSS utility classes
- Design tokens are used for spacing and colors
- Responsive design is implemented
- Dark mode support is included

### 5. Error Handling
- Components include error boundaries
- Loading states are properly managed
- User feedback is provided for errors
- Graceful degradation is implemented

This component documentation provides detailed information about each major component in the FreeBee application, including their props, features, implementation details, and usage examples. Each component is designed with accessibility, performance, and maintainability in mind.
