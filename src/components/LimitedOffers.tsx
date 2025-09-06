import { Clock, Flame, Gift, ArrowRight, Sparkles, Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link, useNavigate } from "react-router-dom";
import { useWishlist } from "@/context/WishlistContext";
import { useAuth } from "@/context/AuthContext";
import { cn } from "@/lib/utils";
import { useQuery } from "@tanstack/react-query";
import { getProducts } from "@/services/api";
import { Skeleton } from "./ui/skeleton";

const LimitedOffers = () => {
  const { data: products, isLoading } = useQuery({
    queryKey: ['products'],
    queryFn: getProducts,
  });

  const offersToDisplay = products?.slice(0, 3) || [];
  const { addToWishlist, removeFromWishlist, isProductInWishlist } = useWishlist();
  const { user, isLoggedIn, openAuthDialog } = useAuth();
  const navigate = useNavigate();

  const handleWishlistToggle = (e: React.MouseEvent, productId: number) => {
    e.preventDefault();
    e.stopPropagation();

    if (!isLoggedIn) {
      openAuthDialog('login');
      return;
    }

    if (isProductInWishlist(productId)) {
      removeFromWishlist(productId);
    } else {
      addToWishlist(productId);
    }
  };

  return (
    <section className="py-20 bg-gradient-to-r from-primary/5 via-accent/20 to-primary-glow/10">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-gradient-to-r from-primary to-primary-glow text-white px-6 py-3 rounded-full font-poppins font-semibold mb-6">
            <Flame className="w-5 h-5" />
            Limited Time Only
          </div>
          <h2 className="text-4xl md:text-5xl font-poppins font-bold text-foreground mb-4">
            Limited Time Offers
          </h2>
          <p className="text-xl font-inter text-muted-foreground max-w-2xl mx-auto">
            Premium products available for a limited time at a great credit value!
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {isLoading
            ? Array.from({ length: 3 }).map((_, i) => (
                <CardSkeleton key={i} />
              ))
            : offersToDisplay.map((offer) => {
                const total = offer.totalStock || offer.reviewsCount + 500;
                const claimed = total - offer.stock;
                const progressPercentage = (claimed / total) * 100;
                
                let displayPercentage = Math.round(progressPercentage);
                if (displayPercentage === 100 && progressPercentage < 100) {
                  displayPercentage = 99;
                }

                const isUrgent = progressPercentage > 80;
                const inWishlist = isProductInWishlist(offer.id);

                const isOutOfStock = offer.stock <= 0;
                const isAlreadyClaimed = user?.claimedProductIds.includes(offer.id);

                let buttonText = "Claim Freebie";
                let buttonDisabled = false;

                if (isOutOfStock) {
                  buttonText = "Out of Stock";
                  buttonDisabled = true;
                } else if (isAlreadyClaimed) {
                  buttonText = "Already claimed";
                  buttonDisabled = true;
                }

                const handleClaimClick = (e: React.MouseEvent) => {
                  e.preventDefault();
                  e.stopPropagation();
              
                  if (!isLoggedIn) {
                    openAuthDialog('login', `/checkout/${offer.id}`);
                    return;
                  }
              
                  if (!buttonDisabled) {
                    navigate(`/checkout/${offer.id}`);
                  }
                };
                
                return (
                  <Link key={offer.id} to={`/products/${offer.id}`} className="block">
                    <div className="product-card bg-white relative overflow-hidden group h-full">
                      <div className="aspect-square relative overflow-hidden">
                        <img 
                          src={offer.image} 
                          alt={offer.name}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                        />
                        <Button
                          size="icon"
                          className={cn(
                            "absolute top-3 right-3 h-9 w-9 rounded-full bg-white/80 backdrop-blur-sm text-muted-foreground hover:bg-white transition-all duration-300 scale-0 group-hover:scale-100",
                            inWishlist && "scale-100 text-red-500"
                          )}
                          onClick={(e) => handleWishlistToggle(e, offer.id)}
                        >
                          <Heart className={cn("w-5 h-5", inWishlist && "fill-current")} />
                        </Button>
                      </div>

                      <div className="p-6 space-y-5">
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-inter font-medium text-primary bg-primary/10 px-2 py-1 rounded-full">
                            {offer.category}
                          </span>
                          <div className="flex items-center gap-1 text-xs text-red-500 font-medium">
                            <Clock className="w-3 h-3" />
                            2d 14h
                          </div>
                        </div>

                        <h3 className="font-poppins font-semibold text-lg h-14 line-clamp-2">
                          {offer.name}
                        </h3>

                        <div className="space-y-2">
                          <div className="flex items-center justify-between text-sm">
                            <span className="font-inter text-muted-foreground">
                              {claimed}/{total} claimed
                            </span>
                            <span className="font-inter font-medium text-foreground">
                              {displayPercentage}% claimed
                            </span>
                          </div>
                          <div className="w-full bg-gray-200 rounded-full h-2">
                            <div 
                              className={`h-2 rounded-full transition-all duration-300 ${
                                isUrgent ? 'bg-red-500' : 'bg-gradient-to-r from-primary to-primary-glow'
                              }`}
                              style={{ width: `${progressPercentage}%` }}
                            ></div>
                          </div>
                        </div>

                        <div className="flex items-center justify-between pt-2 flex-wrap gap-2">
                          <div className="flex items-center gap-2">
                            <Sparkles className="w-5 h-5 text-primary" />
                            <span className="text-sm sm:text-base font-poppins font-bold text-primary">{offer.creditCost}</span>
                          </div>
                          <Button 
                            tabIndex={-1} 
                            className="btn-hero group text-sm px-4 py-2 sm:text-base sm:px-6 sm:py-3"
                            onClick={handleClaimClick}
                            disabled={buttonDisabled}
                          >
                            <Gift className="w-4 h-4 mr-1 transition-transform duration-300 group-hover:-translate-y-0.5" />
                            <span className="transition-transform duration-300 group-hover:-translate-y-0.5">{buttonText}</span>
                          </Button>
                        </div>
                      </div>
                    </div>
                  </Link>
                );
              })}
        </div>

        {(products?.length || 0) > 3 && (
          <div className="text-center mt-12">
            <Link to="/limited-offers">
              <Button variant="outline" size="lg" className="border-2 border-primary/20 hover:border-primary hover:bg-primary/5">
                View All Limited Offers
              </Button>
            </Link>
          </div>
        )}
      </div>
    </section>
  );
};

const CardSkeleton = () => (
  <div className="bg-white rounded-xl overflow-hidden">
    <Skeleton className="aspect-square w-full" />
    <div className="p-6 space-y-4">
      <div className="flex justify-between">
        <Skeleton className="h-5 w-20" />
        <Skeleton className="h-5 w-16" />
      </div>
      <Skeleton className="h-6 w-3/4" />
      <Skeleton className="h-4 w-full" />
      <div className="flex justify-between items-center">
        <Skeleton className="h-6 w-24" />
        <Skeleton className="h-10 w-32" />
      </div>
    </div>
  </div>
);

export default LimitedOffers;