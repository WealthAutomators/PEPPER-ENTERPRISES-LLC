"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { quickShopCategories } from "@/data/navigation";
import { Container } from "@/components/ui/container";

export function CategoryCarousel() {
  return (
    <section className="border-b border-border bg-card py-10 md:py-12">
      <Container>
        <div className="mb-6 flex items-end justify-between gap-4">
          <h2 className="font-display text-4xl text-charcoal md:text-5xl">SHOP QUICK</h2>
          <Link href="/categories" className="hidden text-sm font-medium text-primary hover:underline sm:inline">
            All categories →
          </Link>
        </div>

        <div className="-mx-1 overflow-x-auto scrollbar-hide">
          <div className="flex min-w-max gap-3 px-1 pb-2">
            {quickShopCategories.map((category) => (
              <Link
                key={category.label}
                href={category.href}
                className="group flex w-[150px] flex-col gap-3 sm:w-[170px]"
              >
                <div className="relative aspect-[5/4] overflow-hidden rounded-lg border border-border bg-muted">
                  <Image
                    src={category.image}
                    alt={category.label}
                    fill
                    className="object-cover opacity-90 transition-all duration-500 group-hover:scale-105 group-hover:opacity-100"
                    sizes="170px"
                  />
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-heading text-sm font-semibold text-charcoal transition-transform duration-300 group-hover:translate-x-0.5">
                    {category.label}
                  </span>
                  <ArrowRight className="h-3.5 w-3.5 text-muted-foreground transition-all duration-300 group-hover:translate-x-1 group-hover:text-primary" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
