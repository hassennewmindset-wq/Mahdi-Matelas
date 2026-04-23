
export type Language = 'fr' | 'ar';

export type Category = 'pillow_top' | 'ergonomique' | 'ortho_medical' | 'orthopedique';

export interface Product {
  id: string;
  category: Category;
  title: {
    fr: string;
    ar: string;
  };
  description: {
    fr: string;
    ar: string;
  };
  price: number; // Base price for display (e.g., 190x160)
  sizePrices: Record<string, number>; // Map of "190x160" -> price
  imageUrl: string;
  features: {
    fr: string[];
    ar: string[];
  };
}

export interface Order {
  id: string;
  fullName: string;
  address: string;
  phone: string;
  productId: string;
  size: string;
  quantity: number;
  totalPrice: number;
  status: 'pending' | 'confirmed' | 'delivered' | 'cancelled';
  createdAt: number;
}

// --- Dynamic Site Configuration ---
export interface SiteConfig {
  hero: {
    collectionYear: string;
    title: { fr: string; ar: string };
    subtitle: { fr: string; ar: string };
    imageUrl: string;
  };
  contact: {
    phone: string;
    email: string;
    address: string;
  };
  footer: {
    description: { fr: string; ar: string };
  };
  pages: {
    privacyPolicy: { fr: string; ar: string };
    termsConditions: { fr: string; ar: string };
  };
  logoUrl: string;
}

export interface ConfigContextType {
  config: SiteConfig;
  updateConfig: (newConfig: SiteConfig) => void;
}

export interface LangContextType {
  lang: Language;
  setLang: (lang: Language) => void;
  t: (key: string) => string;
  dir: 'ltr' | 'rtl';
}

export interface VoiceContextType {
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
  openVoice: () => void;
  closeVoice: () => void;
  triggerVoice: () => void; // Function to trigger voice mode immediately
  voiceTriggerCount: number; // Counter to watch for changes
}

export type ChatMessage = {
  role: 'user' | 'model';
  text: string;
  isThinking?: boolean;
};
