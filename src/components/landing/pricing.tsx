import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Check } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const plans = [
  {
    name: "Starter",
    price: "49",
    description: "For new roasteries getting off the ground.",
    features: ["Stock Management", "Roast Logging", "Basic Reporting"],
    popular: false,
  },
  {
    name: "Professional",
    price: "99",
    description: "For growing businesses that need more power.",
    features: ["All Starter Features", "Sales Management", "Advanced Analytics", "Team Access (3 Users)"],
    popular: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    description: "For large-scale operations with custom needs.",
    features: ["All Professional Features", "API Access", "Dedicated Support", "Unlimited Users"],
    popular: false,
  }
];

export function Pricing() {
  return (
    <section id="pricing" className="w-full py-20 md:py-32 bg-background">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-headline text-primary">Find the Perfect Plan</h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg font-body text-muted-foreground">
            Choose a plan that scales with your business.
          </p>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-center max-w-5xl mx-auto">
          {plans.map((plan) => (
            <Card key={plan.name} className={`flex flex-col h-full shadow-lg transition-all duration-300 ${plan.popular ? 'border-primary border-2 scale-105' : 'hover:scale-105'}`}>
              <CardHeader className="text-center relative">
                {plan.popular && <Badge className="absolute top-0 right-4">Most Popular</Badge>}
                <CardTitle className="font-headline text-3xl">{plan.name}</CardTitle>
                <CardDescription className="font-body pt-2">{plan.description}</CardDescription>
                <div className="pt-4">
                  <span className="text-5xl font-bold font-headline text-primary">{plan.price === 'Custom' ? plan.price : `$${plan.price}`}</span>
                  {plan.price !== 'Custom' && <span className="text-muted-foreground">/month</span>}
                </div>
              </CardHeader>
              <CardContent className="flex-grow">
                <ul className="space-y-3">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-3">
                      <Check className="w-5 h-5 text-green-600" />
                      <span className="font-body">{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
              <CardFooter>
                <Button className="w-full" variant={plan.popular ? 'default' : 'secondary'}>
                  {plan.name === 'Enterprise' ? 'Contact Sales' : 'Choose Plan'}
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
