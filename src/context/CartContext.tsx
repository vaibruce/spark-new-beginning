import { createContext, useState, useContext, ReactNode, useEffect } from 'react';
import { toast } from 'sonner';

interface CartItem {
  id: number;
  name: string;
  image: string;
  creditCost: number;
  quantity: number;
}

interface CartContextType {
  cartItems: CartItem[];
  addItem: (product: Omit<CartItem, 'quantity'>) => void;
  removeItem: (productId: number) => void;
  clearCart: () => void;
  getTotalCredits: () => number;
  getTotalItems: () => number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider = ({ children }: { children: ReactNode }) => {
  const [cartItems, setCartItems] = useState<CartItem[]>(() => {
    // Initialize cart from localStorage if available
    if (typeof window !== 'undefined') {
      const savedCart = localStorage.getItem('freebee_cart');
      return savedCart ? JSON.parse(savedCart) : [];
    }
    return [];
  });

  // Save cart to localStorage whenever it changes
  useEffect(() => {
    if (typeof window !== 'undefined') {
      localStorage.setItem('freebee_cart', JSON.stringify(cartItems));
    }
  }, [cartItems]);

  const addItem = (product: Omit<CartItem, 'quantity'>) => {
    setCartItems(prevItems => {
      const existingItem = prevItems.find(item => item.id === product.id);
      if (existingItem) {
        toast.info(`${product.name} is already in your cart.`, { duration: 2000 });
        return prevItems;
      } else {
        const newItems = [...prevItems, { ...product, quantity: 1 }];
        toast.success(`${product.name} added to cart!`, { duration: 2000 });
        return newItems;
      }
    });
  };

  const removeItem = (productId: number) => {
    setCartItems(prevItems => {
      const removedItem = prevItems.find(item => item.id === productId);
      if (removedItem) {
        toast.info(`${removedItem.name} removed from cart.`, { duration: 2000 });
      }
      return prevItems.filter(item => item.id !== productId);
    });
  };

  const clearCart = () => {
    setCartItems([]);
  };

  const getTotalCredits = () => {
    return cartItems.reduce((total, item) => total + item.creditCost * item.quantity, 0);
  };

  const getTotalItems = () => {
    return cartItems.reduce((total, item) => total + item.quantity, 0);
  };

  return (
    <CartContext.Provider value={{ cartItems, addItem, removeItem, clearCart, getTotalCredits, getTotalItems }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};