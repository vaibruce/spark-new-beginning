import { useParams, Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ProductCard from "@/components/ProductCard";
import NotFound from "./NotFound";
import { ChevronRight } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { getProducts } from "@/services/api";
import { Skeleton } from "@/components/ui/skeleton";

const CategoryProducts = () => {
  const { categoryName } = useParams<{ categoryName: string }>();

  const { data: filteredProducts, isLoading } = useQuery({
    queryKey: ['products', { category: categoryName }],
    queryFn: () => getProducts({ category: categoryName }),
    enabled: !!categoryName,
  });

  if (!categoryName) {
    return <NotFound />;
  }

  const formattedCategoryName = categoryName.replace(/-/g, ' ').split(' ').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');

  return (
    <div className="bg-gray-50 min-h-screen">
      <Header />
      <main className="container mx-auto px-6 py-12">
        <div className="flex items-center text-sm text-muted-foreground mb-8">
          <Link to="/" className="hover:text-primary">Home</Link>
          <ChevronRight className="w-4 h-4 mx-1" />
          <Link to="/shop" className="hover:text-primary">Shop by Category</Link>
          <ChevronRight className="w-4 h-4 mx-1" />
          <span className="font-medium text-foreground">{formattedCategoryName}</span>
        </div>

        <div className="text-center mb-12">
          <h1 className="text-5xl font-poppins font-bold text-foreground">{formattedCategoryName} Products</h1>
          <p className="text-xl text-muted-foreground mt-4">Browse free products in the {formattedCategoryName} category.</p>
        </div>

        {isLoading ? (
          <div className="grid sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {Array.from({ length: 6 }).map((_, i) => (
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
        ) : (filteredProducts || []).length > 0 ? (
          <div className="grid sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProducts!.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16 border-2 border-dashed rounded-lg">
            <h3 className="text-2xl font-poppins font-bold text-foreground">No Products Found</h3>
            <p className="text-muted-foreground mt-2">There are no products listed in this category yet.</p>
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
};

export default CategoryProducts;