import { Star, Clock, Users, Sparkles, Gift } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";
import { useQuery } from "@tanstack/react-query";
import { getProducts } from "@/services/api";
import { Skeleton } from "./ui/skeleton";

const MostClaimed = () => {
  const { data: allProducts, isLoading } = useQuery({
    queryKey: ['products'],
    queryFn: getProducts,
  });

  const productsToDisplay = allProducts?.slice(0, 3) || [];
  const { user, isLoggedIn, openAuthDialog } = useAuth();
  const navigate = useNavigate();

  return (
    <section id="claimed" className="py-20 bg-gradient-to-br from-accent/30 to-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-poppins font-bold text-foreground mb-4">
            Most Claimed Items
          </h2>
          <p className="text-xl font-inter text-muted-foreground max-w-2xl mx-auto">
            Join thousands who've already claimed these amazing products
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {isLoading
            ? Array.from({ length: 3 }).map((_, i) => <CardSkeleton key={i} />)
            : productsToDisplay.map((product) => {
                const isOutOfStock = product.stock <= 0;
                const isAlreadyClaimed = user?.claimedProductIds.includes(product.id);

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
                    openAuthDialog('login', `/checkout/${product.id}`);
                    return;
                  }
              
                  if (!buttonDisabled) {
                    navigate(`/checkout/${product.id}`);
                  }
                };

                return (
                  <Link key={product.id} to={`/products/${product.id}`} className="block">
                    <div className="product-card group h-full">
                      <div className="aspect-square relative overflow-hidden rounded-t-xl">
                        <img 
                          src={product.image} 
                          alt={product.name}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                        />
                      </div>
                      <div className="p-6 space-y-5">
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-inter font-medium text-primary bg-primary/10 px-2 py-1 rounded-full">
                            {product.category}
                          </span>
                          <div className="flex items-center gap-1 text-xs text-muted-foreground">
                            <Clock className="w-3 h-3" />
                            2 days left
                          </div>
                        </div>
                        <h3 className="font-poppins font-semibold text-lg h-14 line-clamp-2">
                          {product.name}
                        </h3>
                        <p className="text-sm font-inter text-muted-foreground h-10 line-clamp-2">
                          {product.description}
                        </p>
                        <div className="flex items-center justify-between text-sm">
                          <div className="flex items-center gap-1">
                            <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                            <span className="font-inter font-medium">{product.rating}</span>
                          </div>
                          <div className="flex items-center gap-1 text-xs text-muted-foreground">
                            <Users className="w-3 h-3" />
                            {product.reviewsCount.toLocaleString()} claimed
                          </div>
                        </div>
                        <div className="flex items-center justify-between pt-2 flex-wrap gap-2">
                          <div className="flex items-center gap-2">
                            <Sparkles className="w-5 h-5 text-primary" />
                            <span className="text-sm sm:text-base font-poppins font-bold text-primary">{product.creditCost}</span>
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

        {(allProducts?.length || 0) > 3 && (
          <div className="text-center mt-12">
            <Link to="/products">
              <Button variant="outline" size="lg" className="border-2 border-primary/20 hover:border-primary hover:bg-primary/5">
                View All Products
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
      <Skeleton className="h-4 w-2/3" />
      <div className="flex justify-between items-center">
        <Skeleton className="h-6 w-24" />
        <Skeleton className="h-10 w-32" />
      </div>
    </div>
  </div>
);

export default MostClaimed;