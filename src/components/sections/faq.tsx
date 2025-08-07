"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "What is Alterra?",
    answer:
      "Alterra is a leading technology company in Indonesia providing a wide range of services, from bill payment aggregation to tech education, aimed at building the nation's digital ecosystem.",
  },
  {
    question: "What services do you offer?",
    answer:
      "We offer a diverse portfolio including a bill payment aggregator, distribution network, promotional platform, tech academy, integrated government water system, and a tax optimization system for hotels and restaurants.",
  },
  {
    question: "How does the 3D experience enhance your services?",
    answer:
      "Our 3D realistic website provides an immersive and interactive way to explore our services. It allows you to visualize complex data, understand our solutions in-depth, and experience our commitment to innovation firsthand.",
  },
  {
    question: "What industries do you primarily serve?",
    answer:
      "We serve a wide range of industries including finance, retail, education, and government sectors. Our solutions are designed to be adaptable and scalable to meet the unique needs of each industry.",
  },
  {
    question: "How can I partner with Alterra?",
    answer:
      "We are always open to new partnerships. Please reach out to us through our contact form with your proposal, and our partnership team will get in touch with you.",
  },
  {
    question: "Is there a trial period for your pricing plans?",
    answer:
      "While we don't offer a standard trial period for all services, we do provide demos and consultations to help you understand how our solutions can benefit your business. Please contact our sales team for more information.",
  },
  {
    question: "Are you hiring?",
    answer:
      "Yes! We are constantly looking for talented individuals to join our team. Please check our Careers section for the latest job openings.",
  },
];

const FaqSection = () => {
  return (
    <section id="faq" className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4 max-w-3xl">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold font-headline text-primary">Frequently Asked Questions</h2>
          <p className="text-lg text-muted-foreground mt-4">Find answers to common questions about Alterra.</p>
        </div>
        <Accordion type="single" collapsible className="w-full space-y-4">
          {faqs.map((faq, index) => (
            <AccordionItem 
              value={`item-${index}`} 
              key={index}
              className="bg-card/80 backdrop-blur-sm border-2 border-primary/20 rounded-2xl px-6 transition-all duration-300 hover:border-primary/50"
            >
              <AccordionTrigger className="text-lg text-left font-semibold text-foreground hover:no-underline">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="text-base text-muted-foreground pt-2">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
};

export default FaqSection;
