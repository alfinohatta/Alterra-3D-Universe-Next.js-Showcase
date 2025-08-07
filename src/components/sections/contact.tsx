"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";

const ContactSection = () => {
  return (
    <section id="contact" className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold font-headline text-primary mb-4">Let's Build Together</h2>
            <p className="text-lg text-muted-foreground mb-8">
              Your next big idea starts here. Whether you have a question, a project proposal, or just want to connect, our team is ready to listen and collaborate with you to bring your vision to life.
            </p>
            <div className="space-y-4 text-muted-foreground bg-card/50 p-6 rounded-2xl">
              <p><strong>Partnership Inquiries:</strong> partner@alterra.id</p>
              <p><strong>Support Hotline:</strong> +62 21 8765 4321</p>
              <p><strong>Innovation Hub:</strong> Alterra Tower, Jakarta, Indonesia</p>
            </div>
          </div>
          <div
            className="group rounded-2xl transition-all duration-500 ease-in-out hover:!shadow-2xl"
            style={{ transformStyle: 'preserve-3d', perspective: '1000px' }}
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
              className="bg-card/80 backdrop-blur-sm border-2 border-primary/20 hover:border-primary/50 transition-all duration-500 rounded-2xl"
              style={{ transformStyle: 'preserve-3d', transform: 'translateZ(20px)' }}
            >
              <CardHeader>
                <CardTitle className="text-2xl text-primary">Start the Conversation</CardTitle>
                <CardDescription>We're excited to hear from you.</CardDescription>
              </CardHeader>
              <CardContent>
                <form className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="name">Your Name</Label>
                    <Input id="name" placeholder="John Doe" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">Your Email</Label>
                    <Input id="email" type="email" placeholder="john.doe@example.com" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="message">Your Message</Label>
                    <Textarea id="message" placeholder="Tell us about your project or inquiry..." />
                  </div>
                  <Button type="submit" className="w-full bg-primary/80 hover:bg-primary transition-all duration-300">Send Inquiry</Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
