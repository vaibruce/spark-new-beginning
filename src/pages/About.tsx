import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Team from "@/components/Team";
import CustomerReviews from "@/components/CustomerReviews";

const About = () => {
  return (
    <div className="bg-white">
      <Header />
      <main>
        <Team />
        <CustomerReviews />
      </main>
      <Footer />
    </div>
  );
};

export default About;