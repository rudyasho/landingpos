'use client';

import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Star } from "lucide-react";

const testimonials = [
  {
    id: "testimonial-1",
    name: "Jenna Smith",
    title: "CEO, Innovate Inc.",
    quote: "Quip POS has been a game-changer for our business. The interface is intuitive, and the analytics have provided invaluable insights that help us grow.",
  },
  {
    id: "testimonial-2",
    name: "Michael V.",
    title: "Manager, The Local Cafe",
    quote: "Switching to Quip was the best decision we've made. It's incredibly reliable and has streamlined our entire sales process, from order taking to inventory.",
  },
  {
    id: "testimonial-3",
    name: "Emily White",
    title: "Owner, Boutique Threads",
    quote: "The customer support is exceptional. Whenever we've had a question, the Quip team has been responsive, knowledgeable, and genuinely helpful.",
  }
];

export function Testimonials() {
  return (
    <section id="testimonials" className="w-full py-20 md:py-32 bg-background bg-grid">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-headline text-foreground">Loved by Businesses Worldwide</h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg font-body text-muted-foreground">
            See what our satisfied customers have to say about their experience with Quip.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((testimonial) => (
              <Card key={testimonial.id} className="flex flex-col h-full bg-card/50 border-border hover:border-primary transition-all duration-300 transform hover:-translate-y-2">
                <CardContent className="flex flex-col flex-grow p-6">
                  <div className="flex mb-4">
                    {[...Array(5)].map((_, i) => <Star key={i} className="w-5 h-5 text-yellow-500 fill-yellow-500" />)}
                  </div>
                  <p className="font-body text-base italic text-muted-foreground mb-6 flex-grow">"{testimonial.quote}"</p>
                  <div className="flex items-center gap-4">
                    <Avatar className="w-12 h-12">
                       <AvatarImage src={`https://picsum.photos/seed/${testimonial.id}/100/100`} alt={testimonial.name} />
                       <AvatarFallback>{testimonial.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <div>
                      <h3 className="font-headline text-lg font-semibold text-foreground">{testimonial.name}</h3>
                      <p className="font-body text-sm text-muted-foreground">{testimonial.title}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
        </div>
      </div>
    </section>
  );
}
