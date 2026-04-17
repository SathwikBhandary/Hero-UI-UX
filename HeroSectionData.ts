import {
  ArrowRight,
  BadgeCheck,
  MapPinned,
  ShieldCheck,
  Sparkles,
  Store,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

export type HeroAccent = 'saffron' | 'emerald' | 'maroon';

export type HeroHeadlineVariant = {
  text: string;
  lang: string;
  sublabel: string;
};

export type HeroShowcaseCard = {
  title: string;
  origin: string;
  craft: string;
  image: string;
  provenanceLabel: string;
  descriptor: string;
  accent?: HeroAccent;
};

export type HeroTrustPoint = {
  label: string;
  icon: LucideIcon;
};

export type HeroProofStat = {
  value: string;
  label: string;
};

export type HeroCtaLink = {
  label: string;
  href: string;
  icon?: LucideIcon;
  variant: 'primary' | 'secondary';
};

export const headlineVariants: HeroHeadlineVariant[] = [
  {
    text: 'Bharat',
    lang: 'English',
    sublabel: 'A provenance-first marketplace for living craft traditions',
  },
  {
    text: 'भारत',
    lang: 'Hindi',
    sublabel: 'Hathon ki parampara, seedha aapke ghar tak',
  },
  {
    text: 'ভারত',
    lang: 'Bengali',
    sublabel: 'Utsher sathe jukto asol shilper pothe',
  },
  {
    text: 'ಭಾರತ',
    lang: 'Kannada',
    sublabel: 'Karigararinda nimma manege neravagi',
  },
];

export const showcaseCards: HeroShowcaseCard[] = [
  {
    title: 'Banarasi Weave Ledger',
    origin: 'Varanasi, Uttar Pradesh',
    craft: 'Silk Handloom',
    image:
      'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=1200&q=80',
    provenanceLabel: 'Origin Trail 96',
    descriptor:
      'Every sari is mapped to its loom cluster, zari source, and weaving family notes.',
    accent: 'saffron',
  },
  {
    title: 'Blue Pottery Atelier',
    origin: 'Jaipur, Rajasthan',
    craft: 'Glazed Ceramics',
    image:
      'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=1200&q=80',
    provenanceLabel: 'Craft Ledger 94',
    descriptor:
      'Trace kiln batches, pigment origins, and artisan signatures behind each collectible.',
    accent: 'emerald',
  },
  {
    title: 'Kutch Embroidery House',
    origin: 'Bhuj, Gujarat',
    craft: 'Hand Embroidery',
    image:
      'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=1200&q=80',
    provenanceLabel: 'Lineage Proof 98',
    descriptor:
      'Discover mirrorwork motifs preserved through community memory and verified maker stories.',
    accent: 'maroon',
  },
];

export const trustPoints: HeroTrustPoint[] = [
  { label: 'GI-tag aware', icon: BadgeCheck },
  { label: 'Verified artisan origin', icon: ShieldCheck },
  { label: 'Direct cultural commerce', icon: Store },
];

export const proofStats: HeroProofStat[] = [
  { value: '29', label: 'States represented' },
  { value: '11k+', label: 'Verified artisan clusters' },
  { value: '48h', label: 'Fresh provenance sync' },
];

export const ctaLinks: HeroCtaLink[] = [
  {
    label: 'Explore Heritage Drops',
    href: '#collections',
    icon: ArrowRight,
    variant: 'primary',
  },
  {
    label: 'Meet The Artisans',
    href: '#artisans',
    icon: MapPinned,
    variant: 'secondary',
  },
];

export const heroBadge = {
  icon: Sparkles,
  label: 'Luxury Heritage Marketplace',
};
