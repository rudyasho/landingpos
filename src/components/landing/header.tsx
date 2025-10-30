import Image from 'next/image';
import { QuipIcon, AppStoreIcon } from '@/components/icons';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { ArrowRight, PlayCircle } from 'lucide-react';

const navItems = [
  { name: 'Features', href: '#features' },
  { name: 'Pricing', href: '#pricing' },
  { name: 'Hosted', href: '#' },
  { name: 'Resources', href: '#' },
  { name: 'Addons', href: '#' },
];

export function Header() {
  const heroBg = PlaceHolderImages.find(p => p.id === 'hero-background');
  const posDevice = PlaceHolderImages.find(p => p.id === 'header-pos-device');

  return (
    <header id="home" className="relative w-full min-h-screen flex flex-col bg-background bg-glow-top">
      
      <nav className="fixed top-0 left-0 right-0 z-50 py-4 px-6 md:px-10 bg-background/80 backdrop-blur-md border-b border-border/50">
        <div className="container mx-auto flex justify-between items-center">
          <a href="#home" className="flex items-center gap-2 text-foreground">
            <QuipIcon className="h-8 w-8 text-primary" />
            <span className="text-2xl font-headline tracking-wider">Quip</span>
          </a>
          <div className="hidden md:flex items-center gap-6">
            {navItems.map((item) => (
              <a key={item.name} href={item.href} className="font-headline text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
                {item.name}
              </a>
            ))}
          </div>
          <Button asChild className="hidden md:flex bg-primary/10 text-primary hover:bg-primary/20 border border-primary/20">
            <a href="#cta">
              <AppStoreIcon className="mr-2"/>
              APP STORE
            </a>
          </Button>
        </div>
      </nav>

      <div className="relative flex-grow flex items-center justify-center text-foreground px-4 pt-24">
        <div className="container mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="text-center lg:text-left">
                <div className="inline-block rounded-lg bg-muted px-3 py-1 text-sm text-primary mb-4">
                    Top Choice For 5,800+ Websites Worldwide
                </div>
                <h1 className="font-headline text-5xl md:text-6xl lg:text-7xl mb-6 text-balance text-foreground">
                    Our Advanced POS Software Solutions
                </h1>
                <p className="font-body text-lg md:text-xl max-w-xl mx-auto lg:mx-0 text-muted-foreground text-balance">
                    Our state-of-the-art POS software is designed to streamline your business operations, and enhance customer experience.
                </p>
                <div className="mt-8 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
                    <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground animate-pulse-glow">
                        <a href="#cta">Get Started Now <ArrowRight className="ml-2 h-5 w-5" /></a>
                    </Button>
                    <Button asChild size="lg" variant="ghost" className="text-muted-foreground hover:text-foreground">
                        <a href="#">
                            <PlayCircle className="mr-2 h-6 w-6" /> Play Video
                        </a>
                    </Button>
                </div>
            </div>
            <div className="relative h-full min-h-[400px] flex items-center justify-center animate-float">
                {posDevice && (
                    <Image
                        src={posDevice.imageUrl}
                        alt={posDevice.description}
                        width={500}
                        height={500}
                        className="object-contain"
                        data-ai-hint={posDevice.imageHint}
                        priority
                    />
                )}
            </div>
        </div>
      </div>
    </header>
  );
}
