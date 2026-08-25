"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { heroCutoutImage, heroSlides } from "@/data/homepage";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";

export function HeroBanner() {
  const slide = heroSlides[0];

  return (
    <section className="relative overflow-hidden border-b border-border bg-background">
      <Container className="relative py-10 md:py-14 lg:py-16">
        <div className="relative z-10 max-w-4xl">
          <motion.span
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="inline-flex items-center rounded-sm bg-primary px-2.5 py-1 text-[11px] font-bold uppercase tracking-[0.18em] text-primary-foreground"
          >
            PEPPER / CURATED GOODS
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="font-display mt-5 text-[clamp(3.5rem,12vw,8.5rem)] leading-[0.88] text-charcoal"
          >
            {slide.headline.split("\n").map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.18 }}
            className="mt-5 max-w-md text-base text-muted-foreground md:text-lg"
          >
            {slide.description}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.28 }}
            className="mt-7 flex flex-wrap items-center gap-3"
          >
            <Button asChild size="lg" className="rounded-md px-7 font-heading font-semibold tracking-wide">
              <Link href={slide.ctaLink}>{slide.ctaText}</Link>
            </Button>
            {slide.secondaryCtaText && slide.secondaryCtaLink && (
              <Button
                asChild
                size="lg"
                variant="outline"
                className="rounded-md border-charcoal font-heading font-semibold tracking-wide"
              >
                <Link href={slide.secondaryCtaLink}>{slide.secondaryCtaText}</Link>
              </Button>
            )}
            <Link
              href="/shop"
              className="group ml-1 inline-flex h-12 items-center gap-2 rounded-full border border-border bg-card px-4 text-xs font-semibold uppercase tracking-[0.14em] text-charcoal transition-all hover:border-primary hover:text-primary"
            >
              More to discover
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.2 }}
          className="relative mt-10 md:mt-[-2.5rem] lg:mt-[-4rem]"
        >
          <div className="relative ml-auto aspect-[16/10] w-full overflow-hidden rounded-2xl md:w-[88%] lg:w-[78%]">
            <Image
              src={slide.image}
              alt="Pepper lifestyle collection"
              fill
              priority
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 78vw"
            />
            <div className="absolute inset-0 bg-gradient-to-tr from-charcoal/25 via-transparent to-transparent" />
          </div>

          <div className="absolute -left-2 bottom-6 w-[42%] max-w-[240px] overflow-hidden rounded-2xl border-4 border-background shadow-xl sm:left-4 sm:bottom-10 sm:w-[34%] md:left-[4%] md:max-w-[280px]">
            <div className="relative aspect-[4/5]">
              <Image
                src={heroCutoutImage}
                alt="Featured Pepper product"
                fill
                className="object-cover"
                sizes="280px"
              />
            </div>
          </div>

          <div className="absolute -right-3 top-6 hidden h-16 w-16 items-center justify-center rounded-full bg-accent text-[10px] font-bold uppercase leading-tight tracking-wide text-accent-foreground shadow-md sm:flex md:right-6 md:top-10 md:h-20 md:w-20 md:text-xs">
            Fresh
            <br />
            Edit
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
