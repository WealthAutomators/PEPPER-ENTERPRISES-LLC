import { HeroBanner } from "@/components/homepage/hero-banner";
import { CategoryCarousel } from "@/components/homepage/category-carousel";
import { PepperPicks } from "@/components/homepage/pepper-picks";
import { FeaturedCollection } from "@/components/homepage/featured-collection";
import { NewArrivals } from "@/components/homepage/new-arrivals";
import { ShopByMoment } from "@/components/homepage/shop-by-moment";
import { BestSellers } from "@/components/homepage/best-sellers";
import { DealsOfTheDay } from "@/components/homepage/deals-of-the-day";
import { CustomerReviews } from "@/components/homepage/customer-reviews";
import { FeaturesRow } from "@/components/homepage/features-row";
import { Newsletter } from "@/components/homepage/newsletter";

export default function HomePage() {
  return (
    <>
      <HeroBanner />
      <CategoryCarousel />
      <PepperPicks />
      <FeaturedCollection />
      <NewArrivals />
      <ShopByMoment />
      <BestSellers />
      <DealsOfTheDay />
      <CustomerReviews />
      <FeaturesRow />
      <Newsletter />
    </>
  );
}
