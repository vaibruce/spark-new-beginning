import Header from "@/components/Header";
import Footer from "@/components/Footer";

const TermsOfService = () => {
  return (
    <div className="bg-white">
      <Header />
      <main className="container mx-auto px-6 py-12 max-w-4xl">
        <div className="prose lg:prose-xl mx-auto">
          <h1>Terms of Service</h1>
          <p>Last updated: July 26, 2024</p>
          
          <h2>1. Agreement to Terms</h2>
          <p>
            By using our services, you agree to be bound by these Terms. If you do not agree to be bound by these Terms, do not use the services.
          </p>
          
          <h2>2. Your Account</h2>
          <p>
            You may be required to create an account to access some of our services. You are responsible for safeguarding your account, so use a strong password and limit its use to this account. We cannot and will not be liable for any loss or damage arising from your failure to comply with the above.
          </p>
          
          <h2>3. User Conduct</h2>
          <p>
            You agree not to use the services for any purpose that is illegal or prohibited by these Terms. You are responsible for all of your activity in connection with the services.
          </p>
          
          <h2>4. Termination</h2>
          <p>
            We may terminate or suspend your access to our services immediately, without prior notice or liability, for any reason whatsoever, including without limitation if you breach the Terms.
          </p>
          
          <h2>5. Limitation of Liability</h2>
          <p>
            In no event shall FreeBee, nor its directors, employees, partners, agents, suppliers, or affiliates, be liable for any indirect, incidental, special, consequential or punitive damages, including without limitation, loss of profits, data, use, goodwill, or other intangible losses, resulting from your access to or use of or inability to access or use the service.
          </p>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default TermsOfService;