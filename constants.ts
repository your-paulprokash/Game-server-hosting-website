import { 
  Cpu, 
  Shield, 
  Zap, 
  Globe, 
  Clock, 
  Headphones,
  Box,
  Hammer,
  Car
} from 'lucide-react';
import { FeatureItem, GameInfo, GamePlans, FaqItem, LocationItem } from './types';

// ==================================================================================
// 1. GLOBAL SITE CONFIGURATION
// Edit your website name, links, and backend URLs here.
// ==================================================================================
export const SITE_CONFIG = {
  name: "Zyronodes",
  description: "Premium game server hosting for Minecraft, Rust, Valheim, and FiveM. High performance, DDoS protection, and instant setup.",
  
  // Backend & Panel URLs
  urls: {
    whmcs: "https://billing.yourdomain.com",       // Link to your WHMCS / Billing Area
    pterodactyl: "https://panel.yourdomain.com",   // Link to your Pterodactyl Panel
    useMockData: true,                             // Set to false when real backend is connected
  },

  // Contact & Social Links
  links: {
    discord: "https://discord.gg/yourinvite",
    email: "support@zyronodes.com",
    facebook: "https://facebook.com",
    instagram: "https://instagram.com",
    twitter: "https://twitter.com",
  }
};

// ==================================================================================
// 2. HERO SECTION
// Edit the main landing text and buttons here.
// ==================================================================================
export const HERO_CONTENT = {
  badge: "New High Performance Nodes Available",
  titlePrefix: "Unleash",
  titleHighlight: "Your Potential.",
  description: "Deploy premium game servers in seconds. Experience the raw power of dedicated Ryzen 9 processors and our 12Tbps global network.",
  primaryButton: "Start Hosting",
  secondaryButton: "View Features"
};

// ==================================================================================
// 3. SUPPORTED GAMES
// Edit images, descriptions, and colors for the games you host.
// ==================================================================================
export const GAMES: GameInfo[] = [
  {
    id: 'minecraft',
    name: 'Minecraft',
    slug: 'minecraft',
    icon: Box,
    description: 'Create your world with infinite possibilities. Supports Spigot, Paper, Forge, and Fabric.',
    image: 'https://storyblok.shockbyte.com/f/296405/504x756/45ee85413c/minecraft.jpg/m/208x0', 
    color: 'from-green-500 to-emerald-700'
  },
  {
    id: 'rust',
    name: 'Rust',
    slug: 'rust',
    icon: Hammer,
    description: 'Survive the harsh wilderness. High performance servers for high entity counts.',
    image: 'https://storyblok.shockbyte.com/f/296405/899x1200/aa52d33078/co6mrg.webp/m/208x0',
    color: 'from-orange-500 to-red-700'
  },
  {
    id: 'valheim',
    name: 'Valheim',
    slug: 'valheim',
    icon: Globe,
    description: 'Conquer the purgatory with friends. Lag-free exploring and building.',
    image: 'https://storyblok.shockbyte.com/f/296405/600x900/7942a04112/valheimserverhosting1719929451101.webp/m/208x0',
    color: 'from-teal-500 to-cyan-700'
  },
  {
    id: 'fivem',
    name: 'FiveM',
    slug: 'fivem',
    icon: Car,
    description: 'Host your own GTA V roleplay server with custom assets and scripts.',
    image: 'https://storyblok.shockbyte.com/f/296405/659x864/1d28c36a24/fivem-cover-image-vertical-1.webp/m/208x0',
    color: 'from-purple-500 to-indigo-700'
  }
];

// ==================================================================================
// 4. SERVER PLANS
// Edit pricing, specs, features, and WHMCS links here.
// ==================================================================================
export const PLANS: GamePlans = {
  minecraft: [
    {
      id: 'mc-dirt',
      name: 'Dirt Plan',
      ram: '4GB',
      slots: 'Unlimited',
      price: 9.99,
      cpu: 'Ryzen 9 7950X (1 vCore)',
      url: 'https://billing.yourdomain.com/cart.php?a=add&pid=1', // REPLACE THIS LINK
      features: [
        { text: 'Unlimited NVMe Storage', included: true },
        { text: 'DDoS Protection', included: true },
        { text: 'Modpack Installer', included: true },
        { text: 'Dedicated IP', included: false },
      ]
    },
    {
      id: 'mc-stone',
      name: 'Stone Plan',
      ram: '8GB',
      slots: 'Unlimited',
      price: 18.99,
      cpu: 'Ryzen 9 7950X (2 vCore)',
      recommended: true,
      url: 'https://billing.yourdomain.com/cart.php?a=add&pid=2', // REPLACE THIS LINK
      features: [
        { text: 'Unlimited NVMe Storage', included: true },
        { text: 'DDoS Protection', included: true },
        { text: 'Modpack Installer', included: true },
        { text: 'Dedicated IP', included: true },
      ]
    },
    {
      id: 'mc-obsidian',
      name: 'Obsidian Plan',
      ram: '16GB',
      slots: 'Unlimited',
      price: 34.99,
      cpu: 'Ryzen 9 7950X (4 vCore)',
      url: 'https://billing.yourdomain.com/cart.php?a=add&pid=3', // REPLACE THIS LINK
      features: [
        { text: 'Unlimited NVMe Storage', included: true },
        { text: 'DDoS Protection', included: true },
        { text: 'Modpack Installer', included: true },
        { text: 'Dedicated IP', included: true },
      ]
    }
  ],
  rust: [
    {
      id: 'rust-starter',
      name: 'Survivor',
      ram: '8GB',
      slots: '50',
      price: 14.99,
      cpu: 'i9-13900K (2 vCore)',
      url: 'https://billing.yourdomain.com/cart.php?a=add&pid=4', // REPLACE THIS LINK
      features: [
        { text: 'Oxide/UMod Support', included: true },
        { text: 'Procedural Maps', included: true },
        { text: 'Automated Wipes', included: false },
      ]
    },
    {
      id: 'rust-pro',
      name: 'Raider',
      ram: '16GB',
      slots: '150',
      price: 29.99,
      cpu: 'i9-13900K (4 vCore)',
      recommended: true,
      url: 'https://billing.yourdomain.com/cart.php?a=add&pid=5', // REPLACE THIS LINK
      features: [
        { text: 'Oxide/UMod Support', included: true },
        { text: 'Procedural Maps', included: true },
        { text: 'Automated Wipes', included: true },
      ]
    },
    {
      id: 'rust-zerg',
      name: 'Zerg',
      ram: '32GB',
      slots: '500',
      price: 59.99,
      cpu: 'i9-13900K (Dedicated)',
      url: 'https://billing.yourdomain.com/cart.php?a=add&pid=6', // REPLACE THIS LINK
      features: [
        { text: 'Oxide/UMod Support', included: true },
        { text: 'Procedural Maps', included: true },
        { text: 'Automated Wipes', included: true },
      ]
    }
  ],
  valheim: [
    {
      id: 'val-basic',
      name: 'Viking',
      ram: '4GB',
      slots: '10',
      price: 12.99,
      cpu: 'Standard Perf.',
      url: 'https://billing.yourdomain.com/cart.php?a=add&pid=7', // REPLACE THIS LINK
      features: [
        { text: 'Valheim Plus Support', included: true },
        { text: 'Daily Backups', included: true },
      ]
    },
    {
      id: 'val-pro',
      name: 'Odin',
      ram: '8GB',
      slots: '10+',
      price: 22.99,
      cpu: 'High Perf.',
      recommended: true,
      url: 'https://billing.yourdomain.com/cart.php?a=add&pid=8', // REPLACE THIS LINK
      features: [
        { text: 'Valheim Plus Support', included: true },
        { text: 'Hourly Backups', included: true },
      ]
    }
  ],
  fivem: [
    {
      id: 'fivem-start',
      name: 'Street',
      ram: '6GB',
      slots: '32',
      price: 11.99,
      cpu: 'Ryzen 9',
      url: 'https://billing.yourdomain.com/cart.php?a=add&pid=9', // REPLACE THIS LINK
      features: [
        { text: 'TxAdmin Included', included: true },
        { text: 'Keymaster Ready', included: true },
      ]
    },
    {
      id: 'fivem-city',
      name: 'City',
      ram: '12GB',
      slots: '64',
      price: 24.99,
      cpu: 'Ryzen 9',
      recommended: true,
      url: 'https://billing.yourdomain.com/cart.php?a=add&pid=10', // REPLACE THIS LINK
      features: [
        { text: 'TxAdmin Included', included: true },
        { text: 'Keymaster Ready', included: true },
      ]
    },
    {
      id: 'fivem-enterprise',
      name: 'Enterprise',
      ram: '24GB',
      slots: '128+',
      price: 49.99,
      cpu: 'Ryzen 9 Dedicated',
      url: 'https://billing.yourdomain.com/cart.php?a=add&pid=11', // REPLACE THIS LINK
      features: [
        { text: 'TxAdmin Included', included: true },
        { text: 'Keymaster Ready', included: true },
      ]
    }
  ]
};

// ==================================================================================
// 5. LOCATIONS
// Edit available server locations.
// ==================================================================================
export const LOCATIONS: LocationItem[] = [
  { id: 'nyc', city: 'New York City', country: 'United States', region: 'North America', flag: '🇺🇸', coordinates: { x: 28, y: 35 } },
  { id: 'la', city: 'Los Angeles', country: 'United States', region: 'North America', flag: '🇺🇸', coordinates: { x: 15, y: 38 } },
  { id: 'lon', city: 'London', country: 'United Kingdom', region: 'Europe', flag: '🇬🇧', coordinates: { x: 48, y: 28 } },
  { id: 'fra', city: 'Frankfurt', country: 'Germany', region: 'Europe', flag: '🇩🇪', coordinates: { x: 51, y: 30 } },
  { id: 'sg', city: 'Singapore', country: 'Singapore', region: 'Asia Pacific', flag: '🇸🇬', coordinates: { x: 78, y: 60 } },
  { id: 'syd', city: 'Sydney', country: 'Australia', region: 'Oceania', flag: '🇦🇺', coordinates: { x: 88, y: 80 } },
];

// ==================================================================================
// 6. FEATURES & FAQS
// Edit landing page content.
// ==================================================================================
export const FEATURES: FeatureItem[] = [
  {
    title: 'DDoS Protection',
    description: 'Our 12Tbps automated mitigation system keeps your server online even during massive attacks.',
    icon: Shield
  },
  {
    title: 'Instant Setup',
    description: 'Your server is online within 60 seconds of payment confirmation. No waiting, just gaming.',
    icon: Zap
  },
  {
    title: 'NVMe SSD Storage',
    description: 'Powered by enterprise-grade NVMe SSDs for lightning-fast chunk loading and world saving.',
    icon: Cpu
  },
  {
    title: 'Global Locations',
    description: 'Servers available in NYC, London, Frankfurt, Singapore, and Sydney for low latency.',
    icon: Globe
  },
  {
    title: '99.9% Uptime',
    description: 'We guarantee high availability with our redundant network infrastructure and power.',
    icon: Clock
  },
  {
    title: '24/7 Support',
    description: 'Our team of experts is always ready to help you with plugins, mods, or technical issues.',
    icon: Headphones
  }
];

export const FAQS: FaqItem[] = [
  {
    question: "How long does setup take?",
    answer: "Instantly. As soon as your payment is processed, our automated systems deploy your server. You'll receive access details via email within 60 seconds."
  },
  {
    question: "Can I upgrade my plan later?",
    answer: "Absolutely. You can upgrade or downgrade your server resources at any time through our control panel. Changes are applied instantly and prorated."
  },
  {
    question: "Do you offer refunds?",
    answer: "We offer a 48-hour money-back guarantee. If you're not satisfied with the performance or service, just open a ticket and we'll refund you, no questions asked."
  },
  {
    question: "Where are your servers located?",
    answer: "We have data centers in New York, Los Angeles, London, Frankfurt, Singapore, and Sydney to ensure low latency for players worldwide."
  },
  {
    question: "Can I upload my own world/save?",
    answer: "Yes! You have full FTP access to your server files. You can upload existing worlds, install custom mods, and edit configuration files without restrictions."
  }
];