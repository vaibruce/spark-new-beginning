import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { getBrands } from "@/services/api";
import { Skeleton } from "@/components/ui/skeleton";

const Brands = () => {
  const { data: brands, isLoading } = useQuery({
    queryKey: ['brands'],
    queryFn: getBrands,
  });

  return (
    <div className="bg-gray-50 min-h-screen">
      <Header />
      <main className="container mx-auto px-6 py-12">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-poppins font-bold text-foreground">Our Brands</h1>
          <p className="text-xl text-muted-foreground mt-4">We partner with the world's most innovative brands.</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {isLoading
            ? Array.from({ length: 6 }).map((_, i) => (
                <Card key={i} className="p-6 flex flex-col items-center">
                  <Skeleton className="w-24 h-24 rounded-full mb-4" />
                  <Skeleton className="h-6 w-32 mb-2" />
                  <Skeleton className="h-4 w-full mb-1" />
                  <Skeleton className="h-4 w-full mb-4" />
                  <Skeleton className="h-5 w-28" />
                </Card>
              ))
            : (brands || []).map((brand) => (
                <Card key={brand.id} className="overflow-hidden group transition-all hover:shadow-lg hover:border-primary/20 bg-white">
                  <CardContent className="p-6 text-center flex flex-col items-center">
                    <img src={brand.logo} alt={`${brand.name} logo`} className="w-24 h-24 mb-4 bg-gray-100 rounded-full p-4" />
                    <h3 className="text-xl font-poppins font-semibold text-foreground">{brand.name}</h3>
                    <p className="text-muted-foreground mt-2 mb-4 flex-grow text-sm h-20">{brand.description}</p>
                    <Link to={`/brands/${brand.id}`}>
                      <Button variant="ghost" className="text-primary hover:text-primary">
                        View Products <ArrowRight className="w-4 h-4 ml-2" />
                      </Button>
                    </Link>
                  </CardContent>
                </Card>
              ))}
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Brands;