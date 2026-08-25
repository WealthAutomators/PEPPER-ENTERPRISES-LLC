"use client";

import Image from "next/image";
import Link from "next/link";
import { dealsEndTime, homepageDealsSlugs } from "@/data/homepage";
import { getProductsBySlugs } from "@/data/products";
import { formatPrice, calculateDiscount } from "@/lib/format";
import { Container } from "@/components/ui/container";
import { CountdownTimer } from "@/components/ui/countdown-timer";
import { Button } from "@/components/ui/button";
import { useCart } from "@/context/CartContext";

export function DealsOfTheDay() {
  const deals = getProductsBySlugs(homepageDealsSlugs).slice(0, 4);
  const { addToCart } = useCart();
  const spotlight = deals[0];

  return (
    <section className="bg-charcoal py-14 text-white md:py-16">
      <Container>
        <div className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-accent">Limited Window</p>
            <h2 className="font-display mt-2 text-4xl md:text-6xl">HOT RIGHT NOW</h2>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-sm text-white/60">Ends in</span>
            <div className="rounded-md border border-white/15 bg-white/5 px-3 py-2">
              <CountdownTimer endTime={dealsEndTime} />
            </div>
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-12">
          {spotlight && (
            <div className="overflow-hidden rounded-2xl border border-white/10 bg-white/5 lg:col-span-5">
              <div className="relative aspect-[4/3]">
                <Image src={spotlight.images[0]} alt={spotlight.name} fill className="object-cover" sizes="40vw" />
                {spotlight.salePrice && (
                  <span className="absolute left-4 top-4 rounded-md bg-primary px-2.5 py-1 text-xs font-bold text-white">
                    -{calculateDiscount(spotlight.price, spotlight.salePrice)}%
                  </span>
                )}
              </div>
              <div className="p-6">
                <h3 className="font-heading text-xl font-semibold">{spotlight.name}</h3>
                <div className="mt-3 flex items-center gap-3">
                  <span className="text-2xl font-bold text-accent">
                    {formatPrice(spotlight.salePrice ?? spotlight.price)}
                  </span>
                  {spotlight.salePrice && (
                    <span className="text-sm text-white/45 line-through">{formatPrice(spotlight.price)}</span>
                  )}
                </div>
                <Button
                  className="mt-5 w-full rounded-md font-heading font-semibold"
                  onClick={() => addToCart(spotlight)}
                >
                  Add to Cart
                </Button>
              </div>
            </div>
          )}

          <div className="grid gap-4 sm:grid-cols-3 lg:col-span-7">
            {deals.slice(1).map((product) => (
              <div key={product.id} className="overflow-hidden rounded-xl border border-white/10 bg-white/5">
                <Link href={`/product/${product.slug}`} className="relative block aspect-square">
                  <Image src={product.images[0]} alt={product.name} fill className="object-cover" sizes="25vw" />
                  {product.salePrice && (
                    <span className="absolute left-3 top-3 rounded bg-accent px-2 py-0.5 text-[11px] font-bold text-accent-foreground">
                      -{calculateDiscount(product.price, product.salePrice)}%
                    </span>
                  )}
                </Link>
                <div className="p-4">
                  <Link href={`/product/${product.slug}`} className="font-heading text-sm font-semibold hover:text-accent">
                    {product.name}
                  </Link>
                  <div className="mt-2 flex items-center gap-2">
                    <span className="font-bold text-accent">{formatPrice(product.salePrice ?? product.price)}</span>
                    {product.salePrice && (
                      <span className="text-xs text-white/40 line-through">{formatPrice(product.price)}</span>
                    )}
                  </div>
                  <Button
                    size="sm"
                    className="mt-3 w-full rounded-md"
                    onClick={() => addToCart(product)}
                  >
                    Add to Cart
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
