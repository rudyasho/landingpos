'use client';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { CoffeeBeanIcon } from "../icons";
import { Github, Twitter, Linkedin } from "lucide-react";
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
    <footer className="w-full bg-card border-t py-12 px-4 md:px-6">
      <div className="container mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-2">
            <CoffeeBeanIcon className="h-8 w-8 text-primary" />
            <span className="text-2xl font-headline tracking-wider">BeansHub</span>
          </div>
          <p className="text-muted-foreground font-body">
            The ultimate tool for coffee roastery management.
          </p>
          <div className="flex gap-4 mt-2">
            <a href="#" aria-label="Twitter"><Twitter className="h-6 w-6 text-muted-foreground hover:text-primary" /></a>
            <a href="#" aria-label="GitHub"><Github className="h-6 w-6 text-muted-foreground hover:text-primary" /></a>
            <a href="#" aria-label="LinkedIn"><Linkedin className="h-6 w-6 text-muted-foreground hover:text-primary" /></a>
          </div>
        </div>
        
        <div>
          <h4 className="font-headline text-lg font-semibold mb-3">Product</h4>
          <ul className="space-y-2 font-body">
            <li><a href="#features" className="text-muted-foreground hover:text-primary">Features</a></li>
            <li><a href="#pricing" className="text-muted-foreground hover:text-primary">Pricing</a></li>
            <li><a href="#testimonials" className="text-muted-foreground hover:text-primary">Testimonials</a></li>
          </ul>
        </div>
        
        <div>
          <h4 className="font-headline text-lg font-semibold mb-3">Company</h4>
          <ul className="space-y-2 font-body">
            <li><a href="#" className="text-muted-foreground hover:text-primary">About Us</a></li>
            <li><a href="#" className="text-muted-foreground hover:text-primary">Contact</a></li>
            <li><a href="#" className="text-muted-foreground hover:text-primary">Terms of Service</a></li>
            <li><a href="#" className="text-muted-foreground hover:text-primary">Privacy Policy</a></li>
          </ul>
        </div>
        
        <div>
          <h4 className="font-headline text-lg font-semibold mb-3">Stay Updated</h4>
          <p className="text-muted-foreground mb-3 font-body">
            Get the latest news and updates from BeansHub.
          </p>
          <form className="flex gap-2" onSubmit={handleNewsletterSubmit}>
            <Input type="email" name="email" placeholder="Enter your email" required className="bg-background" />
            <Button type="submit" className="shrink-0 transition-transform hover:scale-105 active:scale-95">Subscribe</Button>
          </form>
        </div>
      </div>
      <div className="container mx-auto mt-12 pt-8 border-t text-center text-muted-foreground font-body">
        <p>&copy; {new Date().getFullYear()} BeansHub. All rights reserved.</p>
      </div>
    </footer>
  );
}
