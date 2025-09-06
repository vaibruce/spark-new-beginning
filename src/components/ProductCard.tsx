import { Star, Sparkles, Gift, Users, Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "@/context/CartContext";
import { useAuth } from "@/context/AuthContext";
import { useWishlist } from "@/context/WishlistContext";
import { cn } from "@/lib/utils";

type Product = {
  id: number;
  name: string;
  image: string;
  category: string;
  creditCost: number;
  rating: number;
  reviewsCount: number;
  description: string;
  stock: number;
};

interface ProductCardProps {
  product: Product;
  showClaimButton?: boolean;
  showWishlistButton?: boolean;
}

const ProductCard = ({ product, showClaimButton = true, showWishlistButton = true }: ProductCardProps) => {
  const { cartItems } = useCart();
  const { user, isLoggedIn, openAuthDialog } = useAuth();
  const { addToWishlist, removeFromWishlist, isProductInWishlist } = useWishlist();
  const navigate = useNavigate();

  const isOutOfStock = product.stock <= 0;
  const isAlreadyClaimed = user?.claimedProductIds.includes(product.id);
  const inWishlist = isProductInWishlist(product.id);

  let buttonText = "Claim Freebie";
  let buttonDisabled = false;

  if (isOutOfStock) {
    buttonText = "Out of Stock";
    buttonDisabled = true;
  } else if (isAlreadyClaimed) {
    buttonText = "Already claimed";
    buttonDisabled = true;
  }

  const handleClaim = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    if (!isLoggedIn) {
      openAuthDialog('login', `/checkout/${product.id}`);
      return;
    }

    if (!buttonDisabled) {
      navigate(`/checkout/${product.id}`);
    }
  };

  const handleWishlistToggle = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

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
    <Link to={`/products/${product.id}`} className="block h-full">
      <div className="product-card group h-full flex flex-col">
        <div className="aspect-square relative overflow-hidden rounded-t-xl">
          <img 
            src={product.image} 
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          />
          {showWishlistButton && (
            <Button
              size="icon"
              className={cn(
                "absolute top-3 right-3 h-9 w-9 rounded-full bg-white/80 backdrop-blur-sm text-muted-foreground hover:bg-white transition-all duration-300 scale-0 group-hover:scale-100",
                inWishlist && "scale-100 text-red-500"
              )}
              onClick={handleWishlistToggle}
            >
              <Heart className={cn("w-5 h-5", inWishlist && "fill-current")} />
            </Button>
          )}
        </div>

        <div className="p-6 space-y-5 flex-grow flex flex-col">
          <span className="text-xs font-inter font-medium text-primary bg-primary/10 px-2 py-1 rounded-full self-start">
            {product.category}
          </span>

          <h3 className="font-poppins font-semibold text-lg h-14 line-clamp-2">
            {product.name}
          </h3>

          <p className="text-sm font-inter text-muted-foreground h-10 line-clamp-2">
            {product.description}
          </p>

          <div className="flex items-center justify-between text-sm mt-auto">
            <div className="flex items-center gap-1">
              <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
              <span className="font-semibold text-foreground">{product.rating}</span>
            </div>
            <div className="flex items-center gap-1 text-muted-foreground">
              <Users className="w-4 h-4" />
              <span>{product.reviewsCount.toLocaleString()} claimed</span>
            </div>
          </div>

          <div className="flex items-center justify-between pt-2 flex-wrap gap-2">
            <div className="flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-primary" />
              <span className="text-sm sm:text-base font-poppins font-bold text-primary">{product.creditCost}</span>
            </div>
            {showClaimButton && (
              <Button 
                tabIndex={-1} 
                className="btn-hero group text-sm px-4 py-2 sm:text-base sm:px-6 sm:py-3" 
                onClick={handleClaim}
                disabled={buttonDisabled}
              >
                <Gift className="w-4 h-4 mr-2 transition-transform duration-300 group-hover:-translate-y-0.5" />
                <span className="transition-transform duration-300 group-hover:-translate-y-0.5">{buttonText}</span>
              </Button>
            )}
          </div>
        </div>
      </div>
    </Link>
  );
};

export default ProductCard;