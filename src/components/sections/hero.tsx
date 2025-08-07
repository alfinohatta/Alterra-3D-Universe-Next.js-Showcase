"use client";

import Image from "next/image";
import { Button } from "@/components/ui/button";

const HeroSection = () => {
  return (
    <section id="home" className="container mx-auto px-4 py-16 md:py-24">
      <div className="grid md:grid-cols-2 gap-12 items-center">
        <div 
          className="flex flex-col items-start text-left"
          style={{ transformStyle: 'preserve-3d', perspective: '1000px' }}
        >
          <h1 
            className="text-5xl md:text-7xl font-bold tracking-tighter mb-6 font-headline bg-clip-text text-transparent bg-gradient-to-r from-primary via-accent to-fuchsia-500"
            style={{ transform: 'translateZ(50px)', textShadow: '0 4px 20px hsla(var(--primary) / 0.4)' }}
          >
            Welcome to the Alterra 3D Universe
          </h1>
          <p 
            className="text-lg md:text-xl text-muted-foreground mb-8"
            style={{ transform: 'translateZ(40px)' }}
          >
            Experience the future of technology with our innovative solutions, brought to life with stunning 3D visuals.
          </p>
          <div className="flex gap-4" style={{ transform: 'translateZ(30px)' }}>
            <Button size="lg" asChild>
              <a href="#services">Explore Services</a>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <a href="#contact">Contact Us</a>
            </Button>
          </div>
        </div>
        <div 
          className="group relative w-full h-80 md:h-full rounded-2xl overflow-hidden shadow-2xl transition-all duration-500"
          style={{ transformStyle: 'preserve-3d', perspective: '1500px' }}
          onMouseMove={(e) => {
            const rect = e.currentTarget.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const rotateY = -1 * ((x - rect.width / 2) / (rect.width / 2)) * 12;
            const rotateX = ((y - rect.height / 2) / (rect.height / 2)) * 12;
            e.currentTarget.style.transform = `rotateY(${rotateY}deg) rotateX(${rotateX}deg) scale3d(1.1, 1.1, 1.1)`;
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = 'rotateY(0) rotateX(0) scale3d(1, 1, 1)';
          }}
        >
           <Image
            src="https://placehold.co/800x800.png"
            alt="3D Character"
            layout="fill"
            objectFit="cover"
            className="transition-transform duration-500"
            data-ai-hint="3d character futuristic"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
           <div className="absolute inset-0 border-4 border-primary/50 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" style={{ transform: 'translateZ(60px) scale(0.95)' }}></div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
