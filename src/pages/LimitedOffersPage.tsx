import { useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Clock, Flame, Gift, Sparkles, Search, Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { products } from "@/data/mock";
import { Input } from "@/components/ui/input";
import { useWishlist } from "@/context/WishlistContext";
import { useAuth } from "@/context/AuthContext";
import { cn } from "@/lib/utils";

const LimitedOffersPage = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const { addToWishlist, removeFromWishlist, isProductInWishlist } = useWishlist();
  const { isLoggedIn, openAuthDialog } = useAuth();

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

  const filteredOffers = products.filter(offer =>
    offer.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="bg-gradient-to-r from-primary/5 via-accent/20 to-primary-glow/10 min-h-screen">
      <Header />
      <main className="container mx-auto px-6 py-12">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-gradient-to-r from-primary to-primary-glow text-white px-6 py-3 rounded-full font-poppins font-semibold mb-6">
            <Flame className="w-5 h-5" />
            Limited Time Only
          </div>
          <h1 className="text-5xl font-poppins font-bold text-foreground">Limited Time Offers</h1>
          <p className="text-xl text-muted-foreground mt-4 max-w-2xl mx-auto">
            Premium products available for a limited time at a great credit value!
          </p>
        </div>

        <div className="max-w-xl mx-auto mb-12">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <Input
              type="text"
              placeholder="Search for limited offers..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-6 text-lg rounded-full bg-white/80"
            />
          </div>
        </div>

        {filteredOffers.length > 0 ? (
          <div className="grid sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredOffers.map((offer) => {
              const total = offer.totalStock || offer.reviewsCount + 500;
              const claimed = total - offer.stock;
              const progressPercentage = (claimed / total) * 100;

              let displayPercentage = Math.round(progressPercentage);
              if (displayPercentage === 100 && progressPercentage < 100) {
                displayPercentage = 99;
              }

              const isUrgent = progressPercentage > 80;
              const inWishlist = isProductInWishlist(offer.id);
              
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
                    <div className="p-6 space-y-4">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-inter font-medium text-primary bg-primary/10 px-2 py-1 rounded-full">
                          {offer.category}
                        </span>
                        <div className="flex items-center gap-1 text-xs text-red-500 font-medium">
                          <Clock className="w-3 h-3" />
                          2d 14h
                        </div>
                      </div>
                      <h3 className="font-poppins font-semibold text-lg text-foreground">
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
                      <div className="flex items-center justify-between pt-2">
                        <div className="flex items-center gap-2">
                          <Sparkles className="w-5 h-5 text-primary" />
                          <span className="text-base font-poppins font-bold text-primary">{offer.creditCost}</span>
                        </div>
                        <Button tabIndex={-1} className="btn-hero group">
                          <Gift className="w-4 h-4 mr-1 transition-transform duration-300 group-hover:-translate-y-0.5" />
                          <span className="transition-transform duration-300 group-hover:-translate-y-0.5">Claim Freebie</span>
                        </Button>
                      </div>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        ) : (
          <div className="text-center py-16 border-2 border-dashed rounded-lg bg-white/20">
            <h3 className="text-2xl font-poppins font-bold text-foreground">No Offers Found</h3>
            <p className="text-muted-foreground mt-2">Try adjusting your search term.</p>
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
};

export default LimitedOffersPage;