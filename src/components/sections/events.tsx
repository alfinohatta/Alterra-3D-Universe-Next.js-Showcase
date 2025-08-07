"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Calendar, MapPin, Users } from "lucide-react";

const events = [
  {
    title: "AlterraCon 2025: Nexus",
    date: "February 22-24, 2025",
    location: "Grand Ballroom, Jakarta",
    description: "Our flagship annual conference, bringing together the brightest minds in tech, digital arts, and business for three days of inspiration, learning, and networking.",
  },
  {
    title: "Innovator's Workshop: AI & ML",
    date: "March 15, 2025",
    location: "Alterra Tower, Jakarta",
    description: "A hands-on workshop for developers and data scientists looking to master the latest advancements in Artificial Intelligence and Machine Learning.",
  },
  {
    title: "Digital Transformation Forum",
    date: "April 10, 2025",
    location: "Online",
    description: "Join industry leaders in this virtual forum to discuss strategies for leveraging technology to drive business growth and digital transformation.",
  },
];

const EventsSection = () => {
  return (
    <section id="events" className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold font-headline text-primary">Upcoming Events</h2>
          <p className="text-lg text-muted-foreground mt-4 max-w-3xl mx-auto">Connect with us, learn, and grow at our upcoming events.</p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8" style={{ perspective: '2000px' }}>
          {events.map((event) => (
            <div
              key={event.title}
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
                className="bg-card/80 backdrop-blur-sm border-2 border-primary/20 hover:border-primary/50 transition-all duration-500 rounded-2xl h-full flex flex-col"
                style={{ transformStyle: 'preserve-3d', transform: 'translateZ(30px)' }}
              >
                <CardHeader>
                  <CardTitle className="text-2xl text-primary">{event.title}</CardTitle>
                  <div className="flex flex-col gap-2 text-sm text-muted-foreground pt-2">
                    <div className="flex items-center gap-2">
                      <Calendar className="h-4 w-4" />
                      <span>{event.date}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="h-4 w-4" />
                      <span>{event.location}</span>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="flex-grow">
                  <p className="text-muted-foreground mb-4">{event.description}</p>
                </CardContent>
                <div className="p-6 pt-0">
                  <Button variant="default" className="w-full bg-primary/80 hover:bg-primary">
                    <Users className="mr-2 h-4 w-4" />
                    Register Now
                  </Button>
                </div>
              </Card>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default EventsSection;
