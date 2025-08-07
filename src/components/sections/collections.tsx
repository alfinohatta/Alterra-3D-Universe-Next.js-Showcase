"use client";

import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";

const collections = [
  {
    title: "Project Alpha",
    hint: "digital dashboard interface",
    description: "An advanced analytics dashboard providing real-time data visualization and insights for enterprise clients."
  },
  {
    title: "Project Beta",
    hint: "mobile app payment",
    description: "A secure and intuitive mobile payment application that simplifies transactions for users across the country."
  },
  {
    title: "Project Gamma",
    hint: "network infrastructure",
    description: "A scalable cloud networking solution designed to optimize performance and security for large-scale operations."
  },
  {
    title: "Project Delta",
    hint: "e-learning platform",
    description: "An interactive e-learning platform that delivers engaging educational content and skill development courses."
  },
];

const CollectionsSection = () => {
  return (
    <section id="collections" className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold font-headline text-primary">Our Collections</h2>
          <p className="text-lg text-muted-foreground mt-4 max-w-3xl mx-auto">A gallery of our finest work and innovative projects, brought to life.</p>
        </div>
        <div className="grid md:grid-cols-2 gap-8" style={{ perspective: '2000px' }}>
          {collections.map((item) => (
            <div 
              key={item.title} 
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
                className="overflow-hidden bg-card/80 backdrop-blur-sm border-2 border-primary/20 hover:border-primary/50 transition-all duration-500 rounded-2xl h-full"
                style={{ transformStyle: 'preserve-3d', transform: 'translateZ(30px)' }}
              >
                <div className="relative h-64 w-full">
                  <Image
                    src={`https://placehold.co/800x600.png`}
                    alt={item.title}
                    layout="fill"
                    objectFit="cover"
                    className="transition-transform duration-500 group-hover:scale-110"
                    data-ai-hint={item.hint}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent"></div>
                </div>
                <CardContent className="p-6">
                  <h3 className="text-2xl font-bold mb-2 text-primary">{item.title}</h3>
                  <p className="text-muted-foreground">{item.description}</p>
                </CardContent>
              </Card>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CollectionsSection;
