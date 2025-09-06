import { useLocation, useNavigate, Link, Navigate } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { useAuth } from "@/context/AuthContext";
import { ArrowLeft, CheckCircle, CreditCard, MessageSquare, Truck, FileText, Camera, Share2 } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { toast } from "sonner";

const reviewMethodIcons = {
    "text-review": { icon: FileText, label: "Text Review" },
    "media-review": { icon: Camera, label: "Image/Video Review" },
    "social-review": { icon: Share2, label: "Social Media Post" },
};

const OrderConfirmation = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, isLoggedIn, updateUser } = useAuth();
  const { clearCart } = useCart();
  
  const { products, address, reviewMethod } = location.state || {}; // Now expects 'products' array

  if (!isLoggedIn || !user) {
    return <Navigate to="/" />;
  }

  if (!products || products.length === 0 || !address || !reviewMethod) {
    // If essential data is missing, redirect back to the cart or shop
    return <Navigate to="/cart" />;
  }

  const handleConfirmClaim = () => {
    // In a real app, you'd call an API here to process the order.
    // For now, we update user credits, mark products as claimed, and clear the cart.
    const totalCreditsRequired = products.reduce((sum: number, item: any) => sum + item.creditCost * (item.quantity || 1), 0);
    updateUser({ 
      credits: user.credits - totalCreditsRequired,
      claimedProductIds: [...user.claimedProductIds, ...products.map((p: any) => p.id)]
    });
    clearCart(); // Clear the cart after successful claim
    toast.success("Claim successful!");
    navigate("/claim-successful", {
      state: { products }, // Pass all products to success page
    });
  };

  const totalCreditsRequired = products.reduce((sum: number, item: any) => sum + item.creditCost * (item.quantity || 1), 0);
  const remainingCredits = user.credits - totalCreditsRequired;
  const ReviewIcon = reviewMethodIcons[reviewMethod as keyof typeof reviewMethodIcons]?.icon || MessageSquare;
  const reviewLabel = reviewMethodIcons[reviewMethod as keyof typeof reviewMethodIcons]?.label || "Review";

  return (
    <div className="bg-gray-50 min-h-screen">
      <Header />
      <main className="container mx-auto px-6 py-12">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-5xl font-poppins font-bold text-foreground">Confirm Your Claim</h1>
            <p className="text-xl text-muted-foreground mt-4">Please review the details below before confirming.</p>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Final Summary</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Product Summary */}
              {products.map((product: any) => (
                <div key={product.id} className="flex items-start gap-4">
                  <img src={product.image} alt={product.name} className="w-24 h-24 rounded-lg object-cover" />
                  <div className="flex-1">
                    <h3 className="font-poppins font-semibold text-lg">{product.name}</h3>
                    <p className="text-sm text-muted-foreground">{product.category}</p>
                  </div>
                  <div className="font-poppins font-bold text-base text-primary">
                    {(product.creditCost * (product.quantity || 1)).toLocaleString()} Credits
                  </div>
                </div>
              ))}
              <Separator />

              {/* Shipping & Review Details */}
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-semibold flex items-center gap-2 mb-2"><Truck className="w-5 h-5 text-primary" /> Shipping To</h4>
                  <p className="text-sm text-muted-foreground">{address.name}</p>
                  <p className="text-sm text-muted-foreground">{address.address1}</p>
                  {address.address2 && <p className="text-sm text-muted-foreground">{address.address2}</p>}
                  <p className="text-sm text-muted-foreground">{address.cityStateZip}</p>
                </div>
                <div>
                  <h4 className="font-semibold flex items-center gap-2 mb-2"><ReviewIcon className="w-5 h-5 text-primary" /> Review Method</h4>
                  <p className="text-sm text-muted-foreground">{reviewLabel}</p>
                </div>
              </div>
              <Separator />

              {/* Credit Summary */}
              <div>
                <h4 className="font-semibold flex items-center gap-2 mb-4"><CreditCard className="w-5 h-5 text-primary" /> Credit Summary</h4>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Current balance</span>
                    <span>{user.credits.toLocaleString()} Credits</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Total item cost</span>
                    <span className="text-red-500">- {totalCreditsRequired.toLocaleString()} Credits</span>
                  </div>
                  <Separator className="my-2" />
                  <div className="flex justify-between font-bold text-base">
                    <span className="text-foreground">Remaining balance</span>
                    <span className={remainingCredits < 0 ? "text-red-500" : "text-primary"}>
                      {remainingCredits.toLocaleString()} Credits
                    </span>
                  </div>
                </div>
              </div>
              <Separator />

              {/* Action Buttons */}
              <div className="flex flex-col gap-4 pt-4">
                <Button 
                  onClick={handleConfirmClaim} 
                  className="w-full btn-hero" 
                  size="lg"
                  disabled={remainingCredits < 0}
                >
                  <CheckCircle className="w-5 h-5 mr-2" />
                  Confirm & Claim Product{products.length > 1 ? "s" : ""}
                </Button>
                <Link to="/checkout" className="w-full">
                  <Button variant="outline" className="w-full">
                    <ArrowLeft className="w-4 h-4 mr-2" />
                    Back to Checkout
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default OrderConfirmation;