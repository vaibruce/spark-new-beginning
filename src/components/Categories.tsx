import { Smartphone, Headphones, Heart, Dumbbell, Home, Camera, Gamepad2, Utensils } from "lucide-react";
import smartphoneImg from "@/assets/smartphone.jpg";
import headphonesImg from "@/assets/headphones.jpg";
import skincareImg from "@/assets/skincare.jpg";
import fitnessImg from "@/assets/fitness.jpg";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button"; // Import Button

interface CategoriesProps {
  showTitle?: boolean;
  className?: string;
}

const Categories = ({ showTitle = true, className = "py-20 bg-white" }: CategoriesProps) => {
  const allCategories = [ // Renamed to allCategories
    {
      id: 1,
      name: "Electronics",
      icon: Smartphone,
      image: smartphoneImg,
      count: "250+ products"
    },
    {
      id: 2,
      name: "Audio",
      icon: Headphones,
      image: headphonesImg,
      count: "180+ products"
    },
    {
      id: 3,
      name: "Beauty",
      icon: Heart,
      image: skincareImg,
      count: "320+ products"
    },
    {
      id: 4,
      name: "Fitness",
      icon: Dumbbell,
      image: fitnessImg,
      count: "150+ products"
    },
    {
      id: 5,
      name: "Home",
      icon: Home,
      image: smartphoneImg, // Placeholder
      count: "200+ products"
    },
    {
      id: 6,
      name: "Camera",
      icon: Camera,
      image: headphonesImg, // Placeholder
      count: "80+ products"
    },
    {
      id: 7,
      name: "Gaming",
      icon: Gamepad2,
      image: skincareImg, // Placeholder
      count: "120+ products"
    },
    {
      id: 8,
      name: "Kitchen",
      icon: Utensils,
      image: fitnessImg, // Placeholder
      count: "90+ products"
    },
    // Add more categories here if needed, they won't be displayed unless the slice is changed
    {
      id: 9,
      name: "Books",
      icon: Utensils, // Placeholder
      image: fitnessImg, // Placeholder
      count: "50+ products"
    }
  ];

  const categoriesToDisplay = allCategories.slice(0, 8); // Limit to 8 categories for two rows

  const formatCategoryForUrl = (categoryName: string) => {
    return categoryName.toLowerCase().replace(/\s+/g, '-');
  };

  return (
    <section id="categories" className={className}>
      <div className="container mx-auto px-6">
        {showTitle && (
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-poppins font-bold text-foreground mb-4">
              Claim by Category
            </h2>
            <p className="text-xl font-inter text-muted-foreground max-w-2xl mx-auto">
              Discover amazing free products across all your favorite categories
            </p>
          </div>
        )}

        <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {categoriesToDisplay.map((category) => {
            const IconComponent = category.icon;
            return (
              <Link key={category.id} to={`/shop/category/${formatCategoryForUrl(category.name)}`} className="block">
                <div className="category-card group">
                  <div className="aspect-[4/1] relative overflow-hidden rounded-t-xl">
                    <img 
                      src={category.image} 
                      alt={category.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                    <div className="absolute bottom-4 left-4">
                      <IconComponent className="w-8 h-8 text-white mb-2" />
                    </div>
                  </div>
                  
                  <div className="p-6">
                    <h3 className="font-poppins font-semibold text-lg text-foreground mb-2">
                      {category.name}
                    </h3>
                    <p className="text-sm font-inter text-muted-foreground">
                      {category.count}
                    </p>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>

        {allCategories.length > 8 && (
          <div className="text-center mt-12">
            <Link to="/products">
              <Button variant="outline" size="lg" className="border-2 border-primary/20 hover:border-primary hover:bg-primary/5">
                View All Categories
              </Button>
            </Link>
          </div>
        )}
      </div>
    </section>
  );
};

export default Categories;