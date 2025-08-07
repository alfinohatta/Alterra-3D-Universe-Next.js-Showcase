"use client";

import Image from "next/image";

const AboutSection = () => {
  return (
    <section id="about" className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold font-headline text-primary">About Alterra</h2>
          <p className="text-lg text-muted-foreground mt-4 max-w-3xl mx-auto">Discover our journey, mission, and the values that drive us towards creating a better digital future.</p>
        </div>
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div
            className="group relative w-full h-80 md:h-96 rounded-2xl overflow-hidden shadow-2xl transition-all duration-500"
            style={{ perspective: '1500px' }}
             onMouseMove={(e) => {
                const rect = e.currentTarget.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                const rotateY = -1 * ((x - rect.width / 2) / (rect.width / 2)) * 10;
                const rotateX = ((y - rect.height / 2) / (rect.height / 2)) * 10;
                e.currentTarget.style.setProperty('--rotate-x', `${rotateX}deg`);
                e.currentTarget.style.setProperty('--rotate-y', `${rotateY}deg`);
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.setProperty('--rotate-x', `0`);
                e.currentTarget.style.setProperty('--rotate-y', `0`);
              }}
          >
            <Image
              src="https://placehold.co/800x600.png"
              alt="Alterra Team"
              layout="fill"
              objectFit="cover"
              className="transition-transform duration-500 group-hover:scale-110"
              data-ai-hint="team office modern"
            />
            <div
              className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent transition-all duration-500 group-hover:from-black/70"
              style={{
                transformStyle: 'preserve-3d',
                transform: 'rotateX(var(--rotate-x, 0)) rotateY(var(--rotate-y, 0))'
              }}
            ></div>
            <div className="absolute inset-0 border-4 border-primary/50 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" style={{ transform: 'translateZ(40px)' }}></div>
          </div>
          <div className="space-y-6 text-lg">
             <p className="text-muted-foreground leading-relaxed backdrop-blur-sm bg-card/50 p-4 rounded-lg">
             Alterra is at the forefront of technological innovation, dedicated to building a robust digital ecosystem. Our mission is to empower businesses and individuals through cutting-edge solutions, from seamless payment systems to comprehensive tech education. We believe in the power of technology to create a better future for Indonesia.
            </p>
             <p className="text-muted-foreground leading-relaxed backdrop-blur-sm bg-card/50 p-4 rounded-lg">
             Our team of passionate experts is committed to excellence, driving our vision forward with creativity and integrity. We've achieved significant milestones, but our journey is just beginning.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
