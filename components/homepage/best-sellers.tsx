"use client";

import { homepageBestsellerSlugs } from "@/data/homepage";
import { getProductsBySlugs } from "@/data/products";
import { Container } from "@/components/ui/container";
import { ProductCard } from "@/components/product/product-card";
import Link from "next/link";

export function BestSellers() {
  const products = getProductsBySlugs(homepageBestsellerSlugs);
  const [featured, ...rest] = products;

  return (
    <section className="py-14 md:py-16">
      <Container>
        <div className="mb-8 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="font-display text-4xl text-charcoal md:text-5xl">EVERYONE&apos;S FAVORITES</h2>
            <p className="mt-2 text-muted-foreground">The picks people keep coming back for.</p>
          </div>
          <Link href="/best-sellers" className="text-sm font-medium text-primary hover:underline">
            View all →
          </Link>
        </div>

        <div className="grid gap-4 md:grid-cols-12 md:gap-5">
          {featured && (
            <div className="md:col-span-5">
              <ProductCard product={featured} />
            </div>
          )}
          <div className="grid grid-cols-2 gap-4 md:col-span-7 md:grid-cols-3">
            {rest.slice(0, 6).map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
