import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { BadgeCheck, LogIn, Store, Settings, ArrowRight } from "lucide-react";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Button } from "../ui/button";

const processSteps = [
  {
    icon: <LogIn className="w-8 h-8 text-primary" />,
    title: "Quick Registration",
    description: "Sign up and get started in minutes with our straightforward process.",
  },
  {
    icon: <Store className="w-8 h-8 text-primary" />,
    title: "Set Up Your Store",
    description: "Easily configure your store settings, products, and payment methods.",
  },
  {
    icon: <Settings className="w-8 h-8 text-primary" />,
    title: "Customize Your Solution",
    description: "Personalize your POS with our tools and create a custom setup to fit with Quip.",
  },
];


const checkList = [
  { text: "Smooth Payment"},
  { text: "Fast Checkouts"},
  { text: "Less Workouts"},
];

export function Features() {
  const image = PlaceHolderImages.find(p => p.id === 'features-pos');

  return (
    <section id="features" className="w-full py-20 md:py-32 bg-background bg-grid">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <div className="inline-block rounded-lg bg-muted px-3 py-1 text-sm text-primary mb-4">
            HOW IT WORKS
          </div>
          <h2 className="text-4xl md:text-5xl font-headline text-foreground">Simple To Process To Start</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-24">
          {processSteps.map((step, index) => (
             <div key={index} className="flex flex-col items-center text-center relative">
               <div className="flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 border border-primary/20 mb-4">
                {step.icon}
               </div>
               <h3 className="font-headline text-2xl text-foreground">{step.title}</h3>
               <p className="mt-2 font-body text-muted-foreground text-balance">
                 {step.description}
               </p>
               {index < processSteps.length - 1 && (
                <div className="hidden md:block absolute top-8 left-1/2 w-full h-px bg-border -translate-y-1/2" style={{transform: 'translateX(50%)'}}></div>
               )}
             </div>
          ))}
        </div>
        
        <div className="bg-card p-8 md:p-12 rounded-2xl border-border shadow-2xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="flex flex-col justify-center">
              <div className="inline-block rounded-lg bg-muted px-3 py-1 text-sm text-primary mb-4 self-start">
                QUIP POS SOFTWARE
              </div>
              <h2 className="text-4xl md:text-5xl font-headline text-foreground text-balance">Business With Our Cutting Edge Quip POS Software</h2>
              <div className="mt-8 space-y-4">
                {checkList.map((item, index) => (
                  <div key={index} className="flex items-center gap-3 bg-muted/50 p-4 rounded-lg">
                    <BadgeCheck className="w-6 h-6 text-green-500" />
                    <span className="font-body text-lg text-foreground">{item.text}</span>
                  </div>
                ))}
              </div>
              <Button size="lg" className="mt-8 self-start bg-primary hover:bg-primary/90 text-primary-foreground">
                Get Started Now <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </div>
            <div className="relative aspect-[4/3] rounded-lg overflow-hidden group">
              {image && <Image src={image.imageUrl} alt={image.description} data-ai-hint={image.imageHint} fill className="object-contain object-center transition-transform duration-500 group-hover:scale-105 animate-float"/>}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
