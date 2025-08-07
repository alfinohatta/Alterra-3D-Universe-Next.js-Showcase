import Image from "next/image";

const partners = [
  { name: "Marketplace A", hint: "tech logo simple" },
  { name: "Marketplace B", hint: "finance logo modern" },
  { name: "Marketplace C", hint: "retail logo creative" },
  { name: "Marketplace D", hint: "logistics logo dynamic" },
  { name: "Marketplace E", hint: "saas logo abstract" },
  { name: "Marketplace F", hint: "e-commerce logo bold" },
];

const PartnersSection = () => {
  return (
    <section id="partners" className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold font-headline text-primary">Our Partners</h2>
          <p className="text-lg text-muted-foreground mt-4 max-w-3xl mx-auto">We're proud to collaborate with industry leaders who share our vision.</p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 items-center">
          {partners.map((partner) => (
            <div key={partner.name} className="flex justify-center grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all duration-500 hover:scale-110 hover:-translate-y-2">
              <Image
                src="https://placehold.co/150x75.png"
                alt={partner.name}
                width={150}
                height={75}
                data-ai-hint={partner.hint}
                className="rounded-lg"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PartnersSection;
