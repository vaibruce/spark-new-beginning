import { Search, ShoppingBag, MessageSquare, Gift } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";

const HowItWorks = () => {
  const { isLoggedIn, openAuthDialog } = useAuth();
  const navigate = useNavigate();

  const handleGetStarted = () => {
    if (isLoggedIn) {
      navigate("/shop");
    } else {
      openAuthDialog('signup');
    }
  };

  const steps = [
    {
      id: 1,
      icon: Search,
      title: "Browse & Discover",
      description: "Explore thousands of free products across all categories. Find items you're genuinely interested in."
    },
    {
      id: 2,
      icon: ShoppingBag,
      title: "Claim Your Product",
      description: "Select the products you want and claim them instantly. No payment required - they're completely free!"
    },
    {
      id: 3,
      icon: MessageSquare,
      title: "Share Your Experience",
      description: "Use the product for a few days, then write an honest review sharing your thoughts and experience."
    },
    {
      id: 4,
      icon: Gift,
      title: "Keep It Forever",
      description: "The product is yours to keep! Plus, unlock access to even more premium items."
    }
  ];

  return (
    <section id="how-it-works" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-poppins font-bold text-foreground mb-4">
            How FreeBee Works
          </h2>
          <p className="text-xl font-inter text-muted-foreground max-w-2xl mx-auto">
            Getting free products is easier than you think. Here's how it works:
          </p>
        </div>

        <div className="grid md:grid-cols-4 gap-8">
          {steps.map((step, index) => {
            const IconComponent = step.icon;
            return (
              <div key={step.id} className="relative">
                {/* Connection Line */}
                {index < steps.length - 1 && (
                  <div className="hidden md:block absolute top-12 left-full w-full h-px bg-gradient-to-r from-primary/50 to-transparent z-0" />
                )}
                
                <div className="relative z-10 text-center space-y-6">
                  {/* Step Number & Icon */}
                  <div className="relative mx-auto w-24 h-24 bg-gradient-to-r from-primary to-primary-glow rounded-full flex items-center justify-center shadow-lg hover-glow">
                    <IconComponent className="w-10 h-10 text-white" />
                    <div className="absolute -top-2 -right-2 w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-md">
                      <span className="font-poppins font-bold text-sm text-primary">{step.id}</span>
                    </div>
                  </div>

                  {/* Content */}
                  <div>
                    <h3 className="font-poppins font-semibold text-xl text-foreground mb-3">
                      {step.title}
                    </h3>
                    <p className="font-inter text-muted-foreground">
                      {step.description}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Call to Action */}
        <div className="text-center mt-16 p-8 bg-gradient-to-r from-accent/20 to-primary/10 rounded-2xl">
          <h3 className="font-poppins font-bold text-2xl text-foreground mb-4">
            Ready to Start Claiming?
          </h3>
          <p className="font-inter text-muted-foreground mb-6">
            Join thousands of happy reviewers and get your first free product today.
          </p>
          <Button className="btn-hero group flex items-center justify-center mx-auto" onClick={handleGetStarted}>
            <Gift className="w-5 h-5 mr-2 transition-transform duration-300 group-hover:-translate-y-0.5" />
            <span className="transition-transform duration-300 group-hover:-translate-y-0.5">Get Started Now</span>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;