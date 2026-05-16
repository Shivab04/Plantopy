// ============================================================================
// Configuration File for Plantopy Website
// ============================================================================
// Urban Farming Experience Platform - 12-Hour "Sukoon" Farm Staycations

// Hero Section Configuration
export interface HeroConfig {
  subtitle: string;
  titleLine1: string;
  titleLine2: string;
  tagline: string;
  chocolateText: string;
  ctaText: string;
  heroImage: string;
  leafImages: [string, string];
}

export const heroConfig: HeroConfig = {
  subtitle: "Urban Farming Experience",
  titleLine1: "PLANTOPY",
  titleLine2: "SUKOON",
  tagline: "Reconnect with Nature · Find Your Peace",
  chocolateText: "12-Hour Farm Staycations Near Your City",
  ctaText: "Explore Experiences",
  heroImage: "images/hero_farm.webp",
  leafImages: ["images/leaf_1.webp", "images/leaf_2.webp"],
};

// Story Section Configuration
export interface StoryStatConfig {
  value: string;
  label: string;
}

export interface StoryConfig {
  label: string;
  heading: string[];
  headingAccent: string;
  paragraphs: string[];
  stats: StoryStatConfig[];
  storyImage: string;
}

export const storyConfig: StoryConfig = {
  label: "Our Story",
  heading: ["Reconnect with the", "Soil"],
  headingAccent: "Find Sukoon",
  paragraphs: [
    "Plantopy was born from a simple observation: urban dwellers are increasingly disconnected from nature, leading to burnout and stress. We bridge this gap by transforming existing farms near major Indian cities into peaceful sanctuaries.",
    "Our name combines 'Plant' and 'Canopy' - representing the protective, nurturing embrace of nature. 'Sukoon' (सुकून) is the peace we promise every visitor who steps onto our partner farms.",
    "We partner with local farmers who have underutilized land, creating a win-win: farmers earn additional income, and city dwellers find their escape from urban chaos."
  ],
  stats: [
    { value: "100+", label: "Happy Visitors" },
    { value: "12", label: "Hours of Sukoon" }
  ],
  storyImage: "images/story_farm.webp",
};

// Product Section Configuration - 12-Hour Experience
export interface ProductConfig {
  label: string;
  heading: string[];
  headingAccent: string;
  productTitle: string;
  description: string;
  features: string[];
  price: string;
  priceLabel: string;
  specs: string;
  specsLabel: string;
  ctaPrimary: string;
  ctaPrimaryLink: string;
  ctaSecondary: string;
  productImage: string;
}

export const productConfig: ProductConfig = {
  label: "The Experience",
  heading: ["12-Hour"],
  headingAccent: "Farm Staycation",
  productTitle: "Full Day of Sukoon",
  description: "Escape the city for a complete 12-hour farm experience. From sunrise to starlight, immerse yourself in nature, learn about sustainable farming, enjoy farm-to-table meals, and rediscover the peace that comes from connecting with the earth.",
  features: [
    "Morning farm activities & harvesting",
    "Farm-to-table breakfast & lunch",
    "Hands-on gardening workshops",
    "Nature walks",
    "Evening bonfire & stargazing",
    "All safety equipment & guidance"
  ],
  price: "₹1,499",
  priceLabel: "Per Person",
  specs: "8 AM - 8 PM",
  specsLabel: "Duration",
  ctaPrimary: "Book Now",
  ctaPrimaryLink: "https://wa.me/917416455252?text=Hi%20Plantopy!%20I'd%20like%20to%20book%20a%20farm%20staycation.",
  ctaSecondary: "View Schedule",
  productImage: "images/experience_package.webp",
};

// Explore Section Configuration - Interactive Farm Hotspots
export interface HotspotConfig {
  id: string;
  x: number;
  y: number;
  title: string;
  description: string;
  iconType: "bird" | "pawprint" | "treepine" | "flower";
  image: string;
}

export interface ExploreConfig {
  label: string;
  heading: string[];
  headingAccent: string;
  description: string;
  hint: string;
  exploreImage: string;
  hotspots: HotspotConfig[];
}

export const exploreConfig: ExploreConfig = {
  label: "Interactive Experience",
  heading: ["Explore the"],
  headingAccent: "Farm",
  description: "Discover what awaits you at our partner farms. Click on the hotspots to learn more about each activity and experience.",
  hint: "Click the spots to explore more",
  exploreImage: "images/explore_farm.webp",
  hotspots: [
    {
      id: "harvesting",
      x: 25,
      y: 60,
      title: "Organic Harvesting",
      description: "Get your hands dirty! Learn to harvest seasonal vegetables and fruits using traditional, sustainable methods.",
      iconType: "treepine",
      image: "images/harvesting.webp"
    },
    {
      id: "cooking",
      x: 70,
      y: 45,
      title: "Farm-to-Table Cooking",
      description: "Join our farm chefs in preparing delicious meals using ingredients picked fresh from the fields. Learn traditional recipes and cooking techniques.",
      iconType: "flower",
      image: "images/cooking.webp"
    },
    {
      id: "bonfire",
      x: 80,
      y: 70,
      title: "Evening Bonfire",
      description: "As the sun sets, gather around the bonfire for stories, music, and stargazing. The perfect end to a day of Sukoon.",
      iconType: "pawprint",
      image: "images/bonfire.webp"
    }
  ],
};

// Tasting Section Configuration - Corporate Packages
export interface TastingCardConfig {
  iconType: "eye" | "wind" | "sparkles";
  title: string;
  description: string;
  notes: string[];
}

export interface FlavorBarConfig {
  label: string;
  value: number;
  color: string;
}

export interface TastingConfig {
  label: string;
  heading: string[];
  headingAccent: string;
  description: string;
  tastingCards: TastingCardConfig[];
  flavorWheel: {
    title: string;
    description: string;
    tags: string[];
    bars: FlavorBarConfig[];
  };
}

export const tastingConfig: TastingConfig = {
  label: "Corporate Packages",
  heading: ["Team"],
  headingAccent: "Building",
  description: "Move beyond traditional resort outings. Our corporate packages offer purposeful team building through sustainable agriculture experiences, perfect for HR departments focused on ESG and employee wellness.",
  tastingCards: [
    {
      iconType: "eye",
      title: "Team Activities",
      description: "Collaborative farming tasks that build communication and trust",
      notes: ["Group harvesting challenges", "Team cooking competitions", "Problem-solving activities"]
    },
    {
      iconType: "wind",
      title: "Wellness Focus",
      description: "Designed to reduce stress and improve mental health",
      notes: ["Meditation sessions", "Nature therapy walks", "Digital detox environment"]
    },
    {
      iconType: "sparkles",
      title: "ESG Alignment",
      description: "Demonstrate your company's commitment to sustainability",
      notes: ["Sustainability workshops", "Carbon footprint discussions", "CSR activity options"]
    }
  ],
  flavorWheel: {
    title: "",
    description: "",
    tags: [],
    bars: []
  }
};

// Footer Section Configuration
export interface SocialLinkConfig {
  platform: "instagram" | "facebook" | "twitter";
  href: string;
}

export interface NavLinkConfig {
  label: string;
  href: string;
}

export interface PolicyLinkConfig {
  label: string;
  href: string;
}

export interface FooterConfig {
  brandName: string;
  brandTagline: string;
  brandDescription: string;
  socialLinks: SocialLinkConfig[];
  navSectionTitle: string;
  navLinks: NavLinkConfig[];
  contactSectionTitle: string;
  contactAddress: string;
  contactPhone: string;
  contactEmail: string;
  newsletterTitle: string;
  newsletterDescription: string;
  newsletterPlaceholder: string;
  newsletterButton: string;
  copyright: string;
  policyLinks: PolicyLinkConfig[];
}

export const footerConfig: FooterConfig = {
  brandName: "PLANTOPY",
  brandTagline: "Find Your Sukoon",
  brandDescription: "Transforming underutilized farms into peaceful urban escapes. Reconnect with nature, one day at a time.",
  socialLinks: [
    { platform: "instagram", href: " " },
    { platform: "facebook", href: " " },
    { platform: "twitter", href: " " }
  ],
  navSectionTitle: "Quick Links",
  navLinks: [
    { label: "Home", href: "#hero" },
    { label: "Our Story", href: "#story" },
    { label: "Experiences", href: "#product" },
    { label: "Explore Farms", href: "#explore" },
    { label: "Corporate", href: "#tasting" }
  ],
  contactSectionTitle: "Contact Us",
  contactAddress: "Plantopy, Hyderabad\nTelangana 500097",
  contactPhone: "+91 7416455252",
  contactEmail: "hello@plantopy.in",
  newsletterTitle: "Stay Connected",
  newsletterDescription: "Subscribe for updates on new farm partners, seasonal experiences, and exclusive offers.",
  newsletterPlaceholder: "Enter your email",
  newsletterButton: "Subscribe",
  copyright: "© 2026 Plantopy. All rights reserved.",
  policyLinks: [
    { label: "Privacy Policy", href: "#" },
    { label: "Terms of Service", href: "#" },
    { label: "Cancellation Policy", href: "#" }
  ],
};

// Site Metadata
export interface SiteConfig {
  title: string;
  description: string;
  language: string;
}

export const siteConfig: SiteConfig = {
  title: "Plantopy - Find Your Sukoon | Urban Farming Experiences",
  description: "Escape the city with Plantopy's 12-hour farm staycations. Experience Sukoon (peace) through hands-on farming, farm-to-table meals, and nature activities near Hyderabad.",
  language: "en",
};
