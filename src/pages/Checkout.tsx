import { useState, useEffect } from "react";
import { useParams, useNavigate, Link, useLocation } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { products } from "@/data/mock"; // Still needed for product details if direct checkout is used
import { useAuth } from "@/context/AuthContext";
import { useCart } from "@/context/CartContext"; // Import useCart
import { ArrowLeft, CheckCircle, CreditCard, MessageSquare, FileText, Camera, Share2, Truck, PlusCircle } from "lucide-react";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import AddAddressDialog from "@/components/AddAddressDialog";
import { AddressFormValues } from "@/components/AddressForm";
import { Badge } from "@/components/ui/badge";
import NotFound from "./NotFound";

const Checkout = () => {
  const { productId } = useParams<{ productId: string }>(); // Keep for potential direct product checkout
  const navigate = useNavigate();
  const location = useLocation();
  const { user, isLoggedIn, openAuthDialog, updateUser } = useAuth();
  const { cartItems, getTotalCredits, clearCart } = useCart(); // Use cart context

  const [agreedToPolicy, setAgreedToPolicy] = useState(false);
  const [isAddressDialogOpen, setIsAddressDialogOpen] = useState(false);
  const [selectedAddressId, setSelectedAddressId] = useState(user?.address ? "default" : ""); // 'default' for user.address

  // Determine which products to display: single product if productId is in URL, otherwise all cart items
  const productsToCheckout = productId ? products.filter(p => p.id === Number(productId)) : cartItems;

  // If no products to checkout (e.g., empty cart and no productId), redirect to shop
  useEffect(() => {
    if (productsToCheckout.length === 0 && !productId) {
      navigate("/shop");
    }
  }, [productsToCheckout, productId, navigate]);

  useEffect(() => {
    if (!isLoggedIn) {
      openAuthDialog('login', location.pathname);
    }
  }, [isLoggedIn, openAuthDialog, location.pathname]);

  // Mock addresses for selection, including the user's default address
  const getShippingAddresses = () => {
    const addresses = [];
    if (user?.address) {
      addresses.push({
        id: "default",
        name: user.address.name,
        address: `${user.address.address1}${user.address.address2 ? `, ${user.address.address2}` : ''}, ${user.address.cityStateZip}`,
        isDefault: true,
        fullAddress: user.address // Store full object for passing
      });
    }
    // Add other mock addresses if needed, ensuring unique IDs
    // For simplicity, we'll just use the user's default for now.
    return addresses;
  };

  const shippingAddresses = getShippingAddresses();

  const [reviewMethod, setReviewMethod] = useState("text-review");

  const handleProceedToConfirmation = () => {
    const selectedAddress = shippingAddresses.find(a => a.id === selectedAddressId)?.fullAddress || user?.address;
    
    if (!selectedAddress) {
        alert("Please select or add a shipping address.");
        return;
    }

    navigate(`/confirm-order`, { // Navigate to a generic confirmation page
      state: {
        products: productsToCheckout, // Pass all products
        address: selectedAddress,
        reviewMethod: reviewMethod,
      },
    });
  };

  const handleAddNewAddress = (values: AddressFormValues) => {
    // For this simplified flow, adding a new address replaces the default one
    updateUser({ address: values });
    setSelectedAddressId("default"); // Select the newly added/updated default address
  };

  const totalCreditsRequired = productsToCheckout.reduce((sum, item) => sum + item.creditCost * (item.quantity || 1), 0);
  const remainingCredits = (user?.credits || 0) - totalCreditsRequired;

  if (!isLoggedIn || !user) {
    return (
      <div className="bg-gray-50 min-h-screen flex flex-col">
        <Header />
        <main className="flex-grow container mx-auto px-6 py-12 flex items-center justify-center">
            <div className="text-center space-y-4">
                <p className="text-2xl font-poppins font-bold text-foreground">Authentication Required</p>
                <p className="text-muted-foreground">Please log in or create an account to continue.</p>
            </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <>
      <div className="bg-gray-50 min-h-screen">
        <Header />
        <main className="container mx-auto px-6 py-12">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-12">
              <h1 className="text-5xl font-poppins font-bold text-foreground">Checkout</h1>
              <p className="text-xl text-muted-foreground mt-4">You're just one step away from claiming your freebie{productsToCheckout.length > 1 ? "s" : ""}.</p>
            </div>

            <div className="grid lg:grid-cols-2 gap-x-12 gap-y-6">
              {/* Order Summary */}
              <Card>
                <CardHeader>
                  <CardTitle>Order Summary</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {productsToCheckout.map(item => (
                    <div key={item.id} className="flex items-start gap-4">
                      <img src={item.image} alt={item.name} className="w-20 h-20 rounded-lg object-cover" />
                      <div className="flex-1">
                        <h3 className="font-poppins font-semibold">{item.name}</h3>
                        <p className="text-sm text-muted-foreground">{item.category}</p>
                      </div>
                      <div className="font-poppins font-bold text-base text-primary">
                        {(item.creditCost * (item.quantity || 1)).toLocaleString()} Credits
                      </div>
                    </div>
                  ))}
                  <Separator />
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Total Item Cost</span>
                    <span className="font-semibold">{totalCreditsRequired.toLocaleString()} Credits</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Shipping</span>
                    <span className="font-semibold text-primary">FREE</span>
                  </div>
                </CardContent>
              </Card>

              {/* Credit Summary */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2"><CreditCard className="w-5 h-5 text-primary" /> Credit Summary</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Current balance</span>
                    <span>{user.credits.toLocaleString()} Credits</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Total item cost</span>
                    <span className="text-red-500">- {totalCreditsRequired.toLocaleString()} Credits</span>
                  </div>
                  <Separator />
                  <div className="flex justify-between font-bold text-lg">
                    <span className="text-foreground">Remaining balance</span>
                    <span className={remainingCredits < 0 ? "text-red-500" : "text-primary"}>
                      {remainingCredits.toLocaleString()} Credits
                    </span>
                  </div>
                </CardContent>
              </Card>

              {/* Review Method */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2"><MessageSquare className="w-5 h-5 text-primary" /> Review Method</CardTitle>
                </CardHeader>
                <CardContent>
                  <RadioGroup value={reviewMethod} onValueChange={setReviewMethod} className="space-y-4">
                    <Label htmlFor="r1" className="flex flex-col p-4 border rounded-lg has-[:checked]:border-primary has-[:checked]:bg-primary/5 cursor-pointer transition-all">
                      <div className="flex items-center space-x-3">
                        <RadioGroupItem value="text-review" id="r1" />
                        <FileText className="w-5 h-5 text-muted-foreground" />
                        <span className="font-semibold">Text Review</span>
                      </div>
                      <p className="text-sm text-muted-foreground pl-8 mt-1">Submit your review directly on the FreeBee platform.</p>
                    </Label>
                    <Label htmlFor="r2" className="flex flex-col p-4 border rounded-lg has-[:checked]:border-primary has-[:checked]:bg-primary/5 cursor-pointer transition-all">
                      <div className="flex items-center space-x-3">
                        <RadioGroupItem value="media-review" id="r2" />
                        <Camera className="w-5 h-5 text-muted-foreground" />
                        <span className="font-semibold">Image/Video Review</span>
                      </div>
                      <p className="text-sm text-muted-foreground pl-8 mt-1">Upload photos or a video of the product.</p>
                    </Label>
                    <Label htmlFor="r3" className="flex flex-col p-4 border rounded-lg has-[:checked]:border-primary has-[:checked]:bg-primary/5 cursor-pointer transition-all">
                      <div className="flex items-center space-x-3">
                        <RadioGroupItem value="social-review" id="r3" />
                        <Share2 className="w-5 h-5 text-muted-foreground" />
                        <span className="font-semibold">Social Media Post</span>
                      </div>
                      <p className="text-sm text-muted-foreground pl-8 mt-1">Share your review on TikTok, Instagram, or YouTube.</p>
                    </Label>
                  </RadioGroup>
                </CardContent>
                <CardFooter>
                  <div className="flex items-start space-x-3">
                    <Checkbox 
                      id="terms" 
                      checked={agreedToPolicy}
                      onCheckedChange={(checked) => setAgreedToPolicy(checked as boolean)}
                    />
                    <div className="grid gap-1.5 leading-none">
                      <label
                        htmlFor="terms"
                        className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                      >
                        I agree to the <Link to="/review-policy" target="_blank" className="underline text-primary hover:text-primary/80">Review Policy</Link>.
                      </label>
                      <p className="text-sm text-muted-foreground">
                        You must submit a review within 30 days of receiving the product.
                      </p>
                    </div>
                  </div>
                </CardFooter>
              </Card>

              {/* Shipping and Actions */}
              <div className="space-y-6">
                <Card>
                  <CardHeader>
                      <CardTitle className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                              <Truck className="w-5 h-5 text-primary" /> Shipping Address
                          </div>
                          <Button variant="outline" size="sm" onClick={() => setIsAddressDialogOpen(true)}>
                              <PlusCircle className="w-4 h-4 mr-2" /> Add New
                          </Button>
                      </CardTitle>
                  </CardHeader>
                  <CardContent>
                      <div className="max-h-[280px] overflow-y-auto pr-2 space-y-4">
                        <RadioGroup value={selectedAddressId} onValueChange={setSelectedAddressId} className="space-y-4">
                            {shippingAddresses.map(addr => (
                                <Label key={addr.id} htmlFor={addr.id} className="flex flex-col p-4 border rounded-lg has-[:checked]:border-primary has-[:checked]:bg-primary/5 cursor-pointer transition-all">
                                    <div className="flex items-center space-x-3">
                                        <RadioGroupItem value={addr.id} id={addr.id} />
                                        <div className="flex-1">
                                            <div className="flex justify-between items-center">
                                                <span className="font-semibold">{addr.name}</span>
                                                {addr.isDefault && <Badge variant="secondary">Default</Badge>}
                                            </div>
                                            <p className="text-sm text-muted-foreground mt-1">{addr.address}</p>
                                        </div>
                                    </div>
                                </Label>
                            ))}
                            {shippingAddresses.length === 0 && (
                                <p className="text-muted-foreground text-center py-4">No addresses found. Please add one.</p>
                            )}
                        </RadioGroup>
                      </div>
                  </CardContent>
                </Card>
                <Card>
                  <CardFooter className="flex flex-col items-start gap-4 pt-6">
                      {remainingCredits < 0 ? (
                        <Button disabled className="w-full" size="lg">
                          Not Enough Credits
                        </Button>
                      ) : (
                        <Button 
                          onClick={handleProceedToConfirmation} 
                          className="w-full btn-hero" 
                          size="lg"
                          disabled={!agreedToPolicy || !selectedAddressId || productsToCheckout.length === 0}
                        >
                          <CheckCircle className="w-5 h-5 mr-2" />
                          Proceed to Confirmation
                        </Button>
                      )}
                      <Link to="/cart" className="w-full">
                        <Button variant="outline" className="w-full">
                          <ArrowLeft className="w-4 h-4 mr-2" />
                          Back to Cart
                        </Button>
                      </Link>
                  </CardFooter>
                </Card>
              </div>
            </div>
          </div>
        </main>
        <Footer />
      </div>
      <AddAddressDialog 
        open={isAddressDialogOpen} 
        onOpenChange={setIsAddressDialogOpen}
        onSave={handleAddNewAddress}
      />
    </>
  );
};

export default Checkout;