"use client";

import { homepagePepperPicksSlugs } from "@/data/homepage";
import { getProductsBySlugs } from "@/data/products";
import { Container } from "@/components/ui/container";
import { ProductCard } from "@/components/product/product-card";

export function PepperPicks() {
  const products = getProductsBySlugs(homepagePepperPicksSlugs);
  if (products.length < 5) return null;

  const [hero, midA, midB, smallA, smallB] = products;

  return (
    <section className="py-14 md:py-18">
      <Container>
        <div className="mb-8 max-w-xl">
          <h2 className="font-display text-4xl text-charcoal md:text-5xl">PEPPER PICKS</h2>
          <p className="mt-2 text-muted-foreground">A few things we&apos;re especially into right now.</p>
        </div>

        <div className="grid gap-4 md:grid-cols-12 md:gap-5">
          <div className="md:col-span-6 md:row-span-2">
            <ProductCard product={hero} className="h-full" />
          </div>
          <div className="md:col-span-3">
            <ProductCard product={midA} />
          </div>
          <div className="md:col-span-3">
            <ProductCard product={midB} />
          </div>
          <div className="md:col-span-3">
            <ProductCard product={smallA} />
          </div>
          <div className="md:col-span-3">
            <ProductCard product={smallB} />
          </div>
        </div>
      </Container>
    </section>
  );
}
