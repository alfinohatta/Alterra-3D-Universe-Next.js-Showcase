"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CreditCard, Network, Megaphone, School, Droplets, Landmark } from "lucide-react";

const services = [
  {
    name: "Bill Payment Aggregator",
    description: "Streamline all your payments with our unified and secure transaction platform.",
    icon: <CreditCard className="h-10 w-10 text-primary" />,
  },
  {
    name: "Distribution Network",
    description: "Optimize your supply chain with our wide and efficient logistics network.",
    icon: <Network className="h-10 w-10 text-primary" />,
  },
  {
    name: "Promotional Platform",
    description: "Engage your customers and boost your brand with our digital marketing tools.",
    icon: <Megaphone className="h-10 w-10 text-primary" />,
  },
  {
    name: "Tech Academy",
    description: "Develop new skills with our industry-leading IT training and certification programs.",
    icon: <School className="h-10 w-10 text-primary" />,
  },
  {
    name: "Integrated Government Water System",
    description: "Implementing smart solutions for efficient public water management.",
    icon: <Droplets className="h-10 w-10 text-primary" />,
  },
  {
    name: "Tax Optimization System",
    description: "Automate tax filing and ensure compliance for hotels and restaurants.",
    icon: <Landmark className="h-10 w-10 text-primary" />,
  },
];

const ServicesSection = () => {
  return (
    <section id="services" className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold font-headline text-primary">Our Services</h2>
          <p className="text-lg text-muted-foreground mt-4 max-w-3xl mx-auto">Innovative solutions tailored to empower your business and drive growth.</p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8" style={{ perspective: '2000px' }}>
          {services.map((service) => (
            <div
              key={service.name}
              className="group rounded-2xl transition-all duration-500 ease-in-out hover:!shadow-2xl"
              style={{ transformStyle: 'preserve-3d' }}
              onMouseMove={(e) => {
                const rect = e.currentTarget.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                const rotateY = -1 * ((x - rect.width / 2) / (rect.width / 2)) * 10;
                const rotateX = ((y - rect.height / 2) / (rect.height / 2)) * 10;
                e.currentTarget.style.transform = `rotateY(${rotateY}deg) rotateX(${rotateX}deg) scale3d(1.05, 1.05, 1.05)`;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'rotateY(0) rotateX(0) scale3d(1, 1, 1)';
              }}
            >
              <Card 
                className="flex flex-col text-center items-center p-6 bg-card/80 backdrop-blur-sm border-2 border-primary/20 hover:border-primary/50 transition-all duration-500 rounded-2xl h-full"
                style={{ transformStyle: 'preserve-3d', transform: 'translateZ(40px)' }}
              >
                <div 
                  className="p-5 bg-primary/10 rounded-full mb-6 transition-all duration-500 group-hover:scale-110 group-hover:bg-primary/20"
                  style={{ transform: 'translateZ(20px)' }}
                >
                  {service.icon}
                </div>
                <CardHeader>
                  <CardTitle className="text-2xl font-bold">{service.name}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{service.description}</p>
                </CardContent>
              </Card>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
