import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export function Cta() {
  return (
    <section id="cta" className="w-full py-20 md:py-32 bg-glow">
      <div className="container mx-auto px-4 md:px-6 text-center">
        <div className="inline-block rounded-lg bg-muted px-3 py-1 text-sm text-primary mb-4">
          QUIP POS SYSTEM
        </div>
        <h2 className="text-4xl md:text-5xl font-headline text-balance text-foreground">
          Business with Our All in-One POS System
        </h2>
        <p className="mt-4 max-w-2xl mx-auto text-lg font-body text-muted-foreground text-balance">
          Take your business to the next level with our comprehensive POS solution. Get started today and see the difference.
        </p>
        <Button size="lg" className="mt-8 animate-pulse-glow bg-primary hover:bg-primary/90 text-primary-foreground">
          Get Started Now <ArrowRight className="ml-2 h-5 w-5" />
        </Button>
      </div>
    </section>
  );
}
