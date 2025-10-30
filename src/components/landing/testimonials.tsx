'use client';

import Image from 'next/image';
import { Card, CardContent } from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { PlaceHolderImages } from '@/lib/placeholder-images';

const testimonials = [
  {
    id: "testimonial-1",
    name: "Jane Doe",
    title: "Owner, Morning Brew Roasters",
    quote: "BeansHub revolutionized how we manage our inventory. We've cut down on waste and our ordering process is smoother than ever. I can't imagine running my business without it.",
  },
  {
    id: "testimonial-2",
    name: "John Smith",
    title: "Head Roaster, The Daily Grind",
    quote: "The roast logging feature is a game-changer. It has helped us achieve a new level of consistency and quality. Our customers have noticed the difference!",
  },
  {
    id: "testimonial-3",
    name: "Sarah Lee",
    title: "Founder, Artisan Coffee Co.",
    quote: "As a small but growing roastery, BeansHub has been invaluable. It's affordable, easy to use, and has all the features we need to scale our operations effectively.",
  }
];

export function Testimonials() {
  return (
    <section id="testimonials" className="w-full py-20 md:py-32 bg-background">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-headline text-primary">From Our Community</h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg font-body text-muted-foreground">
            Hear what roasters are saying about their experience with BeansHub.
          </p>
        </div>
        <Carousel
          opts={{
            align: "start",
          }}
          className="w-full max-w-4xl mx-auto"
        >
          <CarouselContent>
            {testimonials.map((testimonial) => {
              const image = PlaceHolderImages.find(p => p.id === testimonial.id);
              return (
                <CarouselItem key={testimonial.id} className="md:basis-1/2 lg:basis-1/3">
                  <div className="p-1 h-full">
                    <Card className="flex flex-col h-full justify-between shadow-lg">
                      <CardContent className="flex flex-col items-center text-center p-6">
                        <p className="font-body text-base italic text-muted-foreground mb-6">"{testimonial.quote}"</p>
                        <Avatar className="w-16 h-16 mb-4">
                           {image && <AvatarImage src={image.imageUrl} alt={image.description} data-ai-hint={image.imageHint} />}
                           <AvatarFallback>{testimonial.name.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <h3 className="font-headline text-lg font-semibold">{testimonial.name}</h3>
                        <p className="font-body text-sm text-muted-foreground">{testimonial.title}</p>
                      </CardContent>
                    </Card>
                  </div>
                </CarouselItem>
              );
            })}
          </CarouselContent>
          <CarouselPrevious />
          <CarouselNext />
        </Carousel>
      </div>
    </section>
  );
}
