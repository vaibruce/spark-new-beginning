import { Sparkles, Gift } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/context/AuthContext";
import { useNavigate } from "react-router-dom";

const Hero = () => {
  const { isLoggedIn, openAuthDialog } = useAuth();
  const navigate = useNavigate();

  const handleGetStarted = () => {
    if (isLoggedIn) {
      navigate("/shop");
    } else {
      openAuthDialog('signup', '/shop');
    }
  };

  const handleScroll = () => {
    const section = document.getElementById('how-it-works');
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative min-h-[90vh] flex items-center justify-center bg-pattern overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-gradient-to-br from-white via-accent/30 to-primary/10"></div>
      
      {/* Floating Elements */}
      <div className="absolute top-20 left-10 w-20 h-20 bg-primary/20 rounded-full blur-xl animate-pulse"></div>
      <div className="absolute bottom-32 right-16 w-32 h-32 bg-primary-glow/30 rounded-full blur-2xl animate-pulse delay-700"></div>
      <div className="absolute top-1/3 right-1/4 w-16 h-16 bg-accent/40 rounded-full blur-lg animate-pulse delay-500"></div>

      <div className="container mx-auto px-6 text-center relative z-10">
        <div className="max-w-4xl mx-auto space-y-8">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-white/80 backdrop-blur-sm border border-primary/20 rounded-full px-6 py-3 text-sm font-inter font-medium text-foreground shadow-lg">
            <Sparkles className="w-4 h-4 text-primary" />
            Join 50K+ happy reviewers
          </div>

          {/* Headline */}
          <h1 className="text-5xl md:text-7xl font-poppins font-bold text-foreground leading-tight">
            Claim <span className="bg-gradient-to-r from-primary to-primary-glow bg-clip-text text-transparent">Free Products</span>
            <br />
            Share Your Thoughts
          </h1>

          {/* Subheadline */}
          <p className="text-xl md:text-2xl font-inter text-muted-foreground max-w-2xl mx-auto">
            Score freebies. Share your thoughts. Repeat. Get amazing products for free in exchange for honest reviews.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col gap-4 justify-center items-center pt-8">
            <Button className="btn-hero text-lg px-8 py-6 group" onClick={handleGetStarted}>
              <Gift className="w-5 h-5 mr-2 transition-transform duration-300 group-hover:-translate-y-0.5" />
              <span className="transition-transform duration-300 group-hover:-translate-y-0.5">Get Started now!</span>
            </Button>
            
            <Button 
              variant="outline" 
              size="lg" 
              className="text-lg px-8 py-6 border-2 border-primary/20 hover:border-primary hover:bg-primary/5"
              onClick={handleScroll}
            >
              How It Works
            </Button>
          </div>

          {/* Stats */}
          <div className="flex flex-col sm:flex-row gap-8 justify-center items-center pt-12">
            <div className="text-center">
              <div className="text-3xl font-poppins font-bold text-primary">50K+</div>
              <div className="text-sm font-inter text-muted-foreground">Happy Reviewers</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-poppins font-bold text-primary">500K+</div>
              <div className="text-sm font-inter text-muted-foreground">Products Claimed</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-poppins font-bold text-primary">95%</div>
              <div className="text-sm font-inter text-muted-foreground">Satisfaction Rate</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;