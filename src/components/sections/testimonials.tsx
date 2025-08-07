"use client";

import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";

const testimonials = [
  {
    name: "Sarah L.",
    role: "CEO of Innovate Inc.",
    quote: "Alterra's payment aggregator has revolutionized our billing process. It's seamless, secure, and has saved us countless hours.",
    image: "https://placehold.co/100x100.png",
    hint: "woman portrait professional",
  },
  {
    name: "Mike T.",
    role: "Founder, Tech Startup",
    quote: "The Tech Academy provided our team with the skills needed to excel. The curriculum is top-notch and industry-relevant.",
    image: "https://placehold.co/100x100.png",
    hint: "man portrait professional",
  },
  {
    name: "Jessica P.",
    role: "Operations Manager",
    quote: "Their distribution network is incredibly efficient. We've been able to expand our reach faster than we ever thought possible.",
    image: "https://placehold.co/100x100.png",
    hint: "woman portrait smiling",
  },
  {
    name: "David Chen",
    role: "CTO, Future Systems",
    quote: "The tax optimization system from Alterra has been a game-changer for our financial operations. It's intuitive and powerful.",
    image: "https://placehold.co/100x100.png",
    hint: "man portrait serious"
  },
  {
    name: "Emily White",
    role: "Head of E-commerce",
    quote: "Thanks to Alterra's promotional platform, our customer engagement has seen a significant boost. The results speak for themselves.",
    image: "https://placehold.co/100x100.png",
    hint: "woman portrait corporate"
  },
  {
    name: "Daniel Garcia",
    role: "Lead Developer, AppWorks",
    quote: "Integrating with Alterra's APIs was a breeze. Their documentation is clear, and the support team is incredibly responsive.",
    image: "https://placehold.co/100x100.png",
    hint: "man portrait glasses"
  }
];

const TestimonialsSection = () => {
  return (
    <section id="testimonials" className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold font-headline text-primary">What Our Clients Say</h2>
          <p className="text-lg text-muted-foreground mt-4 max-w-3xl mx-auto">Real stories from businesses we've empowered to succeed.</p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8" style={{ perspective: '2000px' }}>
          {testimonials.map((testimonial) => (
             <div
              key={testimonial.name}
              className="group rounded-2xl transition-all duration-500 ease-in-out hover:!shadow-2xl"
              style={{ transformStyle: 'preserve-3d' }}
              onMouseMove={(e) => {
                const rect = e.currentTarget.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                const rotateY = -1 * ((x - rect.width / 2) / (rect.width / 2)) * 8;
                const rotateX = ((y - rect.height / 2) / (rect.height / 2)) * 8;
                e.currentTarget.style.transform = `rotateY(${rotateY}deg) rotateX(${rotateX}deg) scale3d(1.05, 1.05, 1.05)`;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'rotateY(0) rotateX(0) scale3d(1, 1, 1)';
              }}
            >
              <Card 
                className="p-6 bg-card/80 backdrop-blur-sm border-2 border-primary/20 hover:border-primary/50 transition-all duration-500 rounded-2xl h-full"
                style={{ transformStyle: 'preserve-3d', transform: 'translateZ(30px)' }}
              >
                <CardContent className="flex flex-col items-center text-center">
                  <Image
                    src={testimonial.image}
                    alt={testimonial.name}
                    width={80}
                    height={80}
                    className="rounded-full mb-4 border-4 border-primary/50"
                    data-ai-hint={testimonial.hint}
                  />
                  <blockquote className="italic text-muted-foreground mb-4 text-lg">"{testimonial.quote}"</blockquote>
                  <p className="font-bold text-xl text-primary">{testimonial.name}</p>
                  <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                </CardContent>
              </Card>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
