import { useState } from "react";
import { Menu, X, Sparkles, Star, ShoppingBag, Heart, LogOut, User as UserIcon, Settings as SettingsIcon, Package, ShoppingCart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link, useNavigate } from "react-router-dom"; // Import useNavigate
import AuthDialog from "./AuthDialog";
import { useAuth } from "@/context/AuthContext";
import { useCart } from "@/context/CartContext"; // Import useCart
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { isLoggedIn, logout, user, isAuthDialogOpen, openAuthDialog, closeAuthDialog, authView } = useAuth();
  const { getTotalItems } = useCart(); // Use getTotalItems from cart context
  const navigate = useNavigate(); // Initialize useNavigate here

  const closeMenu = () => setIsMenuOpen(false);

  const handleNavClick = () => {
    window.scrollTo(0, 0);
    closeMenu();
  };

  const handleOpenAuthDialog = (view: "login" | "signup") => {
    openAuthDialog(view, '/');
    closeMenu();
  };

  const handleLogout = () => {
    logout();
    closeMenu();
    navigate("/"); // Redirect to homepage after logout
  };

  const navLinks = [
    { href: "/shop", label: "Shop" },
    { href: "/brands", label: "Brands" },
    { href: "/community", label: "Community" },
    { href: "/blog", label: "Blog" },
    { href: "/about", label: "About" },
    { href: "/help", label: "Help" },
  ];

  const cartItemCount = getTotalItems(); // Get total items in cart

  return (
    <>
      <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-gray-100">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link to="/" onClick={handleNavClick} className="flex items-center space-x-2 cursor-pointer">
              <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-primary" />
              </div>
              <h1 className="text-2xl font-poppins font-bold text-foreground">FreeBee</h1>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-8">
              {navLinks.map((link) => (
                <Link key={link.href} to={link.href} onClick={() => window.scrollTo(0, 0)} className="text-foreground hover:text-primary transition-colors font-inter font-medium">
                  {link.label}
                </Link>
              ))}
            </nav>

            {/* Desktop Actions */}
            <div className="hidden md:flex items-center space-x-2">
              {isLoggedIn && user ? (
                <>
                  <Button variant="ghost" className="text-accent-foreground bg-primary/10 hover:bg-primary/20 rounded-full font-medium cursor-default">
                    <Star className="w-4 h-4 mr-2" />
                    {user.credits.toLocaleString()} Credits
                  </Button>
                  <Link to="/cart" onClick={handleNavClick} className="relative">
                    <Button variant="ghost" size="icon" className="rounded-full">
                      <ShoppingCart className="w-5 h-5" />
                    </Button>
                    {cartItemCount > 0 && (
                      <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                        {cartItemCount}
                      </span>
                    )}
                  </Link>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" className="relative h-10 w-10 rounded-full">
                        <Avatar className="h-10 w-10 avatar-interactive">
                          <AvatarImage src={`https://api.dicebear.com/8.x/lorelei/svg?seed=${user.avatar}`} alt={user.name} />
                          <AvatarFallback>{user.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                        </Avatar>
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent className="w-56" align="end" forceMount>
                      <DropdownMenuLabel className="font-normal">
                        <div className="flex flex-col space-y-1">
                          <p className="text-sm font-medium leading-none">{user.name}</p>
                          <p className="text-xs leading-none text-muted-foreground">
                            {user.email}
                          </p>
                        </div>
                      </DropdownMenuLabel>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem asChild>
                        <Link to="/profile" className="cursor-pointer">
                          <UserIcon className="mr-2 h-4 w-4" />
                          <span>Profile</span>
                        </Link>
                      </DropdownMenuItem>
                      <DropdownMenuItem asChild>
                        <Link to="/orders" className="cursor-pointer">
                          <Package className="mr-2 h-4 w-4" />
                          <span>My Orders</span>
                        </Link>
                      </DropdownMenuItem>
                      <DropdownMenuItem asChild>
                        <Link to="/settings" className="cursor-pointer">
                          <SettingsIcon className="mr-2 h-4 w-4" />
                          <span>Settings</span>
                        </Link>
                      </DropdownMenuItem>
                      <DropdownMenuItem asChild>
                        <Link to="/profile?tab=wishlist" className="cursor-pointer">
                          <Heart className="mr-2 h-4 w-4" />
                          <span>Wishlist</span>
                        </Link>
                      </DropdownMenuItem>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem onClick={handleLogout} className="cursor-pointer">
                        <LogOut className="mr-2 h-4 w-4" />
                        <span>Log out</span>
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </>
              ) : (
                <>
                  <Button variant="outline" className="rounded-full font-medium" onClick={() => handleOpenAuthDialog('login')}>
                    Log in
                  </Button>
                  <Button className="btn-hero group px-6 py-2" onClick={() => handleOpenAuthDialog('signup')}>
                    <ShoppingBag className="w-4 h-4 mr-2 transition-transform duration-300 group-hover:-translate-y-0.5" />
                    <span className="transition-transform duration-300 group-hover:-translate-y-0.5">Start Claiming</span>
                  </Button>
                </>
              )}
            </div>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden p-2"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu Panel */}
        <div
          className={`absolute top-full left-0 w-full bg-white shadow-xl overflow-hidden transition-all duration-300 ease-in-out md:hidden ${
            isMenuOpen
              ? "opacity-100 translate-y-0"
              : "opacity-0 -translate-y-5 pointer-events-none"
          }`}
        >
          <div className="flex flex-col">
            <nav className="flex flex-col space-y-1 p-6">
              {navLinks.map((link, index) => (
                <Link
                  key={link.href}
                  to={link.href}
                  onClick={handleNavClick}
                  className={`text-foreground hover:text-primary font-inter text-lg py-2 transition-all duration-300 ${
                    isMenuOpen ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3'
                  }`}
                  style={{ transitionDelay: isMenuOpen ? `${index * 50}ms` : '0ms' }}
                >
                  {link.label}
                </Link>
              ))}
            </nav>
            <div className="mt-auto p-6 border-t">
              <div className="flex flex-col space-y-4">
                {isLoggedIn && user ? (
                  <>
                    <Link to="/profile" onClick={handleNavClick}>
                      <Button
                        variant="ghost"
                        size="lg"
                        className="w-full justify-start text-lg rounded-full"
                      >
                        <UserIcon className="w-5 h-5 mr-3" />
                        Profile
                      </Button>
                    </Link>
                    <Link to="/orders" onClick={handleNavClick}>
                      <Button
                        variant="ghost"
                        size="lg"
                        className="w-full justify-start text-lg rounded-full"
                      >
                        <Package className="w-5 h-5 mr-3" />
                        My Orders
                      </Button>
                    </Link>
                    <Link to="/settings" onClick={handleNavClick}>
                      <Button
                        variant="ghost"
                        size="lg"
                        className="w-full justify-start text-lg rounded-full"
                      >
                        <SettingsIcon className="w-5 h-5 mr-3" />
                        Settings
                      </Button>
                    </Link>
                    <Link to="/cart" onClick={handleNavClick}>
                      <Button
                        variant="ghost"
                        size="lg"
                        className="w-full justify-start text-lg rounded-full relative"
                      >
                        <ShoppingCart className="w-5 h-5 mr-3" />
                        Cart
                        {cartItemCount > 0 && (
                          <span className="absolute right-4 top-1/2 -translate-y-1/2 bg-red-500 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                            {cartItemCount}
                          </span>
                        )}
                      </Button>
                    </Link>
                    <div className="flex items-center justify-between text-lg rounded-full px-4 py-2">
                      <div className="flex items-center text-accent-foreground">
                        <Star className="w-5 h-5 mr-3" />
                        <span>Credits</span>
                      </div>
                      <span className="font-bold text-accent-foreground">{user.credits.toLocaleString()}</span>
                    </div>
                    <Button
                      variant="outline"
                      size="lg"
                      onClick={handleLogout}
                      className="justify-center text-lg py-3 rounded-full"
                    >
                      <LogOut className="w-5 h-5 mr-3" />
                      Log out
                    </Button>
                  </>
                ) : (
                  <>
                    <Button
                      variant="outline"
                      size="lg"
                      onClick={() => handleOpenAuthDialog('login')}
                      className="justify-center text-lg py-3 rounded-full"
                    >
                      Log in
                    </Button>
                    <Button
                      onClick={() => handleOpenAuthDialog('signup')}
                      size="lg"
                      className="btn-hero group justify-center text-lg py-3"
                    >
                      <ShoppingBag className="w-5 h-5 mr-3 transition-transform duration-300 group-hover:-translate-y-0.5" />
                      <span className="transition-transform duration-300 group-hover:-translate-y-0.5">Start Claiming</span>
                    </Button>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </header>
      <AuthDialog
        open={isAuthDialogOpen}
        onOpenChange={(open) => !open && closeAuthDialog()}
        initialView={authView}
      />
    </>
  );
};

export default Header;