"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { shopByMoments } from "@/data/homepage";
import { Container } from "@/components/ui/container";
import { cn } from "@/lib/utils";

const sizeClasses = [
  "md:col-span-7 md:row-span-2 min-h-[320px] md:min-h-[480px]",
  "md:col-span-5 min-h-[220px]",
  "md:col-span-5 min-h-[220px]",
  "md:col-span-4 min-h-[240px]",
  "md:col-span-4 min-h-[240px]",
  "md:col-span-4 min-h-[240px]",
];

export function ShopByMoment() {
  return (
    <section className="bg-card py-14 md:py-16">
      <Container>
        <div className="mb-8">
          <h2 className="font-display text-4xl text-charcoal md:text-5xl">MADE FOR THE MOMENT</h2>
          <p className="mt-2 max-w-lg text-muted-foreground">Lifestyle edits for how you actually shop.</p>
        </div>

        <div className="grid gap-4 md:grid-cols-12">
          {shopByMoments.map((moment, index) => (
            <Link
              key={moment.id}
              href={moment.href}
              className={cn(
                "group relative overflow-hidden rounded-2xl",
                sizeClasses[index] || "md:col-span-4 min-h-[220px]"
              )}
            >
              <Image
                src={moment.image}
                alt={moment.title}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-charcoal/25 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-5 md:p-6">
                <div>
                  <h3 className="font-display text-2xl text-white md:text-3xl">{moment.title}</h3>
                  <p className="mt-1 text-sm text-white/75">{moment.description}</p>
                </div>
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur transition-colors group-hover:bg-primary">
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
}
