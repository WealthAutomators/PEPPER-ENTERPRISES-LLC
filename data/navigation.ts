import { NavLink } from "@/types";
import { categories } from "./categories";

export const navigationLinks: NavLink[] = [
  { label: "Shop", href: "/shop" },
  { label: "New Arrivals", href: "/new-arrivals" },
  { label: "Collections", href: "/categories" },
  { label: "Best Sellers", href: "/best-sellers" },
  { label: "Deals", href: "/shop?sale=true" },
];

export const offsetCategoryLinks: NavLink[] = [
  { label: "Electronics", href: "/categories/electronics" },
  { label: "Home", href: "/categories/home-kitchen" },
  { label: "Kitchen", href: "/categories/home-kitchen" },
  { label: "Beauty", href: "/categories/beauty" },
  { label: "Workspace", href: "/categories/office-supplies" },
  { label: "Family", href: "/categories/baby-products" },
  { label: "Outdoor", href: "/categories/sports-outdoors" },
  { label: "Travel", href: "/categories/travel" },
  { label: "Pets", href: "/categories/pet-supplies" },
  { label: "Wellness", href: "/categories/health-wellness" },
];

export const quickShopCategories = [
  { label: "Electronics", href: "/categories/electronics", image: "/categories/electronics.jpg" },
  { label: "Home & Kitchen", href: "/categories/home-kitchen", image: "/categories/home-kitchen.jpg" },
  { label: "Bathroom", href: "/categories/bathroom", image: "/categories/bathroom.jpg" },
  { label: "Beauty", href: "/categories/beauty", image: "/categories/beauty.jpg" },
  { label: "Office", href: "/categories/office-supplies", image: "/categories/office-supplies.jpg" },
  { label: "Family", href: "/categories/baby-products", image: "/categories/baby-products.jpg" },
  { label: "Sports", href: "/categories/sports-outdoors", image: "/categories/sports-outdoors.jpg" },
  { label: "Outdoor", href: "/categories/sports-outdoors", image: "/categories/sports-outdoors.jpg" },
  { label: "Pets", href: "/categories/pet-supplies", image: "/categories/pet-supplies.jpg" },
  { label: "Travel", href: "/categories/travel", image: "/categories/travel.jpg" },
  { label: "Toys", href: "/categories/toys-games", image: "/categories/toys-games.jpg" },
  { label: "Wellness", href: "/categories/health-wellness", image: "/categories/health-wellness.jpg" },
];

export const footerLinks = {
  shop: [
    { label: "All Products", href: "/shop" },
    { label: "New Arrivals", href: "/new-arrivals" },
    { label: "Best Sellers", href: "/best-sellers" },
    { label: "Deals", href: "/shop?sale=true" },
  ],
  categories: categories.slice(0, 8).map((c) => ({
    label: c.name,
    href: `/categories/${c.slug}`,
  })),
  customerCare: [
    { label: "Track Order", href: "/track-order" },
    { label: "Returns", href: "/returns" },
    { label: "Shipping Policy", href: "/shipping" },
    { label: "FAQs", href: "/faq" },
    { label: "Support", href: "/contact" },
  ],
  company: [
    { label: "About Us", href: "/about" },
    { label: "Contact Us", href: "/contact" },
    { label: "Careers", href: "/contact" },
  ],
  policies: [
    { label: "Privacy Policy", href: "/privacy" },
    { label: "Terms & Conditions", href: "/terms" },
    { label: "Refund Policy", href: "/refund" },
  ],
};

export const paymentMethods = [
  { name: "Visa", icon: "/payments/visa.svg" },
  { name: "Mastercard", icon: "/payments/mastercard.svg" },
  { name: "Amex", icon: "/payments/amex.svg" },
  { name: "PayPal", icon: "/payments/paypal.svg" },
  { name: "Apple Pay", icon: "/payments/apple-pay.svg" },
];
