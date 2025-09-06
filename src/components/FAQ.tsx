import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "How does the credit system work?",
    answer:
      "It's a simple cycle: you earn credits by writing honest reviews for products you've claimed. Then, you use those credits to claim new items from our catalog. The more you review, the more you can claim!",
  },
  {
    question: "Are there any hidden fees or shipping costs?",
    answer:
      "Absolutely not. Claiming products only costs credits, which you earn by reviewing. Shipping is always free, and there are no subscription fees or credit card requirements.",
  },
  {
    question: "What kind of products can I claim?",
    answer:
      "We offer a wide range of products across categories like electronics, beauty, fitness, home goods, and more. Our inventory is constantly updated with new and exciting items.",
  },
  {
    question: "Do I have to write a positive review?",
    answer:
      "No. We value honesty and authenticity above all. You are encouraged to share your genuine experience, whether it's positive, negative, or neutral. Your honest feedback is what makes our community valuable.",
  },
  {
    question: "How long do I have to write the review?",
    answer:
      "Typically, you have between 14 to 30 days after receiving the product to submit your review. This gives you ample time to test the product thoroughly.",
  },
];

const FAQ = () => {
  return (
    <section id="faq" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-poppins font-bold text-foreground mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-xl font-inter text-muted-foreground max-w-2xl mx-auto">
            Have questions? We've got answers. Here are some of the most common
            questions we get.
          </p>
        </div>
        <div className="max-w-3xl mx-auto">
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`}>
                <AccordionTrigger className="font-poppins font-semibold text-lg text-left hover:no-underline">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="font-inter text-muted-foreground text-base">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
};

export default FAQ;