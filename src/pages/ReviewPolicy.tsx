import Header from "@/components/Header";
import Footer from "@/components/Footer";

const ReviewPolicy = () => {
  return (
    <div className="bg-white">
      <Header />
      <main className="container mx-auto px-6 py-12 max-w-4xl">
        <div className="prose lg:prose-xl mx-auto">
          <h1>Review Policy</h1>
          <p>Last updated: July 25, 2024</p>
          
          <h2>1. Honesty and Authenticity</h2>
          <p>
            We believe in the power of genuine feedback. All reviews submitted on FreeBee must be honest, authentic, and based on your personal experience with the product. We do not tolerate fake reviews, paid reviews, or reviews that are intended to mislead other users.
          </p>
          
          <h2>2. Review Submission Deadline</h2>
          <p>
            To ensure our brand partners receive timely feedback, you are required to submit your review within <strong>30 days</strong> of your order being marked as "Delivered". Failure to do so may result in a temporary suspension of your ability to claim new products.
          </p>
          
          <h2>3. What to Include in Your Review</h2>
          <ul>
            <li><strong>Your overall experience:</strong> What did you like or dislike?</li>
            <li><strong>Product quality:</strong> Comment on the materials, build, and performance.</li>
            <li><strong>Usefulness:</strong> How did the product fit into your daily life?</li>
            <li><strong>Photos/Videos (if applicable):</strong> Clear, well-lit images or videos of the product in use are highly encouraged and may earn you bonus credits.</li>
          </ul>
          
          <h2>4. Prohibited Content</h2>
          <p>The following content is strictly prohibited in reviews:</p>
          <ul>
            <li>Profanity, hate speech, or discriminatory language.</li>
            <li>Personal information (e.g., addresses, phone numbers).</li>
            <li>Links to external websites or promotional material.</li>
            <li>Content that is irrelevant to the product being reviewed.</li>
          </ul>
          
          <h2>5. Review Moderation</h2>
          <p>
            All reviews are subject to moderation by the FreeBee team. We reserve the right to remove any review that violates our policies. If your review is rejected, you will be notified with the reason and given an opportunity to resubmit.
          </p>
          
          <h2>6. Ownership of Content</h2>
          <p>
            By submitting a review, you grant FreeBee a non-exclusive, royalty-free, perpetual, and irrevocable right to use, reproduce, modify, and display your review content in any media.
          </p>
          
          <p>
            Thank you for being a valuable part of the FreeBee community! Your honest reviews help everyone make better decisions.
          </p>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default ReviewPolicy;