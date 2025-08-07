"use client";

import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";

const pricingTiers = [
  {
    name: "Starter",
    price: "$49",
    description: "For small businesses and startups.",
    features: [
      "Bill Payment Aggregator",
      "Basic Promotional Tools",
      "Tech Academy Access",
      "Email Support",
    ],
    cta: "Get Started"
  },
  {
    name: "Business",
    price: "$199",
    description: "For growing businesses.",
    features: [
      "All Starter features",
      "Distribution Network Access",
      "Advanced Promotional Platform",
      "Priority Support",
    ],
    cta: "Choose Business",
    popular: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    description: "For large-scale operations.",
    features: [
      "All Business features",
      "Government Systems Integration",
      "Tax Optimization System",
      "Dedicated Account Manager",
    ],
    cta: "Contact Sales"
  },
];

const PricingSection = () => {
  return (
    <section id="pricing" className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold font-headline text-primary">Flexible Pricing</h2>
          <p className="text-lg text-muted-foreground mt-4 max-w-3xl mx-auto">Choose a plan that scales with your business and ambition.</p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 items-start" style={{ perspective: '2000px' }}>
          {pricingTiers.map((tier) => (
            <div
              key={tier.name}
              className={`group rounded-2xl transition-all duration-500 ease-in-out hover:!shadow-2xl ${tier.popular ? 'shadow-lg' : ''}`}
              style={{ transformStyle: 'preserve-3d' }}
              onMouseMove={(e) => {
                const rect = e.currentTarget.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                const rotateY = -1 * ((x - rect.width / 2) / (rect.width / 2)) * 6;
                const rotateX = ((y - rect.height / 2) / (rect.height / 2)) * 6;
                e.currentTarget.style.transform = `rotateY(${rotateY}deg) rotateX(${rotateX}deg) scale3d(1.05, 1.05, 1.05)`;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'rotateY(0) rotateX(0) scale3d(1, 1, 1)';
              }}
            >
              <Card 
                className={`flex flex-col h-full bg-card/80 backdrop-blur-sm border-2 rounded-2xl transition-all duration-500 ${tier.popular ? 'border-primary' : 'border-primary/20 hover:border-primary/50'}`}
                style={{ transformStyle: 'preserve-3d', transform: 'translateZ(30px)' }}
              >
                <CardHeader className="text-center">
                  <CardTitle className="text-3xl font-bold">{tier.name}</CardTitle>
                  <div className="text-5xl font-extrabold my-4 text-primary">{tier.price}
                    {tier.price !== 'Custom' && <span className="text-lg font-medium text-muted-foreground">/mo</span>}
                  </div>
                  <CardDescription>{tier.description}</CardDescription>
                </CardHeader>
                <CardContent className="flex-grow">
                  <ul className="space-y-4">
                    {tier.features.map((feature) => (
                      <li key={feature} className="flex items-center gap-3">
                        <Check className="h-5 w-5 text-accent" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
                <CardFooter>
                  <Button className="w-full" variant={tier.popular ? 'default' : 'outline'}>{tier.cta}</Button>
                </CardFooter>
              </Card>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PricingSection;
