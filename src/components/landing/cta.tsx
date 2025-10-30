import { Button } from "@/components/ui/button";

export function Cta() {
  return (
    <section id="cta" className="w-full py-20 md:py-32 bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 md:px-6 text-center">
        <h2 className="text-4xl md:text-5xl font-headline text-balance">
          Ready to Transform Your Roastery?
        </h2>
        <p className="mt-4 max-w-2xl mx-auto text-lg font-body text-primary-foreground/80 text-balance">
          Join hundreds of roasters who trust BeansHub to streamline their operations and grow their business. Start your 14-day free trial today. No credit card required.
        </p>
        <Button size="lg" variant="secondary" className="mt-8 animate-pulse-glow">
          Start Free Trial Now
        </Button>
      </div>
    </section>
  );
}
