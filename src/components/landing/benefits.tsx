import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { LineChart, BarChart, Users, ShieldCheck } from "lucide-react";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";

const benefits = [
  {
    icon: <BarChart className="w-8 h-8 text-primary" />,
    title: "Data-Driven Decision-Making",
    description: "Utilize real-time analytics to make informed decisions and optimize your business."
  },
  {
    icon: <Users className="w-8 h-8 text-primary" />,
    title: "Customer Loyalty",
    description: "Build lasting relationships with integrated loyalty programs and customer management."
  },
  {
    icon: <LineChart className="w-8 h-8 text-primary" />,
    title: "Inventory Control",
    description: "Streamline your stock management with automated tracking and alerts."
  },
  {
    icon: <ShieldCheck className="w-8 h-8 text-primary" />,
    title: "Staff Management",
    description: "Efficiently manage your team with role-based access and performance tracking."
  }
];

export function Benefits() {
  const images = {
    checkouts: PlaceHolderImages.find(p => p.id === 'benefits-checkouts'),
    payments: PlaceHolderImages.find(p => p.id === 'benefits-payments'),
  }
  return (
    <section id="benefits" className="w-full py-20 md:py-32 bg-background">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-12">
          <div className="inline-block rounded-lg bg-muted px-3 py-1 text-sm text-primary mb-4">
            Key Features of Quip POS
          </div>
          <h2 className="text-4xl md:text-5xl font-headline text-foreground">
            A System That Works for You
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg font-body text-muted-foreground">
            Explore the powerful features that make Quip the ultimate POS solution.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {benefits.map((benefit, index) => (
            <Card key={index} className="bg-card/50 border-border hover:border-primary transition-all duration-300 transform hover:-translate-y-2 group">
              <CardHeader className="items-start">
                <div className="p-3 bg-primary/10 rounded-lg mb-4 border border-primary/20 group-hover:border-primary/40">
                  {benefit.icon}
                </div>
                <CardTitle className="font-headline text-xl text-foreground">{benefit.title}</CardTitle>
                <CardDescription className="font-body text-base text-balance pt-2 text-muted-foreground">
                  {benefit.description}
                </CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div className="relative aspect-square rounded-lg overflow-hidden group">
              {images.checkouts && <Image src={images.checkouts.imageUrl} alt={images.checkouts.description} data-ai-hint={images.checkouts.imageHint} fill className="object-cover transition-transform duration-500 group-hover:scale-105" />}
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              <div className="absolute bottom-6 left-6 text-white">
                <h3 className="font-headline text-3xl">Quickly Checkouts</h3>
                <p className="font-body text-muted-foreground mt-2 max-w-sm">Scan items, apply discounts, and process payments in seconds.</p>
              </div>
            </div>
            <div className="relative aspect-square rounded-lg overflow-hidden group">
              {images.payments && <Image src={images.payments.imageUrl} alt={images.payments.description} data-ai-hint={images.payments.imageHint} fill className="object-cover transition-transform duration-500 group-hover:scale-105" />}
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              <div className="absolute bottom-6 left-6 text-white">
                <h3 className="font-headline text-3xl">Safely Your Payments</h3>
                <p className="font-body text-muted-foreground mt-2 max-w-sm">Our robust security measures ensure every transaction is safe and secure.</p>
              </div>
            </div>
        </div>
      </div>
    </section>
  );
}
