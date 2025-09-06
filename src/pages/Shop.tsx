import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Categories from "@/components/Categories";
import LimitedOffers from "@/components/LimitedOffers";
import MostClaimed from "@/components/MostClaimed";
import BrandsSection from "@/components/BrandsSection"; // Import the new component

const Shop = () => {
  return (
    <div className="bg-white">
      <Header />
      <main className="container mx-auto px-6 py-12">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-poppins font-bold text-foreground">
            Shop by Category
          </h1>
          <p className="text-xl text-muted-foreground mt-4">
            Discover and claim your next favorite product for free.
          </p>
        </div>

        <Categories showTitle={false} className="pb-10" />
        
        {/* New Shop by Brand section */}
        <BrandsSection className="pt-10" />

        <LimitedOffers />
        <MostClaimed />
      </main>
      <Footer />
    </div>
  );
};

export default Shop;