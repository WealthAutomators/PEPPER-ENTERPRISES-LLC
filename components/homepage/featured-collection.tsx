"use client";

import Image from "next/image";
import Link from "next/link";
import { featuredCollection, homepageFeaturedSlugs } from "@/data/homepage";
import { getProductsBySlugs } from "@/data/products";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { ProductCard } from "@/components/product/product-card";

export function FeaturedCollection() {
  const products = getProductsBySlugs(homepageFeaturedSlugs).slice(0, 3);

  return (
    <section className="bg-card py-14 md:py-16">
      <Container>
        <div className="grid items-stretch gap-6 lg:grid-cols-12 lg:gap-8">
          <div className="relative overflow-hidden rounded-2xl lg:col-span-7">
            <div className="relative min-h-[360px] h-full lg:min-h-[520px]">
              <Image
                src={featuredCollection.bannerImage}
                alt={featuredCollection.title}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 58vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-charcoal/35 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-6 md:p-10">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-accent">Featured Collection</p>
                <h2 className="font-display mt-2 text-4xl text-white md:text-6xl">{featuredCollection.title}</h2>
                <p className="mt-3 max-w-md text-sm text-white/80 md:text-base">{featuredCollection.description}</p>
                <Button asChild size="lg" className="mt-6 rounded-md font-heading font-semibold tracking-wide">
                  <Link href={featuredCollection.categorySlug ? `/categories/${featuredCollection.categorySlug}` : "/shop"}>
                    SHOP THE EDIT
                  </Link>
                </Button>
              </div>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-3 lg:col-span-5 lg:grid-cols-1">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
