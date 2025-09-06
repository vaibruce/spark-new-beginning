import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { useCart } from "@/context/CartContext";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Trash2, ShoppingBag, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { toast } from "sonner";

const Cart = () => {
  const { cartItems, removeItem, clearCart, getTotalCredits } = useCart();

  const handleClearCart = () => {
    clearCart();
    toast.info("Cart cleared!", { duration: 2000 });
  };

  return (
    <div className="bg-gray-50 min-h-screen">
      <Header />
      <main className="container mx-auto px-6 py-12">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-5xl font-poppins font-bold text-foreground">Your Cart</h1>
            <p className="text-xl text-muted-foreground mt-4">Review your selected freebies before checkout.</p>
          </div>

          {cartItems.length === 0 ? (
            <Card className="p-8 text-center">
              <ShoppingBag className="w-20 h-20 text-muted-foreground mx-auto mb-6" />
              <h2 className="text-2xl font-poppins font-bold text-foreground mb-2">Your cart is empty!</h2>
              <p className="text-muted-foreground mb-6">Looks like you haven't added any freebies yet. Start exploring our amazing products!</p>
              <Button asChild size="lg" className="btn-hero">
                <Link to="/shop">
                  <ArrowRight className="w-5 h-5 mr-2" />
                  Start Shopping
                </Link>
              </Button>
            </Card>
          ) : (
            <div className="grid lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2 space-y-6">
                {cartItems.map(item => (
                  <Card key={item.id}>
                    <CardContent className="p-4 flex items-center gap-4">
                      <img src={item.image} alt={item.name} className="w-24 h-24 rounded-lg object-cover" />
                      <div className="flex-1">
                        <Link to={`/products/${item.id}`} className="font-poppins font-semibold text-lg hover:underline">
                          {item.name}
                        </Link>
                        <p className="text-muted-foreground text-sm">{item.creditCost.toLocaleString()} Credits</p>
                        <div className="flex items-center gap-2 mt-2">
                          <Button 
                            variant="ghost" 
                            size="icon" 
                            className="text-red-500 hover:text-red-600" 
                            onClick={() => removeItem(item.id)}
                          >
                            <Trash2 className="w-5 h-5" />
                          </Button>
                        </div>
                      </div>
                      <div className="font-poppins font-bold text-lg text-primary">
                        {(item.creditCost * item.quantity).toLocaleString()} Credits
                      </div>
                    </CardContent>
                  </Card>
                ))}
                <div className="flex justify-end">
                  <Button variant="outline" onClick={handleClearCart}>Clear Cart</Button>
                </div>
              </div>

              <div className="lg:col-span-1">
                <Card>
                  <CardHeader>
                    <CardTitle>Order Summary</CardTitle>
                    <CardDescription>Total credits required for your selected items.</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Table>
                      <TableBody>
                        <TableRow>
                          <TableCell className="font-semibold">Total Items</TableCell>
                          <TableCell className="text-right">{cartItems.reduce((sum, item) => sum + item.quantity, 0)}</TableCell>
                        </TableRow>
                        <TableRow>
                          <TableCell className="font-semibold">Shipping</TableCell>
                          <TableCell className="text-right text-primary">FREE</TableCell>
                        </TableRow>
                        <TableRow className="font-bold text-lg">
                          <TableCell>Grand Total</TableCell>
                          <TableCell className="text-right text-primary">{getTotalCredits().toLocaleString()} Credits</TableCell>
                        </TableRow>
                      </TableBody>
                    </Table>
                    <Button asChild className="w-full btn-hero mt-6" size="lg" disabled={cartItems.length === 0}>
                      <Link to="/checkout"> {/* Changed to /checkout */}
                        Proceed to Checkout
                        <ArrowRight className="w-5 h-5 ml-2" />
                      </Link>
                    </Button>
                  </CardContent>
                </Card>
              </div>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Cart;