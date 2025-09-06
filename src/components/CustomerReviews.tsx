import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Star } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { getTestimonials } from "@/services/api";
import { Skeleton } from "./ui/skeleton";

const CustomerReviews = () => {
  const { data: testimonials, isLoading } = useQuery({
    queryKey: ['testimonials'],
    queryFn: getTestimonials,
  });

  return (
    <section id="reviews" className="py-20 bg-gray-50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-poppins font-bold text-foreground mb-4">
            Straight from the Source
          </h2>
          <p className="text-xl font-inter text-muted-foreground max-w-2xl mx-auto">
            Read what our community members are saying about their experience with FreeBee.
          </p>
        </div>

        <div className="max-w-3xl mx-auto space-y-8">
          {isLoading
            ? Array.from({ length: 3 }).map((_, i) => (
                <Card key={i}>
                  <CardHeader className="flex flex-row items-center gap-4">
                    <Skeleton className="w-12 h-12 rounded-full" />
                    <div className="space-y-2">
                      <Skeleton className="h-4 w-24" />
                      <Skeleton className="h-3 w-16" />
                    </div>
                  </CardHeader>
                  <CardContent>
                    <Skeleton className="h-4 w-full" />
                    <Skeleton className="h-4 w-3/4 mt-2" />
                  </CardContent>
                </Card>
              ))
            : (testimonials || []).map((review) => (
                <Card key={review.id} className="bg-white">
                  <CardHeader className="flex flex-row items-center gap-4">
                    <Avatar className="w-12 h-12">
                      <AvatarFallback className="text-lg bg-primary/20 text-primary font-bold">{review.avatar}</AvatarFallback>
                    </Avatar>
                    <div>
                      <h3 className="font-poppins font-semibold text-foreground">{review.name}</h3>
                      <p className="text-sm text-muted-foreground">{review.role}</p>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center gap-1 mb-4">
                      {[...Array(review.rating)].map((_, i) => (
                        <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                      ))}
                    </div>
                    <p className="text-muted-foreground leading-relaxed">"{review.content}"</p>
                  </CardContent>
                </Card>
              ))}
        </div>
      </div>
    </section>
  );
};

export default CustomerReviews;