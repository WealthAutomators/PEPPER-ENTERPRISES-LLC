import {
  Feature,
  HeroSlide,
  PromoBanner,
} from "@/types";

export const heroSlides: HeroSlide[] = [
  {
    id: "1",
    image: "/hero/hero-1.jpg",
    headline: "A LITTLE\nMORE BOLD.",
    description:
      "Everyday products, useful upgrades and unexpected finds, all in one place.",
    ctaText: "SHOP THE COLLECTION",
    ctaLink: "/shop",
    secondaryCtaText: "SEE TODAY'S FINDS",
    secondaryCtaLink: "/new-arrivals",
  },
];

export const heroCutoutImage = "/hero/hero-cutout.jpg";

export const features: Feature[] = [
  {
    id: "1",
    icon: "layers",
    title: "More Choice",
    description: "A broad marketplace spanning home, travel, beauty, tech, and more.",
  },
  {
    id: "2",
    icon: "sparkles",
    title: "Smart Value",
    description: "Quality picks at prices that feel fair — without the noise.",
  },
  {
    id: "3",
    icon: "shopping-bag",
    title: "Easy Shopping",
    description: "Clear navigation, fast search, and a cart that just works.",
  },
  {
    id: "4",
    icon: "zap",
    title: "Fresh Finds",
    description: "New arrivals and curated edits that keep things interesting.",
  },
];

export const dealsEndTime = new Date(Date.now() + 1000 * 60 * 60 * 18).toISOString();

export const homepageDealsSlugs = [
  "ceramic-nonstick-skillet",
  "modular-usb-c-hub",
  "linen-duvet-cover",
  "packing-cubes-set",
  "bath-towel-set",
  "weighted-eye-mask",
] as const;

export const homepageBestsellerSlugs = [
  "portable-led-projector",
  "electric-kettle",
  "bath-towel-set",
  "yoga-mat",
  "air-fryer",
  "dog-bed",
  "canvas-weekend-tote",
  "immersion-blender-pro",
] as const;

export const homepageFeaturedSlugs = [
  "portable-led-projector",
  "ceramic-nonstick-skillet",
  "linen-duvet-cover",
  "clay-mask-trio",
  "desk-cable-tray",
  "camping-lantern-rechargeable",
  "magnetic-tile-set",
  "packing-cubes-set",
] as const;

export const homepagePepperPicksSlugs = [
  "portable-led-projector",
  "linen-duvet-cover",
  "clay-mask-trio",
  "interactive-puzzle-feeder",
  "neck-support-travel-pillow",
] as const;

export const homepageNewArrivalSlugs = [
  "modular-usb-c-hub",
  "bamboo-bath-mat",
  "mineral-lip-care-set",
  "underbed-storage-bins",
  "jump-rope-smart",
  "picnic-blanket-waterproof",
] as const;

export const shopByMoments = [
  {
    id: "1",
    title: "SLOW MORNING",
    description: "Soft light, better coffee, calmer starts.",
    image: "/banners/moment-morning.jpg",
    href: "/shop?search=morning",
  },
  {
    id: "2",
    title: "BUSY WORKDAY",
    description: "Desk upgrades that keep you moving.",
    image: "/banners/moment-work.jpg",
    href: "/categories/office-supplies",
  },
  {
    id: "3",
    title: "WEEKEND MODE",
    description: "Outdoor gear and easy reset energy.",
    image: "/banners/moment-weekend.jpg",
    href: "/categories/sports-outdoors",
  },
  {
    id: "4",
    title: "FRESH SPACE",
    description: "Storage, lighting, and room refreshes.",
    image: "/banners/moment-space.jpg",
    href: "/categories/storage-lighting",
  },
  {
    id: "5",
    title: "ON THE GO",
    description: "Travel kits built for lighter packing.",
    image: "/banners/moment-travel.jpg",
    href: "/categories/travel",
  },
  {
    id: "6",
    title: "FAMILY TIME",
    description: "Toys, games, and shared moments.",
    image: "/banners/moment-family.jpg",
    href: "/categories/toys-games",
  },
];

export const promotionalBanner: PromoBanner = {
  id: "1",
  title: "THE EVERYDAY EDIT",
  description:
    "Small upgrades. Better routines. More things you'll actually use.",
  buttonText: "SHOP THE EDIT",
  buttonLink: "/shop",
  image: "/banners/featured.jpg",
};

export const aboutSection = {
  title: "WHY PEPPER?",
  description:
    "PEPPER ENTERPRISES LLC is a confident modern marketplace — broad selection, clear value, and a shopping experience that feels fresh without the clutter.",
  checklist: [
    "Wide selection across everyday categories",
    "Smart pricing on useful upgrades",
    "Fresh finds added regularly",
    "Easy browsing from search to checkout",
  ],
  buttonText: "Learn More About Us",
  buttonLink: "/about",
  image: "/banners/about.jpg",
};

export const featuredCollection = {
  title: "THE EVERYDAY EDIT",
  description:
    "Small upgrades. Better routines. More things you'll actually use.",
  bannerImage: "/banners/featured.jpg",
  categorySlug: "home-kitchen",
};

export const bestSellerTabs = [
  { label: "All", slug: "all" },
  { label: "Electronics", slug: "electronics" },
  { label: "Home & Kitchen", slug: "home-kitchen" },
  { label: "Beauty", slug: "beauty" },
  { label: "Outdoor", slug: "sports-outdoors" },
];

export const newsletter = {
  title: "GET A LITTLE MORE.",
  description: "New arrivals, useful finds and deals worth checking out.",
  placeholder: "Enter your email address",
  buttonText: "Subscribe",
};

export const sortOptions = [
  { value: "featured", label: "Featured" },
  { value: "newest", label: "Newest" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
  { value: "rating", label: "Top Rated" },
];
