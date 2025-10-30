import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { BarChart, Boxes, Flame, TrendingUp, Banknote, Coffee } from "lucide-react";

const features = [
  {
    icon: <BarChart className="w-10 h-10 text-primary" />,
    title: "Dynamic Dashboard",
    description: "Get a real-time overview of your business with our customizable and insightful dashboard.",
  },
  {
    icon: <Boxes className="w-10 h-10 text-primary" />,
    title: "Stock Management",
    description: "Track your green beans, roasted coffee, and packaging materials effortlessly.",
  },
  {
    icon: <Flame className="w-10 h-10 text-primary" />,
    title: "Roasting Management",
    description: "Log your roast profiles, track consistency, and analyze results to perfect your craft.",
  },
  {
    icon: <TrendingUp className="w-10 h-10 text-primary" />,
    title: "Sales Management",
    description: "Manage wholesale and retail orders, track payments, and generate invoices in one place.",
  },
  {
    icon: <Banknote className="w-10 h-10 text-primary" />,
    title: "Financial Management",
    description: "Integrate with your accounting software and get a clear picture of your financial health.",
  },
  {
    icon: <Coffee className="w-10 h-10 text-primary" />,
    title: "Cupping & Quality Control",
    description: "Organize cupping sessions, record sensory data, and maintain the highest quality standards.",
  }
];

export function Features() {
  return (
    <section id="features" className="w-full py-20 md:py-32 bg-background">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-headline text-primary">Powerful Features for Your Roastery</h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg font-body text-muted-foreground">
            Everything you need to run a successful coffee business, all in one platform.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <Card key={index} className="bg-card hover:shadow-xl transition-shadow duration-300 transform hover:-translate-y-2">
              <CardHeader className="items-center text-center">
                <div className="p-4 bg-primary/10 rounded-full mb-4">
                  {feature.icon}
                </div>
                <CardTitle className="font-headline text-2xl">{feature.title}</CardTitle>
                <CardDescription className="font-body text-base text-balance pt-2">
                  {feature.description}
                </CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
