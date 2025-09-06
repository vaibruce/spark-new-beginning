import { createContext, useState, useContext, ReactNode } from 'react';
import { AddressFormValues } from '@/components/AddressForm'; // Import the type

// Define a user type
interface User {
  name: string;
  username: string;
  email: string;
  avatar: string; // This is the SEED for the avatar
  credits: number;
  address: AddressFormValues | null;
  claimedProductIds: number[];
  following: string[]; // Array of usernames being followed
  followingBrands: string[]; // Array of brand IDs
}

interface AuthContextType {
  isLoggedIn: boolean;
  user: User | null;
  login: () => void;
  logout: () => void;
  updateUser: (updatedFields: Partial<User>) => void;
  isAuthDialogOpen: boolean;
  authView: "login" | "signup";
  openAuthDialog: (view: "login" | "signup", redirectPath?: string) => void;
  closeAuthDialog: () => void;
  redirectPath: string;
  toggleFollow: (username: string) => void;
  isFollowing: (username: string) => boolean;
  toggleBrandFollow: (brandId: string) => void;
  isFollowingBrand: (brandId: string) => boolean;
}

// Mock user data for demonstration
const mockUser: User = {
  name: "Alex Doe",
  username: "alexdoe",
  email: "alex.doe@example.com",
  avatar: "alexdoe", // Using username as the initial seed.
  credits: 2500,
  address: {
    name: "Alex Doe",
    phone: "5551234567",
    address1: "123 Main St",
    address2: "Apt 4B",
    cityStateZip: "San Francisco, CA 94105",
  },
  claimedProductIds: [1, 4],
  following: ['mike_p'], // Mock following one user
  followingBrands: ['technova', 'aurabeauty'], // Mock following brands
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(mockUser);
  const [isAuthDialogOpen, setIsAuthDialogOpen] = useState(false);
  const [authView, setAuthView] = useState<"login" | "signup">("login");
  const [redirectPath, setRedirectPath] = useState<string>("/");

  const closeAuthDialog = () => {
    setIsAuthDialogOpen(false);
  };

  const login = () => {
    setUser(mockUser);
    closeAuthDialog();
  };
  
  const logout = () => {
    setUser(null);
  };

  const updateUser = (updatedFields: Partial<User>) => {
    setUser(prevUser => {
      if (!prevUser) return null;
      return { ...prevUser, ...updatedFields };
    });
  };

  const openAuthDialog = (view: "login" | "signup", path: string = "/") => {
    setAuthView(view);
    setRedirectPath(path);
    setIsAuthDialogOpen(true);
  };

  const toggleFollow = (username: string) => {
    setUser(prevUser => {
      if (!prevUser) return null;
      const isCurrentlyFollowing = prevUser.following.includes(username);
      const newFollowing = isCurrentlyFollowing
        ? prevUser.following.filter(u => u !== username)
        : [...prevUser.following, username];
      return { ...prevUser, following: newFollowing };
    });
  };

  const isFollowing = (username: string) => {
    return user?.following.includes(username) || false;
  };

  const toggleBrandFollow = (brandId: string) => {
    setUser(prevUser => {
      if (!prevUser) return null;
      const isCurrentlyFollowing = prevUser.followingBrands.includes(brandId);
      const newFollowingBrands = isCurrentlyFollowing
        ? prevUser.followingBrands.filter(id => id !== brandId)
        : [...prevUser.followingBrands, brandId];
      return { ...prevUser, followingBrands: newFollowingBrands };
    });
  };

  const isFollowingBrand = (brandId: string) => {
    return user?.followingBrands.includes(brandId) || false;
  };

  const isLoggedIn = !!user;

  return (
    <AuthContext.Provider value={{ isLoggedIn, user, login, logout, updateUser, isAuthDialogOpen, authView, openAuthDialog, closeAuthDialog, redirectPath, toggleFollow, isFollowing, toggleBrandFollow, isFollowingBrand }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};