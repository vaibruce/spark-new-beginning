import Header from "@/components/Header";
import Hero from "@/components/Hero";
import MostClaimed from "@/components/MostClaimed";
import HowItWorks from "@/components/HowItWorks";
import WhyChooseUs from "@/components/WhyChooseUs";
import LimitedOffers from "@/components/LimitedOffers";
import Testimonials from "@/components/Testimonials";
import Newsletter from "@/components/Newsletter";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <Hero />
      <LimitedOffers />
      <HowItWorks />
      <WhyChooseUs />
      <MostClaimed />
      <Testimonials />
      <Newsletter />
      <Footer />
    </div>
  );
};

export default Index;