"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const jobOpenings = [
  {
    title: "Senior Frontend Engineer",
    location: "Jakarta, Remote",
    description: "Build and maintain our next-generation user interfaces with React and Next.js.",
  },
  {
    title: "Backend Engineer (Go)",
    location: "Malang",
    description: "Design and develop scalable microservices for our core platform.",
  },
  {
    title: "Product Manager",
    location: "Jakarta",
    description: "Drive the product vision and roadmap for our B2B services.",
  },
];

const CareersSection = () => {
  return (
    <section id="careers" className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold font-headline text-primary">Join Our Team</h2>
          <p className="text-lg text-muted-foreground mt-4 max-w-3xl mx-auto">We're looking for passionate individuals to grow with us and shape the future of technology.</p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8" style={{ perspective: '2000px' }}>
          {jobOpenings.map((job) => (
            <div
              key={job.title}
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
                className="flex flex-col h-full bg-card/80 backdrop-blur-sm border-2 border-primary/20 hover:border-primary/50 transition-all duration-500 rounded-2xl"
                style={{ transformStyle: 'preserve-3d', transform: 'translateZ(30px)' }}
              >
                <CardHeader>
                  <CardTitle className="text-2xl text-primary">{job.title}</CardTitle>
                  <CardDescription>{job.location}</CardDescription>
                </CardHeader>
                <CardContent className="flex-grow">
                  <p className="text-muted-foreground">{job.description}</p>
                </CardContent>
                <div className="p-6 pt-0">
                  <Button variant="default" className="w-full bg-primary/80 hover:bg-primary transition-all duration-300">Apply Now</Button>
                </div>
              </Card>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CareersSection;
