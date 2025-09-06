import { useParams, Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Award, Star, ExternalLink, UserPlus, UserCheck } from "lucide-react";
import ProductCard from "@/components/ProductCard";
import NotFound from "./NotFound";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { useAuth } from "@/context/AuthContext";
import { useQuery } from "@tanstack/react-query";
import { getBrandById, getProducts } from "@/services/api";
import { Skeleton } from "@/components/ui/skeleton";

const BrandDetail = () => {
  const { brandId } = useParams<{ brandId: string }>();
  
  const { data: brand, isLoading: isLoadingBrand, isError: isBrandError } = useQuery({
    queryKey: ['brand', brandId],
    queryFn: () => getBrandById(brandId!),
    enabled: !!brandId,
  });

  const { data: brandProducts, isLoading: isLoadingProducts } = useQuery({
    queryKey: ['products', { brandId }],
    queryFn: () => getProducts({ brandId }),
    enabled: !!brandId,
  });

  const { user, isLoggedIn, openAuthDialog, toggleBrandFollow, isFollowingBrand } = useAuth();

  if (isLoadingBrand) {
    return <div>Loading...</div>; // Or a proper skeleton loader
  }

  if (isBrandError || !brand) {
    return <NotFound />;
  }

  const following = isFollowingBrand(brand.id);

  const handleFollow = () => {
    if (!isLoggedIn) {
      openAuthDialog('login');
      return;
    }
    toggleBrandFollow(brand.id);
  };

  return (
    <div className="bg-white min-h-screen">
      <Header />
      <main>
        <section className="relative h-80 bg-gray-200">
          <img src={brand.banner} alt={`${brand.name} banner`} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-black/50" />
          <div className="absolute inset-0 container mx-auto px-6 flex flex-col justify-center text-white">
            <div className="flex items-center gap-6">
              <img src={brand.logo} alt={`${brand.name} logo`} className="w-32 h-32 rounded-full bg-white p-2 border-4 border-white" />
              <div>
                <h1 className="text-5xl font-poppins font-bold">{brand.name}</h1>
                <p className="text-lg mt-2 max-w-2xl">{brand.description}</p>
                <div className="flex items-center gap-6 mt-4">
                  <p className="font-semibold">{brand.followers} Followers</p>
                  {user && (
                    <Button onClick={handleFollow} variant={following ? "default" : "secondary"} className={following ? "" : "bg-white text-black hover:bg-gray-200"}>
                      {following ? <UserCheck className="w-4 h-4 mr-2" /> : <UserPlus className="w-4 h-4 mr-2" />}
                      {following ? "Following" : "Follow"}
                    </Button>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-white py-16">
          <div className="container mx-auto px-6">
            <div className="grid lg:grid-cols-3 gap-12">
              <div className="lg:col-span-2">
                <h2 className="text-3xl font-poppins font-bold text-foreground mb-4">About {brand.name}</h2>
                <p className="text-muted-foreground leading-relaxed mb-8">{brand.about}</p>
                
                <h3 className="text-2xl font-poppins font-bold text-foreground mb-4">Specialties</h3>
                <div className="flex flex-wrap gap-2">
                  {brand.specialties.map(spec => (
                    <Badge key={spec} variant="secondary" className="text-sm font-medium">{spec}</Badge>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-1">
                <Card className="bg-gray-50/50 border-gray-200/80">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-lg">
                      <Award className="w-5 h-5 text-primary" />
                      Brand Details
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4 text-sm">
                    <div className="flex justify-between items-center">
                      <span className="text-muted-foreground">Founded</span>
                      <span className="font-semibold text-foreground">{brand.founded}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-muted-foreground">Location</span>
                      <span className="font-semibold text-foreground">{brand.location}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-muted-foreground">Rating</span>
                      <div className="flex items-center gap-1 font-semibold text-foreground">
                        <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                        {brand.rating}
                      </div>
                    </div>
                  </CardContent>
                  <CardFooter>
                    <Button asChild className="w-full btn-hero">
                      <a href={brand.website} target="_blank" rel="noopener noreferrer">
                        <ExternalLink className="w-4 h-4 mr-2" />
                        Visit Official Site
                      </a>
                    </Button>
                  </CardFooter>
                </Card>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-gray-50 py-16">
          <div className="container mx-auto px-6">
            <div className="flex justify-between items-center mb-8">
              <h2 className="text-3xl font-poppins font-bold text-foreground">Free Products by {brand.name}</h2>
              <Link to="/brands">
                <Button variant="outline">
                  <ArrowLeft className="w-4 h-4 mr-2" /> Back to Brands
                </Button>
              </Link>
            </div>
            {isLoadingProducts ? (
              <div className="grid sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {Array.from({ length: 3 }).map((_, i) => (
                  <div key={i} className="bg-white rounded-xl overflow-hidden">
                    <Skeleton className="aspect-square w-full" />
                    <div className="p-6 space-y-4">
                      <Skeleton className="h-5 w-20" />
                      <Skeleton className="h-6 w-3/4" />
                      <Skeleton className="h-4 w-full" />
                      <div className="flex justify-between items-center">
                        <Skeleton className="h-6 w-24" />
                        <Skeleton className="h-10 w-32" />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (brandProducts || []).length > 0 ? (
              <div className="grid sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {brandProducts!.map(product => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            ) : (
              <div className="text-center py-16 border-2 border-dashed rounded-lg">
                <p className="text-muted-foreground">No products found for this brand yet.</p>
              </div>
            )}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default BrandDetail;