"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Heart, Menu, Search, ShoppingBag, User, X } from "lucide-react";
import { company } from "@/data/company";
import { navigationLinks, offsetCategoryLinks } from "@/data/navigation";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { SearchBar } from "@/components/navbar/search-bar";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const { itemCount } = useCart();
  const { wishlist } = useWishlist();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className={cn("sticky top-0 z-50 transition-shadow duration-300", scrolled && "shadow-md")}>
      <div className="bg-primary px-4 py-1 text-center text-[11px] font-semibold tracking-[0.18em] text-primary-foreground sm:text-xs">
        FRESH FINDS. EVERYDAY VALUE.
      </div>

      <header className="border-b border-border bg-background">
        <Container>
          <div
            className={cn(
              "flex items-center gap-4 transition-all duration-300",
              scrolled ? "h-12 lg:h-13" : "h-14 lg:h-16"
            )}
          >
            <Link href="/" className="flex shrink-0 items-center">
              <Image
                src="/logo/logo.svg"
                alt={company.name}
                width={240}
                height={44}
                priority
                className={cn("w-auto transition-all", scrolled ? "h-8 sm:h-9" : "h-9 sm:h-10 lg:h-11")}
              />
            </Link>

            <nav className="hidden flex-1 justify-center lg:flex">
              <ul className="flex items-center gap-1">
                {navigationLinks.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="rounded-md px-3 py-2 font-heading text-sm font-medium text-foreground/80 transition-colors hover:text-primary"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="ml-auto flex items-center gap-0.5 sm:gap-1">
              <Button
                variant="ghost"
                size="icon"
                className="relative h-9 w-9"
                onClick={() => setSearchOpen((v) => !v)}
                aria-label="Search"
              >
                <Search className="h-[18px] w-[18px]" />
              </Button>

              <Button variant="ghost" size="icon" asChild className="relative hidden h-9 w-9 sm:inline-flex">
                <Link href="/wishlist" aria-label="Wishlist">
                  <Heart className="h-[18px] w-[18px]" />
                  {wishlist.length > 0 && (
                    <span className="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-white">
                      {wishlist.length}
                    </span>
                  )}
                </Link>
              </Button>

              <Button variant="ghost" size="icon" asChild className="hidden h-9 w-9 sm:inline-flex">
                <Link href="/profile" aria-label="Account">
                  <User className="h-[18px] w-[18px]" />
                </Link>
              </Button>

              <Button variant="ghost" size="icon" asChild className="relative h-9 w-9">
                <Link href="/cart" aria-label="Cart">
                  <ShoppingBag className="h-[18px] w-[18px]" />
                  {itemCount > 0 && (
                    <span className="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-charcoal text-[10px] font-bold text-white">
                      {itemCount}
                    </span>
                  )}
                </Link>
              </Button>

              <Button
                variant="ghost"
                size="icon"
                className="h-9 w-9 lg:hidden"
                onClick={() => setMobileOpen((v) => !v)}
                aria-label="Menu"
              >
                {mobileOpen ? <X className="h-[18px] w-[18px]" /> : <Menu className="h-[18px] w-[18px]" />}
              </Button>
            </div>
          </div>
        </Container>

        {searchOpen && (
          <div className="border-t border-border bg-card">
            <SearchBar onClose={() => setSearchOpen(false)} />
          </div>
        )}

        <div className="border-t border-border/70 bg-background/95">
          <Container>
            <div className="-mx-1 overflow-x-auto scrollbar-hide">
              <ul className="flex min-w-max items-center gap-1 py-2 pl-3 sm:pl-6 md:pl-10">
                {offsetCategoryLinks.map((link) => (
                  <li key={`${link.label}-${link.href}`}>
                    <Link
                      href={link.href}
                      className="inline-flex rounded-md px-2.5 py-1 text-[12px] font-medium tracking-wide text-muted-foreground transition-colors hover:bg-card hover:text-charcoal"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </Container>
        </div>

        {mobileOpen && (
          <div className="border-t border-border bg-card lg:hidden">
            <Container className="py-3">
              <ul className="space-y-0.5">
                {navigationLinks.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="block rounded-lg px-3 py-2.5 font-heading text-sm font-medium hover:bg-muted"
                      onClick={() => setMobileOpen(false)}
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link
                    href="/wishlist"
                    className="block rounded-lg px-3 py-2.5 text-sm font-medium hover:bg-muted"
                    onClick={() => setMobileOpen(false)}
                  >
                    Wishlist
                  </Link>
                </li>
                <li>
                  <Link
                    href="/profile"
                    className="block rounded-lg px-3 py-2.5 text-sm font-medium hover:bg-muted"
                    onClick={() => setMobileOpen(false)}
                  >
                    Account
                  </Link>
                </li>
              </ul>
            </Container>
          </div>
        )}
      </header>
    </div>
  );
}
