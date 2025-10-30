import Image from 'next/image';
import { CoffeeBeanIcon } from '@/components/icons';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const navItems = [
  { name: 'Features', href: '#features' },
  { name: 'Benefits', href: '#benefits' },
  { name: 'Testimonials', href: '#testimonials' },
  { name: 'Pricing', href: '#pricing' },
];

export function Header() {
  const heroBg = PlaceHolderImages.find(p => p.id === 'hero-background');

  return (
    <header id="home" className="relative w-full min-h-screen flex flex-col">
      {heroBg && (
         <Image
            src={heroBg.imageUrl}
            alt={heroBg.description}
            fill
            className="object-cover"
            data-ai-hint={heroBg.imageHint}
            priority
         />
      )}
      <div className="absolute inset-0 bg-black/50" />
      
      <nav className="fixed top-0 left-0 right-0 z-50 py-4 px-6 md:px-10 bg-black/20 backdrop-blur-md">
        <div className="container mx-auto flex justify-between items-center">
          <a href="#home" className="flex items-center gap-2 text-primary-foreground">
            <CoffeeBeanIcon className="h-8 w-8 text-primary animate-float" />
            <span className="text-2xl font-headline tracking-wider">BeansHub</span>
          </a>
          <div className="hidden md:flex items-center gap-6">
            {navItems.map((item) => (
              <a key={item.name} href={item.href} className="font-headline text-primary-foreground hover:text-accent transition-colors">
                {item.name}
              </a>
            ))}
          </div>
          <Button asChild className="hidden md:flex" variant="secondary">
            <a href="#cta">Get Started</a>
          </Button>
        </div>
      </nav>

      <div className="relative flex-grow flex flex-col items-center justify-center text-center text-primary-foreground px-4">
        <h1 className="font-headline text-5xl md:text-7xl lg:text-8xl drop-shadow-2xl mb-4 text-balance">
          Roast, Track, and Grow Your Business
        </h1>
        <p className="font-body text-lg md:text-xl max-w-3xl mx-auto drop-shadow-lg text-balance">
          BeansHub is the all-in-one platform designed for specialty coffee roasteries. Streamline your operations, manage inventory, and perfect your roast profiles with our intuitive tools.
        </p>
        <Button asChild size="lg" className="mt-8 animate-pulse-glow">
          <a href="#cta">Start Your Free Trial</a>
        </Button>
      </div>
    </header>
  );
}
