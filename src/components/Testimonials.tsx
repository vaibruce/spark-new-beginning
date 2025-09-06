import { Star, Quote, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { getTestimonials } from "@/services/api";
import { Skeleton } from "./ui/skeleton";

const Testimonials = () => {
  const { data: allTestimonials, isLoading } = useQuery({
    queryKey: ['testimonials'],
    queryFn: getTestimonials,
  });

  const testimonials = allTestimonials?.slice(0, 3) || [];

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-poppins font-bold text-foreground mb-4">
            What Our Reviewers Say
          </h2>
          <p className="text-xl font-inter text-muted-foreground max-w-2xl mx-auto">
            Join thousands of happy reviewers who love FreeBee
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {isLoading
            ? Array.from({ length: 3 }).map((_, i) => (
                <div key={i} className="card-glass p-8 space-y-6 flex flex-col">
                  <Skeleton className="w-12 h-12 rounded-full" />
                  <div className="flex items-center gap-1">
                    <Skeleton className="w-24 h-5" />
                  </div>
                  <div className="space-y-2 flex-grow">
                    <Skeleton className="h-4 w-full" />
                    <Skeleton className="h-4 w-full" />
                    <Skeleton className="h-4 w-2/3" />
                  </div>
                  <div className="flex items-center gap-4 mt-auto">
                    <Skeleton className="w-12 h-12 rounded-full" />
                    <div className="space-y-2">
                      <Skeleton className="h-4 w-24" />
                      <Skeleton className="h-3 w-32" />
                    </div>
                  </div>
                </div>
              ))
            : testimonials.map((testimonial) => (
                <div key={testimonial.id} className="card-glass p-8 space-y-6 hover-glow flex flex-col">
                  <div className="w-12 h-12 bg-gradient-to-r from-primary to-primary-glow rounded-full flex items-center justify-center">
                    <Quote className="w-6 h-6 text-white" />
                  </div>
                  <div className="flex items-center gap-1">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <p className="font-inter text-muted-foreground leading-relaxed flex-grow">
                    "{testimonial.content}"
                  </p>
                  <div className="flex items-center gap-4 mt-auto">
                    <div className="w-12 h-12 bg-gradient-to-r from-primary to-primary-glow rounded-full flex items-center justify-center">
                      <span className="font-poppins font-bold text-white">
                        {testimonial.avatar}
                      </span>
                    </div>
                    <div>
                      <h4 className="font-poppins font-semibold text-foreground">
                        {testimonial.name}
                      </h4>
                      <p className="text-sm font-inter text-muted-foreground">
                        {testimonial.role} • {testimonial.productsReviewed} products reviewed
                      </p>
                    </div>
                  </div>
                </div>
              ))}
        </div>

        <div className="text-center mt-12">
          <Button asChild variant="outline" size="lg">
            <Link to="/about#reviews">
              See All Reviews <ArrowRight className="w-4 h-4 ml-2" />
            </Link>
          </Button>
        </div>

        <div className="text-center mt-16 p-8 bg-gradient-to-r from-accent/20 to-primary/10 rounded-2xl">
          <div className="flex items-center justify-center gap-2 mb-4">
            <div className="flex items-center gap-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-6 h-6 fill-yellow-400 text-yellow-400" />
              ))}
            </div>
            <span className="text-2xl font-poppins font-bold text-foreground">4.9/5</span>
          </div>
          <h3 className="font-poppins font-bold text-xl text-foreground mb-2">
            Trusted by 50,000+ Reviewers
          </h3>
          <p className="font-inter text-muted-foreground">
            Based on 125,000+ verified reviews from our community
          </p>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;