import { Facebook, Twitter, Instagram, Youtube, Mail, Phone, MapPin } from "lucide-react";
import { Link, useLocation } from "react-router-dom"; // Import useLocation

const Footer = () => {
  const location = useLocation();

  // Function to handle scrolling to a section on the current page
  const handleScrollToSection = (e: React.MouseEvent, sectionId: string) => {
    // Only prevent default and manually scroll if already on the home page
    if (location.pathname === '/') {
      e.preventDefault();
      const element = document.getElementById(sectionId);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        // Optionally update the URL hash without a full page reload
        window.history.pushState(null, '', `/#${sectionId}`);
      }
    }
    // If not on the home page, let the Link component handle navigation
    // The ScrollToTop component will then handle the scroll on the new page load.
  };

  // Function to handle scrolling to top for category links and other general navigation links
  const handleScrollToTop = () => {
    window.scrollTo(0, 0);
  };

  return (
    <footer className="bg-foreground text-white">
      <div className="container mx-auto px-6 py-16">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="space-y-6">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-r from-primary to-primary-glow rounded-lg flex items-center justify-center">
                <span className="text-white font-poppins font-bold text-lg">F</span>
              </div>
              <h3 className="text-2xl font-poppins font-bold">FreeBee</h3>
            </div>
            <p className="font-inter text-gray-300 leading-relaxed">
              The world's largest platform for claiming free products in exchange for honest reviews. Join our community of verified reviewers today.
            </p>
            <div className="flex items-center space-x-4">
              <a href="#" className="w-10 h-10 bg-white/10 hover:bg-primary/20 rounded-lg flex items-center justify-center transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-white/10 hover:bg-primary/20 rounded-lg flex items-center justify-center transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-white/10 hover:bg-primary/20 rounded-lg flex items-center justify-center transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-white/10 hover:bg-primary/20 rounded-lg flex items-center justify-center transition-colors">
                <Youtube className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-6">
            <h4 className="font-poppins font-semibold text-lg">Quick Links</h4>
            <ul className="space-y-3">
              <li>
                <Link 
                  to="/#how-it-works" 
                  onClick={(e) => handleScrollToSection(e, 'how-it-works')} 
                  className="font-inter text-gray-300 hover:text-primary transition-colors"
                >
                  How It Works
                </Link>
              </li>
              <li><Link to="/products" onClick={handleScrollToTop} className="font-inter text-gray-300 hover:text-primary transition-colors">Browse Products</Link></li>
              <li><Link to="/profile" onClick={handleScrollToTop} className="font-inter text-gray-300 hover:text-primary transition-colors">Become a Reviewer</Link></li>
              <li><Link to="/blog" onClick={handleScrollToTop} className="font-inter text-gray-300 hover:text-primary transition-colors">Blog</Link></li>
            </ul>
          </div>

          {/* Categories */}
          <div className="space-y-6">
            <h4 className="font-poppins font-semibold text-lg">Categories</h4>
            <ul className="space-y-3">
              <li><Link to="/products?category=Electronics" onClick={handleScrollToTop} className="font-inter text-gray-300 hover:text-primary transition-colors">Electronics</Link></li>
              <li><Link to="/products?category=Skincare" onClick={handleScrollToTop} className="font-inter text-gray-300 hover:text-primary transition-colors">Skincare</Link></li>
              <li><Link to="/products?category=Home" onClick={handleScrollToTop} className="font-inter text-gray-300 hover:text-primary transition-colors">Home</Link></li>
              <li><Link to="/products?category=Fitness" onClick={handleScrollToTop} className="font-inter text-gray-300 hover:text-primary transition-colors">Fitness</Link></li>
              <li><Link to="/products?category=Fashion" onClick={handleScrollToTop} className="font-inter text-gray-300 hover:text-primary transition-colors">Fashion</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div className="space-y-6">
            <h4 className="font-poppins font-semibold text-lg">Contact Us</h4>
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-primary flex-shrink-0" />
                <a href="mailto:hello@freebee.com" className="font-inter text-gray-300 hover:text-primary transition-colors">hello@freebee.com</a>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="w-5 h-5 text-primary flex-shrink-0" />
                <a href="tel:+15551234567" className="font-inter text-gray-300 hover:text-primary transition-colors">+1 (555) 123-4567</a>
              </div>
              <div className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-primary flex-shrink-0 mt-1" />
                <span className="font-inter text-gray-300">123 FreeBee Street<br />San Francisco, CA 94105</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-white/10 mt-12 pt-8">
          <div className="flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0">
            <p className="font-inter text-gray-300 text-sm">
              © 2024 FreeBee. All rights reserved.
            </p>
            <div className="flex items-center space-x-6">
              <Link to="/privacy-policy" onClick={handleScrollToTop} className="font-inter text-gray-300 hover:text-primary text-sm transition-colors">Privacy Policy</Link>
              <Link to="/terms-of-service" onClick={handleScrollToTop} className="font-inter text-gray-300 hover:text-primary text-sm transition-colors">Terms of Service</Link>
              <Link to="/cookie-policy" onClick={handleScrollToTop} className="font-inter text-gray-300 hover:text-primary text-sm transition-colors">Cookie Policy</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;