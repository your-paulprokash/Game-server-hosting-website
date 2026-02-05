import { LucideIcon } from 'lucide-react';

export interface GameInfo {
  id: string;
  name: string;
  slug: string;
  icon?: LucideIcon;
  description: string;
  image: string;
  color: string;
}

export interface PlanFeature {
  text: string;
  included: boolean;
}

export interface ServerPlan {
  id: string;
  name: string;
  ram: string;
  slots: string;
  price: number;
  cpu: string;
  features: PlanFeature[];
  recommended?: boolean;
  url?: string; // Link to the specific product in WHMCS
}

export interface GamePlans {
  [key: string]: ServerPlan[];
}

export interface FeatureItem {
  title: string;
  description: string;
  icon: LucideIcon;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface LocationItem {
  id: string;
  city: string;
  country: string;
  region: string;
  flag: string;
  coordinates: { x: number; y: number }; // Percentage from top-left for a map visual
}