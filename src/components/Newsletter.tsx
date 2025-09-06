import { Mail, ArrowRight, Gift } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const Newsletter = () => {
  return (
    <section className="py-20 bg-gradient-to-r from-foreground via-gray-900 to-foreground text-white">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          {/* Icon */}
          <div className="mx-auto w-20 h-20 bg-gradient-to-r from-primary to-primary-glow rounded-full flex items-center justify-center shadow-xl">
            <Mail className="w-10 h-10 text-white" />
          </div>

          {/* Headline */}
          <div className="space-y-4">
            <h2 className="text-4xl md:text-5xl font-poppins font-bold">
              Stay Updated with Our Newsletter
            </h2>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Get notified about new product drops, exclusive offers, and early access to premium items.
            </p>
          </div>

          {/* Benefits */}
          <div className="grid md:grid-cols-3 gap-6 text-left">
            <div className="flex items-start gap-3">
              <Gift className="w-6 h-6 text-primary mt-1 flex-shrink-0" />
              <div>
                <h3 className="font-poppins font-semibold mb-2">Exclusive Products</h3>
                <p className="text-sm text-gray-300">Be the first to access limited edition items</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Mail className="w-6 h-6 text-primary mt-1 flex-shrink-0" />
              <div>
                <h3 className="font-poppins font-semibold mb-2">Weekly Updates</h3>
                <p className="text-sm text-gray-300">Never miss new products in your favorite categories</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <ArrowRight className="w-6 h-6 text-primary mt-1 flex-shrink-0" />
              <div>
                <h3 className="font-poppins font-semibold mb-2">Early Access</h3>
                <p className="text-sm text-gray-300">Get 24-hour early access to high-demand products</p>
              </div>
            </div>
          </div>

          {/* Newsletter Form */}
          <div className="max-w-lg mx-auto">
            <div className="flex gap-4">
              <Input 
                type="email" 
                placeholder="Enter your email address"
                className="flex-1 bg-white/10 border-white/20 text-white placeholder:text-gray-400 focus:border-primary focus:ring-primary"
              />
              <Button className="bg-gradient-to-r from-primary to-primary-glow hover:from-primary-glow hover:to-primary px-8 group">
                <span className="transition-transform duration-300 group-hover:-translate-y-0.5">Subscribe</span>
                <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
            </div>
            <p className="text-xs text-gray-400 mt-3">
              By subscribing, you agree to our Privacy Policy. Unsubscribe at any time.
            </p>
          </div>

          {/* Social Proof */}
          <div className="pt-8 border-t border-white/10">
            <p className="text-gray-300">
              Join <span className="font-poppins font-bold text-primary">25,000+</span> subscribers who never miss out
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Newsletter;