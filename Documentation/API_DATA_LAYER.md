# FreeBee Application - API & Data Layer Documentation

## Table of Contents

- [1. Data Architecture](#1-data-architecture)
- [2. Mock Data Structure](#2-mock-data-structure)
- [3. Type Definitions](#3-type-definitions)
- [4. State Management](#4-state-management)
- [5. Future API Integration](#5-future-api-integration)
- [6. Data Flow Patterns](#6-data-flow-patterns)

---

## 1. Data Architecture

### Overview
The FreeBee application currently uses a comprehensive mock data system that simulates a real e-commerce platform. The data layer is designed to be easily replaceable with actual API endpoints while maintaining the same interface.

### Data Flow Architecture
```
User Interface → Context Providers → Data Layer → Mock Data
                    ↓
              State Management
                    ↓
              Local Storage (Persistence)
```

### Key Data Entities
1. **Users**: Authentication, profiles, preferences
2. **Products**: Catalog, inventory, pricing
3. **Brands**: Company information, products
4. **Orders**: Purchase history, status tracking
5. **Reviews**: User feedback, ratings
6. **Community**: Posts, interactions, social features

---

## 2. Mock Data Structure

### Products Data (`src/data/mock.ts`)

#### Product Interface
```typescript
interface Product {
  id: number;
  brandId: string;
  name: string;
  image: string;
  creditCost: number;
  category: string;
  rating: number;
  reviewsCount: number;
  description: string;
  details: string[];
  longDescription?: string;
  stock: number;
}
```

#### Product Categories
- **Electronics**: Tech gadgets, monitors, accessories
- **Skincare**: Beauty products, serums, moisturizers
- **Fitness**: Workout gear, yoga equipment
- **Audio**: Headphones, speakers, audio equipment
- **Fashion**: Clothing, accessories, sustainable fashion
- **Home**: Smart home devices, decor

#### Sample Product Data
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
    description: "Experience breathtaking clarity and vibrant colors...",
    details: [
      "27-inch 4K UHD (3840 x 2160) IPS display",
      "99% sRGB & 95% DCI-P3 color gamut",
      "HDR10 compatible for enhanced contrast",
      "USB-C connectivity with 65W power delivery",
      "Ergonomic stand with tilt, swivel, and height adjustment"
    ],
    longDescription: `
      <h4 class="text-xl font-poppins font-bold mb-2 text-foreground">Unleash Your Creativity</h4>
      <p class="mb-4 text-muted-foreground">The NovaView 4K Monitor is more than just a screen...</p>
    `,
    stock: 5
  }
  // ... more products
];
```

### Brands Data

#### Brand Interface
```typescript
interface Brand {
  id: string;
  name: string;
  logo: string;
  banner: string;
  description: string;
  followers: string;
  about: string;
  specialties: string[];
  founded: number;
  location: string;
  rating: number;
  website: string;
}
```

#### Sample Brand Data
```typescript
export const brands = [
  {
    id: "technova",
    name: "TechNova",
    logo: "/brands/technova.svg",
    banner: "/brands/technova-banner.jpg",
    description: "Cutting-edge electronics and gadgets that redefine the future of technology.",
    followers: "1.2M",
    about: "TechNova is a pioneer in consumer electronics...",
    specialties: ["4K Displays", "Wearable Tech", "Smart Accessories"],
    founded: 2015,
    location: "Cupertino, CA",
    rating: 4.9,
    website: "#"
  }
  // ... more brands
];
```

### User Data

#### User Interface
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

#### Mock User Data
```typescript
const mockUser: User = {
  name: "Alex Doe",
  username: "alexdoe",
  email: "alex.doe@example.com",
  avatar: "alexdoe",
  credits: 2500,
  address: {
    name: "Alex Doe",
    phone: "5551234567",
    address1: "123 Main St",
    address2: "Apt 4B",
    cityStateZip: "San Francisco, CA 94105",
  },
  claimedProductIds: [1, 4],
  following: ['mike_p'],
  followingBrands: ['technova', 'aurabeauty'],
};
```

### Community Data

#### Community Post Interface
```typescript
interface CommunityPost {
  id: string;
  author: {
    name: string;
    username: string;
    avatar: string;
  };
  time: string;
  title: string;
  content: string;
  initialLikes: number;
  comments: Comment[];
  tags: string[];
}
```

#### Comment Interface
```typescript
interface Comment {
  id: string;
  author: {
    name: string;
    username: string;
  };
  text: string;
}
```

### Blog Data

#### Blog Post Interface
```typescript
interface BlogPost {
  id: number;
  slug: string;
  title: string;
  author: string;
  date: string;
  image: string;
  category: string;
  excerpt: string;
  content: string;
}
```

### Testimonials Data

#### Testimonial Interface
```typescript
interface Testimonial {
  id: number;
  name: string;
  role: string;
  rating: number;
  content: string;
  avatar: string;
  productsReviewed: number;
}
```

---

## 3. Type Definitions

### Core Types (`src/types/index.ts`)

#### Address Types
```typescript
export interface AddressFormValues {
  name: string;
  phone: string;
  address1: string;
  address2?: string;
  cityStateZip: string;
}
```

#### Cart Types
```typescript
export interface CartItem {
  id: number;
  product: Product;
  quantity: number;
  addedAt: Date;
}

export interface Cart {
  items: CartItem[];
  total: number;
  itemCount: number;
}
```

#### Order Types
```typescript
export interface Order {
  id: string;
  userId: string;
  items: OrderItem[];
  status: OrderStatus;
  total: number;
  createdAt: Date;
  updatedAt: Date;
  shippingAddress: AddressFormValues;
  trackingNumber?: string;
}

export interface OrderItem {
  productId: number;
  quantity: number;
  price: number;
  product: Product;
}

export type OrderStatus = 'pending' | 'confirmed' | 'shipped' | 'delivered' | 'cancelled';
```

#### Review Types
```typescript
export interface Review {
  id: string;
  productId: number;
  userId: string;
  rating: number;
  title: string;
  content: string;
  images?: string[];
  createdAt: Date;
  helpful: number;
  verified: boolean;
}

export interface ReviewFormData {
  rating: number;
  title: string;
  content: string;
  images?: File[];
}
```

### API Response Types

#### Generic API Response
```typescript
export interface ApiResponse<T> {
  data: T;
  message?: string;
  success: boolean;
  errors?: string[];
}

export interface PaginatedResponse<T> {
  data: T[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}
```

#### Error Types
```typescript
export interface ApiError {
  code: string;
  message: string;
  details?: Record<string, any>;
}

export interface ValidationError {
  field: string;
  message: string;
}
```

---

## 4. State Management

### Context Providers

#### AuthContext (`src/context/AuthContext.tsx`)
```typescript
interface AuthContextType {
  isLoggedIn: boolean;
  user: User | null;
  login: () => void;
  logout: () => void;
  updateUser: (updatedFields: Partial<User>) => void;
  isAuthDialogOpen: boolean;
  authView: "login" | "signup";
  openAuthDialog: (view: "login" | "signup", redirectPath?: string) => void;
  closeAuthDialog: () => void;
  redirectPath: string;
  toggleFollow: (username: string) => void;
  isFollowing: (username: string) => boolean;
  toggleBrandFollow: (brandId: string) => void;
  isFollowingBrand: (brandId: string) => boolean;
}
```

#### CartContext (`src/context/CartContext.tsx`)
```typescript
interface CartContextType {
  cart: CartItem[];
  addToCart: (product: Product) => void;
  removeFromCart: (productId: number) => void;
  updateQuantity: (productId: number, quantity: number) => void;
  clearCart: () => void;
  getCartTotal: () => number;
  getCartItemCount: () => number;
  isInCart: (productId: number) => boolean;
}
```

#### WishlistContext (`src/context/WishlistContext.tsx`)
```typescript
interface WishlistContextType {
  wishlist: Product[];
  addToWishlist: (product: Product) => void;
  removeFromWishlist: (productId: number) => void;
  isInWishlist: (productId: number) => boolean;
  clearWishlist: () => void;
  getWishlistCount: () => number;
}
```

### State Persistence

#### Local Storage Keys
```typescript
const STORAGE_KEYS = {
  USER: 'freebee_user',
  CART: 'freebee_cart',
  WISHLIST: 'freebee_wishlist',
  THEME: 'freebee_theme',
  LANGUAGE: 'freebee_language',
} as const;
```

#### Storage Utilities
```typescript
export const storage = {
  get: <T>(key: string): T | null => {
    try {
      const item = localStorage.getItem(key);
      return item ? JSON.parse(item) : null;
    } catch {
      return null;
    }
  },
  
  set: <T>(key: string, value: T): void => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      console.error('Failed to save to localStorage:', error);
    }
  },
  
  remove: (key: string): void => {
    localStorage.removeItem(key);
  },
  
  clear: (): void => {
    localStorage.clear();
  }
};
```

---

## 5. Future API Integration

### API Endpoints Structure

#### Authentication Endpoints
```typescript
// POST /api/auth/login
interface LoginRequest {
  email: string;
  password: string;
}

interface LoginResponse {
  user: User;
  token: string;
  refreshToken: string;
}

// POST /api/auth/register
interface RegisterRequest {
  name: string;
  email: string;
  password: string;
  username: string;
}

// POST /api/auth/refresh
interface RefreshRequest {
  refreshToken: string;
}
```

#### Product Endpoints
```typescript
// GET /api/products
interface GetProductsRequest {
  page?: number;
  limit?: number;
  category?: string;
  brand?: string;
  search?: string;
  sort?: 'price' | 'rating' | 'newest' | 'popular';
  minPrice?: number;
  maxPrice?: number;
}

// GET /api/products/:id
interface GetProductResponse {
  product: Product;
  relatedProducts: Product[];
  reviews: Review[];
}

// POST /api/products/:id/claim
interface ClaimProductRequest {
  productId: number;
  address: AddressFormValues;
}
```

#### User Endpoints
```typescript
// GET /api/user/profile
interface GetProfileResponse {
  user: User;
  stats: {
    totalReviews: number;
    totalClaims: number;
    creditsEarned: number;
    memberSince: Date;
  };
}

// PUT /api/user/profile
interface UpdateProfileRequest {
  name?: string;
  avatar?: string;
  address?: AddressFormValues;
}

// GET /api/user/orders
interface GetOrdersRequest {
  page?: number;
  limit?: number;
  status?: OrderStatus;
}
```

#### Review Endpoints
```typescript
// POST /api/reviews
interface CreateReviewRequest {
  productId: number;
  orderId: string;
  rating: number;
  title: string;
  content: string;
  images?: File[];
}

// GET /api/products/:id/reviews
interface GetReviewsRequest {
  page?: number;
  limit?: number;
  rating?: number;
  sort?: 'newest' | 'helpful' | 'rating';
}
```

### API Client Implementation

#### Base API Client
```typescript
class ApiClient {
  private baseURL: string;
  private token: string | null;

  constructor(baseURL: string) {
    this.baseURL = baseURL;
    this.token = storage.get('token');
  }

  private async request<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<ApiResponse<T>> {
    const url = `${this.baseURL}${endpoint}`;
    const config: RequestInit = {
      headers: {
        'Content-Type': 'application/json',
        ...(this.token && { Authorization: `Bearer ${this.token}` }),
        ...options.headers,
      },
      ...options,
    };

    try {
      const response = await fetch(url, config);
      const data = await response.json();

      if (!response.ok) {
        throw new ApiError(data.message || 'Request failed', response.status);
      }

      return data;
    } catch (error) {
      throw new ApiError('Network error', 0);
    }
  }

  // GET request
  async get<T>(endpoint: string): Promise<ApiResponse<T>> {
    return this.request<T>(endpoint, { method: 'GET' });
  }

  // POST request
  async post<T>(endpoint: string, data?: any): Promise<ApiResponse<T>> {
    return this.request<T>(endpoint, {
      method: 'POST',
      body: data ? JSON.stringify(data) : undefined,
    });
  }

  // PUT request
  async put<T>(endpoint: string, data?: any): Promise<ApiResponse<T>> {
    return this.request<T>(endpoint, {
      method: 'PUT',
      body: data ? JSON.stringify(data) : undefined,
    });
  }

  // DELETE request
  async delete<T>(endpoint: string): Promise<ApiResponse<T>> {
    return this.request<T>(endpoint, { method: 'DELETE' });
  }
}
```

#### Service Layer
```typescript
class ProductService {
  private api: ApiClient;

  constructor(api: ApiClient) {
    this.api = api;
  }

  async getProducts(params: GetProductsRequest): Promise<PaginatedResponse<Product>> {
    const queryString = new URLSearchParams(params as any).toString();
    const response = await this.api.get<PaginatedResponse<Product>>(`/products?${queryString}`);
    return response.data;
  }

  async getProduct(id: number): Promise<Product> {
    const response = await this.api.get<Product>(`/products/${id}`);
    return response.data;
  }

  async claimProduct(productId: number, address: AddressFormValues): Promise<void> {
    await this.api.post(`/products/${productId}/claim`, { address });
  }
}

class AuthService {
  private api: ApiClient;

  constructor(api: ApiClient) {
    this.api = api;
  }

  async login(credentials: LoginRequest): Promise<LoginResponse> {
    const response = await this.api.post<LoginResponse>('/auth/login', credentials);
    return response.data;
  }

  async register(userData: RegisterRequest): Promise<LoginResponse> {
    const response = await this.api.post<LoginResponse>('/auth/register', userData);
    return response.data;
  }

  async refreshToken(refreshToken: string): Promise<LoginResponse> {
    const response = await this.api.post<LoginResponse>('/auth/refresh', { refreshToken });
    return response.data;
  }
}
```

### Data Fetching with TanStack Query

#### Query Hooks
```typescript
// Products queries
export const useProducts = (params: GetProductsRequest) => {
  return useQuery({
    queryKey: ['products', params],
    queryFn: () => productService.getProducts(params),
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
};

export const useProduct = (id: number) => {
  return useQuery({
    queryKey: ['product', id],
    queryFn: () => productService.getProduct(id),
    enabled: !!id,
  });
};

// User queries
export const useUserProfile = () => {
  return useQuery({
    queryKey: ['user', 'profile'],
    queryFn: () => userService.getProfile(),
    enabled: !!authContext.user,
  });
};

// Mutations
export const useClaimProduct = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: ({ productId, address }: { productId: number; address: AddressFormValues }) =>
      productService.claimProduct(productId, address),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['products'] });
      queryClient.invalidateQueries({ queryKey: ['user', 'profile'] });
    },
  });
};
```

---

## 6. Data Flow Patterns

### Component Data Flow
```
Component → Hook → Service → API → Database
    ↓
Context Provider → Local Storage
```

### Error Handling
```typescript
interface ErrorBoundaryState {
  hasError: boolean;
  error?: Error;
}

class ErrorBoundary extends React.Component<PropsWithChildren, ErrorBoundaryState> {
  constructor(props: PropsWithChildren) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('Error caught by boundary:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return <ErrorFallback error={this.state.error} />;
    }

    return this.props.children;
  }
}
```

### Loading States
```typescript
interface LoadingState {
  isLoading: boolean;
  error: Error | null;
  data: T | null;
}

const useAsyncData = <T>(asyncFn: () => Promise<T>) => {
  const [state, setState] = useState<LoadingState<T>>({
    isLoading: true,
    error: null,
    data: null,
  });

  useEffect(() => {
    const fetchData = async () => {
      try {
        setState(prev => ({ ...prev, isLoading: true }));
        const data = await asyncFn();
        setState({ isLoading: false, error: null, data });
      } catch (error) {
        setState({ isLoading: false, error: error as Error, data: null });
      }
    };

    fetchData();
  }, [asyncFn]);

  return state;
};
```

### Data Validation
```typescript
import { z } from 'zod';

const ProductSchema = z.object({
  id: z.number(),
  name: z.string().min(1),
  price: z.number().positive(),
  category: z.string(),
  description: z.string(),
});

const validateProduct = (data: unknown): Product => {
  return ProductSchema.parse(data);
};
```

This API and data layer documentation provides a comprehensive overview of the FreeBee application's data architecture, current mock data implementation, and future API integration patterns. The system is designed to be scalable, maintainable, and easily adaptable to real backend services.
