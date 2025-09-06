import { createContext, useState, useContext, ReactNode, useEffect } from 'react';
import { toast } from 'sonner';

interface WishlistContextType {
  wishlist: number[]; // Array of product IDs
  addToWishlist: (productId: number) => void;
  removeFromWishlist: (productId: number) => void;
  isProductInWishlist: (productId: number) => boolean;
}

const WishlistContext = createContext<WishlistContextType | undefined>(undefined);

export const WishlistProvider = ({ children }: { children: ReactNode }) => {
  const [wishlist, setWishlist] = useState<number[]>(() => {
    if (typeof window !== 'undefined') {
      const savedWishlist = localStorage.getItem('freebee_wishlist');
      return savedWishlist ? JSON.parse(savedWishlist) : [];
    }
    return [];
  });

  useEffect(() => {
    if (typeof window !== 'undefined') {
      localStorage.setItem('freebee_wishlist', JSON.stringify(wishlist));
    }
  }, [wishlist]);

  const addToWishlist = (productId: number) => {
    setWishlist(prevWishlist => {
      if (prevWishlist.includes(productId)) {
        return prevWishlist; // Already in wishlist
      }
      toast.success("Added to wishlist!", { duration: 2000 });
      return [...prevWishlist, productId];
    });
  };

  const removeFromWishlist = (productId: number) => {
    setWishlist(prevWishlist => {
      if (!prevWishlist.includes(productId)) {
        return prevWishlist; // Not in wishlist
      }
      toast.info("Removed from wishlist.", { duration: 2000 });
      return prevWishlist.filter(id => id !== productId);
    });
  };

  const isProductInWishlist = (productId: number) => {
    return wishlist.includes(productId);
  };

  return (
    <WishlistContext.Provider value={{ wishlist, addToWishlist, removeFromWishlist, isProductInWishlist }}>
      {children}
    </WishlistContext.Provider>
  );
};

export const useWishlist = () => {
  const context = useContext(WishlistContext);
  if (context === undefined) {
    throw new Error('useWishlist must be used within a WishlistProvider');
  }
  return context;
};