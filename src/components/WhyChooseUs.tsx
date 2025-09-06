import { Shield, Zap, Heart, Award, Users, Sparkles } from "lucide-react";

const WhyChooseUs = () => {
  const reasons = [
    {
      icon: Shield,
      title: "100% Genuine Products",
      description: "All products are authentic and come directly from trusted brands and retailers."
    },
    {
      icon: Zap,
      title: "Instant Approval",
      description: "Get approved instantly and claim your products without any waiting period."
    },
    {
      icon: Heart,
      title: "No Hidden Costs",
      description: "Claim products using credits you earn from reviews. Shipping is always free, with no subscription fees."
    },
    {
      icon: Award,
      title: "Quality Guaranteed",
      description: "Every product goes through our quality check before being offered to reviewers."
    },
    {
      icon: Users,
      title: "Trusted Community",
      description: "Join over 50,000 verified reviewers who trust FreeBee for quality products."
    },
    {
      icon: Sparkles,
      title: "Exclusive Access",
      description: "Get early access to new products and limited edition items before anyone else."
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-accent/20 via-white to-primary/10">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-poppins font-bold text-foreground mb-4">
            Why Choose FreeBee?
          </h2>
          <p className="text-xl font-inter text-muted-foreground max-w-2xl mx-auto">
            We're not just another review platform. Here's what makes FreeBee special:
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {reasons.map((reason, index) => {
            const IconComponent = reason.icon;
            return (
              <div 
                key={index} 
                className="card-glass p-8 text-center space-y-4 hover-glow"
              >
                <div className="mx-auto w-16 h-16 bg-gradient-to-r from-primary to-primary-glow rounded-full flex items-center justify-center shadow-lg">
                  <IconComponent className="w-8 h-8 text-white" />
                </div>
                
                <h3 className="font-poppins font-semibold text-xl text-foreground">
                  {reason.title}
                </h3>
                
                <p className="font-inter text-muted-foreground">
                  {reason.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Stats Section */}
        <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div className="space-y-2">
            <div className="text-4xl font-poppins font-bold text-primary">50K+</div>
            <div className="text-sm font-inter text-muted-foreground">Active Reviewers</div>
          </div>
          <div className="space-y-2">
            <div className="text-4xl font-poppins font-bold text-primary">500K+</div>
            <div className="text-sm font-inter text-muted-foreground">Products Claimed</div>
          </div>
          <div className="space-y-2">
            <div className="text-4xl font-poppins font-bold text-primary">1M+</div>
            <div className="text-sm font-inter text-muted-foreground">Reviews Written</div>
          </div>
          <div className="space-y-2">
            <div className="text-4xl font-poppins font-bold text-primary">95%</div>
            <div className="text-sm font-inter text-muted-foreground">Satisfaction Rate</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;