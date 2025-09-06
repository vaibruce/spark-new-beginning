import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import Shop from "./pages/Shop";
import Brands from "./pages/Brands";
import Community from "./pages/Community";
import About from "./pages/About";
import Help from "./pages/Help";
import BrandDetail from "./pages/BrandDetail";
import ProductDetail from "./pages/ProductDetail";
import AllProducts from "./pages/AllProducts";
import LimitedOffersPage from "./pages/LimitedOffersPage";
import ScrollToTop from "./components/ScrollToTop";
import { AuthProvider } from "./context/AuthContext";
import { CartProvider } from "./context/CartContext";
import { WishlistProvider } from "./context/WishlistContext";
import Profile from "./pages/Profile";
import Settings from "./pages/Settings";
import Checkout from "./pages/Checkout";
import Orders from "./pages/Orders";
import SubmitReview from "./pages/SubmitReview";
import ReviewPolicy from "./pages/ReviewPolicy";
import OrderConfirmation from "./pages/OrderConfirmation";
import ClaimSuccess from "./pages/ClaimSuccess";
import Blog from "./pages/Blog";
import BlogDetail from "./pages/BlogDetail";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import TermsOfService from "./pages/TermsOfService";
import CookiePolicy from "./pages/CookiePolicy";
import CategoryProducts from "./pages/CategoryProducts";
import Cart from "./pages/Cart";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <AuthProvider>
        <CartProvider>
          <WishlistProvider>
            <BrowserRouter>
              <ScrollToTop />
              <Routes>
                <Route path="/" element={<Index />} />
                <Route path="/shop" element={<Shop />} />
                <Route path="/shop/category/:categoryName" element={<CategoryProducts />} />
                <Route path="/products" element={<AllProducts />} />
                <Route path="/limited-offers" element={<LimitedOffersPage />} />
                <Route path="/brands" element={<Brands />} />
                <Route path="/brands/:brandId" element={<BrandDetail />} />
                <Route path="/products/:productId" element={<ProductDetail />} />
                <Route path="/community" element={<Community />} />
                <Route path="/about" element={<About />} />
                <Route path="/help" element={<Help />} />
                <Route path="/blog" element={<Blog />} />
                <Route path="/blog/:slug" element={<BlogDetail />} />
                <Route path="/profile" element={<Profile />} />
                <Route path="/settings" element={<Settings />} />
                <Route path="/checkout" element={<Checkout />} />
                <Route path="/checkout/:productId" element={<Checkout />} />
                <Route path="/confirm-order" element={<OrderConfirmation />} />
                <Route path="/claim-successful" element={<ClaimSuccess />} />
                <Route path="/orders" element={<Orders />} />
                <Route path="/submit-review/:orderId" element={<SubmitReview />} />
                <Route path="/review-policy" element={<ReviewPolicy />} />
                <Route path="/privacy-policy" element={<PrivacyPolicy />} />
                <Route path="/terms-of-service" element={<TermsOfService />} />
                <Route path="/cookie-policy" element={<CookiePolicy />} />
                <Route path="/cart" element={<Cart />} />
                {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
                <Route path="*" element={<NotFound />} />
              </Routes>
            </BrowserRouter>
          </WishlistProvider>
        </CartProvider>
      </AuthProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;