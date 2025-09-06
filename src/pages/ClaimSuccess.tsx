import { useLocation, Navigate, Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { CheckCircle, ShoppingBag, Package } from "lucide-react";
import { useAuth } from "@/context/AuthContext"; // Import useAuth
import { useCart } from "@/context/CartContext"; // Import useCart
import { useEffect } from "react"; // Import useEffect

const ClaimSuccess = () => {
  const location = useLocation();
  const { products } = location.state || {}; // Now expects 'products' array
  const { user, updateUser } = useAuth(); // Get user and updateUser from AuthContext
  const { clearCart } = useCart(); // Get clearCart from CartContext

  useEffect(() => {
    if (products && user) {
      const newClaimedProductIds = new Set(user.claimedProductIds);
      products.forEach((product: any) => {
        if (!newClaimedProductIds.has(product.id)) {
          newClaimedProductIds.add(product.id);
        }
      });
      updateUser({ claimedProductIds: Array.from(newClaimedProductIds) });
      // The cart is now cleared in OrderConfirmation.tsx, so no need to clear it here again.
      // clearCart(); 
    }
  }, [products, user, updateUser]); // Removed clearCart from dependency array as it's no longer called here.

  if (!products || products.length === 0) {
    // If no product data, redirect to home as this page shouldn't be accessed directly.
    return <Navigate to="/" />;
  }

  return (
    <div className="bg-gray-50 min-h-screen">
      <Header />
      <main className="container mx-auto px-6 py-20 flex items-center justify-center">
        <div className="max-w-2xl w-full text-center">
          <Card className="p-8 md:p-12 bg-white shadow-lg overflow-hidden">
            <div className="animate-fade-in-up">
              <div className="mx-auto w-24 h-24 bg-gradient-to-r from-primary to-primary-glow rounded-full flex items-center justify-center shadow-xl animate-confetti">
                <CheckCircle className="w-16 h-16 text-white" />
              </div>
              <h1 className="text-4xl md:text-5xl font-poppins font-bold text-foreground mt-8">
                Claim Successful!
              </h1>
              <p className="text-xl text-muted-foreground mt-4">
                Congratulations! You've successfully claimed the product{products.length > 1 ? "s" : ""} below.
              </p>
            </div>

            <CardContent className="mt-8 animate-fade-in-up" style={{ animationDelay: '200ms' }}>
              {products.map((product: any) => (
                <div key={product.id} className="flex flex-col sm:flex-row items-center gap-6 p-6 rounded-xl bg-gray-50 border mb-4 last:mb-0">
                  <img src={product.image} alt={product.name} className="w-24 h-24 rounded-lg object-cover" />
                  <div className="text-left flex-1">
                    <h2 className="text-xl font-poppins font-bold text-foreground">{product.name}</h2>
                    <p className="text-muted-foreground">{product.category}</p>
                    <p className="font-semibold text-primary mt-1">{product.creditCost.toLocaleString()} Credits</p>
                  </div>
                </div>
              ))}
            </CardContent>

            <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-up" style={{ animationDelay: '400ms' }}>
              <Button asChild size="lg" className="btn-hero">
                <Link to="/orders">
                  <Package className="w-5 h-5 mr-2" />
                  View My Orders
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link to="/shop">
                  <ShoppingBag className="w-5 h-5 mr-2" />
                  Continue Browsing
                </Link>
              </Button>
            </div>
          </Card>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default ClaimSuccess;