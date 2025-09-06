import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FAQ from "@/components/FAQ";
import ContactForm from "@/components/ContactForm";
import ContactInfo from "@/components/ContactInfo";

const Help = () => {
  return (
    <div className="bg-white">
      <Header />
      <main>
        {/* FAQ Section */}
        <FAQ />

        {/* Contact Section */}
        <section className="py-20 bg-gradient-to-br from-accent/20 via-white to-primary/10">
            <div className="container mx-auto px-6">
                <div className="grid lg:grid-cols-2 gap-16 items-center">
                    <ContactInfo />
                    <ContactForm />
                </div>
            </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Help;