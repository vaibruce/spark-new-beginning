import { useParams, Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Star, CheckCircle, Gift, Sparkles, ChevronRight, Users, Info, Heart } from "lucide-react";
import NotFound from "./NotFound";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useCart } from "@/context/CartContext";
import { useAuth } from "@/context/AuthContext";
import { useWishlist } from "@/context/WishlistContext";
import { cn } from "@/lib/utils";
import { useQuery } from "@tanstack/react-query";
import { getProductById, getBrandById } from "@/services/api";
import { Skeleton } from "@/components/ui/skeleton";

const ProductDetail = () => {
  const { productId } = useParams<{ productId: string }>();
  
  const { data: product, isLoading: isLoadingProduct, isError: isProductError } = useQuery({
    queryKey: ['product', Number(productId)],
    queryFn: () => getProductById(Number(productId)),
    enabled: !!productId,
  });

  const { data: brand, isLoading: isLoadingBrand } = useQuery({
    queryKey: ['brand', product?.brandId],
    queryFn: () => getBrandById(product!.brandId),
    enabled: !!product?.brandId,
  });

  const { addItem, cartItems } = useCart();
  const { user, isLoggedIn, openAuthDialog } = useAuth();
  const { addToWishlist, removeFromWishlist, isProductInWishlist } = useWishlist();

  if (isLoadingProduct) {
    return <ProductDetailSkeleton />;
  }

  if (isProductError || !product) {
    return <NotFound />;
  }

  const inWishlist = isProductInWishlist(product.id);
  const isOutOfStock = product.stock <= 0;
  const isAlreadyClaimed = user?.claimedProductIds.includes(product.id);
  const isInCart = cartItems.some(item => item.id === product.id);

  let buttonText = "Claim Freebie";
  let buttonDisabled = false;

  if (isOutOfStock) {
    buttonText = "Out of Stock";
    buttonDisabled = true;
  } else if (isAlreadyClaimed) {
    buttonText = "Already claimed";
    buttonDisabled = true;
  } else if (isInCart) {
    buttonText = "In Cart";
    buttonDisabled = true;
  }

  const handleAddToCart = () => {
    if (!isLoggedIn) {
      openAuthDialog('login', `/products/${product.id}`);
      return;
    }
    if (!buttonDisabled) {
      addItem(product);
    }
  };

  const handleWishlistToggle = () => {
    if (!isLoggedIn) {
      openAuthDialog('login');
      return;
    }
    if (inWishlist) {
      removeFromWishlist(product.id);
    } else {
      addToWishlist(product.id);
    }
  };

  return (
    <div className="bg-white min-h-screen">
      <Header />
      <main className="container mx-auto px-6 py-12">
        <div className="flex items-center text-sm text-muted-foreground mb-8">
          <Link to="/" className="hover:text-primary">Home</Link>
          <ChevronRight className="w-4 h-4 mx-1" />
          <Link to="/shop" className="hover:text-primary">Shop</Link>
          <ChevronRight className="w-4 h-4 mx-1" />
          <span className="font-medium text-foreground">{product.name}</span>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          <div>
            <div className="aspect-square rounded-xl overflow-hidden border">
              <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
            </div>
          </div>

          <div className="space-y-6">
            {isLoadingBrand ? <Skeleton className="h-12 w-48" /> : brand && (
              <Link to={`/brands/${brand.id}`} className="flex items-center gap-3 group w-fit">
                <img src={brand.logo} alt={brand.name} className="w-12 h-12 rounded-full bg-gray-100 p-1" />
                <div>
                  <p className="font-semibold text-lg text-foreground group-hover:text-primary transition-colors">{brand.name}</p>
                  <Badge variant="secondary">{product.category}</Badge>
                </div>
              </Link>
            )}

            <h1 className="text-4xl font-poppins font-bold text-foreground">{product.name}</h1>
            
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-1">
                <Star className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                <span className="font-bold text-foreground">{product.rating}</span>
                <span className="text-sm text-muted-foreground">(Aggregate Rating)</span>
              </div>
              <div className="flex items-center gap-1">
                <Users className="w-5 h-5 text-primary" />
                <span className="font-bold text-foreground">{product.reviewsCount.toLocaleString()}</span>
                <span className="text-sm text-muted-foreground">Claimed</span>
              </div>
            </div>

            <p className="text-muted-foreground text-lg leading-relaxed">{product.description}</p>

            <div className="bg-primary/5 p-6 rounded-xl border border-primary/10">
              <div className="flex items-center justify-between flex-wrap gap-4">
                <div className="flex items-center gap-3">
                  <Sparkles className="w-8 h-8 text-primary" />
                  <div>
                    <p className="text-sm text-muted-foreground">Claim for</p>
                    <p className="text-2xl font-poppins font-bold text-primary">{product.creditCost} Credits</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Button size="lg" variant="outline" className="h-12" onClick={handleWishlistToggle}>
                    <Heart className={cn("w-5 h-5 mr-2", inWishlist && "fill-current text-red-500")} />
                    {inWishlist ? "In Wishlist" : "Add to Wishlist"}
                  </Button>
                  <Button size="lg" className="btn-hero group h-12" onClick={handleAddToCart} disabled={buttonDisabled}>
                    <Gift className="w-5 h-5 mr-2 transition-transform duration-300 group-hover:-translate-y-0.5" />
                    <span className="transition-transform duration-300 group-hover:-translate-y-0.5">{buttonText}</span>
                  </Button>
                </div>
              </div>
            </div>

            <div>
              <h3 className="font-poppins font-semibold text-foreground mb-3">Key Features:</h3>
              <ul className="space-y-2">
                {product.details.map((detail, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
                    <span className="text-muted-foreground">{detail}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {product.longDescription && (
            <section className="mt-16">
                <Card className="bg-gray-50/50">
                    <CardHeader><CardTitle>From the Brand</CardTitle></CardHeader>
                    <CardContent><div className="prose prose-lg max-w-none" dangerouslySetInnerHTML={{ __html: product.longDescription }} /></CardContent>
                </Card>
            </section>
        )}

        {brand && (
          <section className="mt-16">
            <Card className="bg-gray-50/50">
              <CardHeader><CardTitle className="flex items-center gap-3"><Info className="w-6 h-6 text-primary" />About {brand.name}</CardTitle></CardHeader>
              <CardContent className="space-y-4">
                <p className="text-muted-foreground leading-relaxed">{brand.about}</p>
                <div className="flex flex-wrap gap-2">
                  <h4 className="font-semibold text-foreground w-full mb-1">Specialties:</h4>
                  {brand.specialties.map(spec => (<Badge key={spec} variant="secondary" className="text-sm font-medium">{spec}</Badge>))}
                </div>
                <Button asChild variant="link" className="p-0 h-auto"><Link to={`/brands/${brand.id}`}>View all products from {brand.name} <ChevronRight className="w-4 h-4 ml-1" /></Link></Button>
              </CardContent>
            </Card>
          </section>
        )}
      </main>
      <Footer />
    </div>
  );
};

const ProductDetailSkeleton = () => (
  <div className="bg-white min-h-screen">
    <Header />
    <main className="container mx-auto px-6 py-12">
      <Skeleton className="h-5 w-64 mb-8" />
      <div className="grid lg:grid-cols-2 gap-12">
        <Skeleton className="aspect-square rounded-xl" />
        <div className="space-y-6">
          <div className="flex items-center gap-3">
            <Skeleton className="w-12 h-12 rounded-full" />
            <div className="space-y-2">
              <Skeleton className="h-5 w-32" />
              <Skeleton className="h-4 w-20" />
            </div>
          </div>
          <Skeleton className="h-10 w-full" />
          <Skeleton className="h-8 w-3/4" />
          <div className="flex items-center gap-4">
            <Skeleton className="h-6 w-40" />
            <Skeleton className="h-6 w-40" />
          </div>
          <Skeleton className="h-20 w-full" />
          <Skeleton className="h-24 w-full rounded-xl" />
          <div className="space-y-3">
            <Skeleton className="h-5 w-32" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-5/6" />
          </div>
        </div>
      </div>
    </main>
    <Footer />
  </div>
);

export default ProductDetail;