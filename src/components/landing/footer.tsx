'use client';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { QuipIcon } from "../icons";
import { Github, Twitter, Linkedin, ArrowRight } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export function Footer() {
  const { toast } = useToast();

  const handleNewsletterSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const email = (e.currentTarget.elements.namedItem('email') as HTMLInputElement).value;
    if (email) {
      toast({
        title: "Subscribed!",
        description: `Thank you for subscribing, ${email}!`,
      });
      (e.currentTarget.elements.namedItem('email') as HTMLInputElement).value = '';
    }
  };

  return (
    <footer className="w-full bg-card border-t border-border/50 py-12 px-4 md:px-6">
      <div className="container mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-2">
            <QuipIcon className="h-8 w-8 text-primary" />
            <span className="text-2xl font-headline tracking-wider text-foreground">Quip</span>
          </div>
          <p className="text-muted-foreground font-body">
            Advanced POS Software Solutions.
          </p>
          <div className="flex gap-4 mt-2">
            <a href="#" aria-label="Twitter"><Twitter className="h-6 w-6 text-muted-foreground hover:text-primary transition-colors" /></a>
            <a href="#" aria-label="GitHub"><Github className="h-6 w-6 text-muted-foreground hover:text-primary transition-colors" /></a>
            <a href="#" aria-label="LinkedIn"><Linkedin className="h-6 w-6 text-muted-foreground hover:text-primary transition-colors" /></a>
          </div>
        </div>
        
        <div>
          <h4 className="font-headline text-lg font-semibold mb-4 text-foreground">Product</h4>
          <ul className="space-y-3 font-body">
            <li><a href="#features" className="text-muted-foreground hover:text-primary transition-colors">Features</a></li>
            <li><a href="#pricing" className="text-muted-foreground hover:text-primary transition-colors">Pricing</a></li>
            <li><a href="#testimonials" className="text-muted-foreground hover:text-primary transition-colors">Testimonials</a></li>
            <li><a href="#benefits" className="text-muted-foreground hover:text-primary transition-colors">How it works</a></li>
          </ul>
        </div>
        
        <div>
          <h4 className="font-headline text-lg font-semibold mb-4 text-foreground">Company</h4>
          <ul className="space-y-3 font-body">
            <li><a href="#" className="text-muted-foreground hover:text-primary transition-colors">About Us</a></li>
            <li><a href="#" className="text-muted-foreground hover:text-primary transition-colors">Contact</a></li>
            <li><a href="#" className="text-muted-foreground hover:text-primary transition-colors">Blog</a></li>
            <li><a href="#" className="text-muted-foreground hover:text-primary transition-colors">Careers</a></li>
          </ul>
        </div>
        
        <div>
          <h4 className="font-headline text-lg font-semibold mb-4 text-foreground">Newsletter</h4>
          <p className="text-muted-foreground mb-4 font-body">
            Subscribe to our newsletter for the latest updates.
          </p>
          <form className="flex gap-2" onSubmit={handleNewsletterSubmit}>
            <Input type="email" name="email" placeholder="Enter your email" required className="bg-background" />
            <Button type="submit" size="icon" className="shrink-0 transition-transform hover:scale-105 active:scale-95 bg-primary hover:bg-primary/90 text-primary-foreground">
              <ArrowRight />
            </Button>
          </form>
        </div>
      </div>
      <div className="container mx-auto mt-12 pt-8 border-t border-border/50 text-center text-muted-foreground font-body">
        <p>&copy; {new Date().getFullYear()} Quip. All rights reserved.</p>
      </div>
    </footer>
  );
}
