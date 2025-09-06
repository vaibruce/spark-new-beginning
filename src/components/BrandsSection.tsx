import { Link } from "react-router-dom";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useQuery } from "@tanstack/react-query";
import { getBrands } from "@/services/api";
import { Skeleton } from "./ui/skeleton";

const BrandsSection = () => {
  const { data: brands, isLoading } = useQuery({
    queryKey: ['brands'],
    queryFn: getBrands,
  });

  const brandsToDisplay = brands?.slice(0, 4) || [];

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-poppins font-bold text-foreground mb-4">
            Shop by Brand
          </h2>
          <p className="text-xl font-inter text-muted-foreground max-w-2xl mx-auto">
            Discover products from your favorite brands and explore new ones.
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {isLoading
            ? Array.from({ length: 4 }).map((_, i) => (
                <Card key={i} className="p-6 flex flex-col items-center">
                  <Skeleton className="w-24 h-24 rounded-full mb-4" />
                  <Skeleton className="h-6 w-32 mb-2" />
                  <Skeleton className="h-4 w-full mb-1" />
                  <Skeleton className="h-4 w-full mb-4" />
                  <Skeleton className="h-5 w-28" />
                </Card>
              ))
            : brandsToDisplay.map((brand) => (
                <Link key={brand.id} to={`/brands/${brand.id}`} className="block">
                  <Card className="overflow-hidden group transition-all hover:shadow-lg hover:border-primary/20 bg-white h-full">
                    <CardContent className="p-6 text-center flex flex-col items-center">
                      <img src={brand.logo} alt={`${brand.name} logo`} className="w-24 h-24 mb-4 bg-gray-100 rounded-full p-4" />
                      <h3 className="text-xl font-poppins font-semibold text-foreground">{brand.name}</h3>
                      <p className="text-muted-foreground mt-2 mb-4 flex-grow text-sm h-20 line-clamp-4">{brand.description}</p>
                      <div className="text-primary hover:text-primary/80 transition-colors flex items-center gap-1 font-medium text-sm">
                        View Products <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              ))}
        </div>

        {(brands?.length || 0) > 4 && (
          <div className="text-center mt-12">
            <Link to="/brands">
              <Button variant="outline" size="lg" className="border-2 border-primary/20 hover:border-primary hover:bg-primary/5">
                View All Brands
              </Button>
            </Link>
          </div>
        )}
      </div>
    </section>
  );
};

export default BrandsSection;