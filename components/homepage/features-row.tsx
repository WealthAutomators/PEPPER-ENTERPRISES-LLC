import { Layers, ShoppingBag, Sparkles, Zap } from "lucide-react";
import { features } from "@/data/homepage";
import { Container } from "@/components/ui/container";

const iconMap = {
  layers: Layers,
  sparkles: Sparkles,
  "shopping-bag": ShoppingBag,
  zap: Zap,
};

export function FeaturesRow() {
  return (
    <section className="border-y border-border bg-card py-14 md:py-16">
      <Container>
        <div className="mb-10 max-w-xl">
          <h2 className="font-display text-4xl text-charcoal md:text-5xl">WHY PEPPER?</h2>
          <p className="mt-2 text-muted-foreground">A cleaner way to shop a broader marketplace.</p>
        </div>
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => {
            const Icon = iconMap[feature.icon as keyof typeof iconMap] || Sparkles;
            return (
              <div key={feature.id} className="border-l border-border pl-5">
                <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-md bg-primary/10">
                  <Icon className="h-5 w-5 text-primary" />
                </div>
                <h3 className="font-heading text-base font-semibold text-charcoal">{feature.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{feature.description}</p>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
