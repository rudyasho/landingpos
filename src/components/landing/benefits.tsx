import { PlaceHolderImages } from '@/lib/placeholder-images';
import { cn } from '@/lib/utils';
import { Clock, TrendingUp, Zap, Target } from 'lucide-react';

const benefits = [
  {
    icon: <Clock className="w-8 h-8 text-background" />,
    title: "Save Time",
    description: "Automate repetitive tasks and focus on what you do best: roasting great coffee."
  },
  {
    icon: <TrendingUp className="w-8 h-8 text-background" />,
    title: "Increase Profitability",
    description: "Make data-driven decisions to optimize costs and maximize your revenue."
  },
  {
    icon: <Zap className="w-8 h-8 text-background" />,
    title: "Boost Efficiency",
    description: "A streamlined workflow from green bean inventory to final sale."
  },
  {
    icon: <Target className="w-8 h-8 text-background" />,
    title: "Improve Consistency",
    description: "Maintain quality and consistency across all your roasts and products."
  }
];

export function Benefits() {
  const parallaxBg = PlaceHolderImages.find(p => p.id === 'benefits-parallax');
  const bgStyle = parallaxBg ? { backgroundImage: `url(${parallaxBg.imageUrl})` } : {};

  return (
    <section id="benefits" className="relative w-full py-20 md:py-32 bg-fixed bg-center bg-cover bg-no-repeat" style={bgStyle}>
      <div className="absolute inset-0 bg-primary/80" />
      <div className="container mx-auto px-4 md:px-6 relative text-primary-foreground">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-headline text-background">Why Roasters Love BeansHub</h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg font-body text-primary-foreground/80">
            Discover how our platform can transform your roastery operations.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {benefits.map((benefit, index) => (
            <div key={index} className="flex flex-col items-center text-center p-6 bg-white/10 rounded-lg backdrop-blur-sm border border-white/20">
              <div className="p-4 bg-accent rounded-full mb-4">
                {benefit.icon}
              </div>
              <h3 className="font-headline text-2xl text-background">{benefit.title}</h3>
              <p className="mt-2 font-body text-primary-foreground/80 text-balance">
                {benefit.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
