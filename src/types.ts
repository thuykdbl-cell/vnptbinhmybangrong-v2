export interface Package {
  id: string;
  name: string;
  speed: string;
  price: string;
  priceNum: number;
  features: string[];
  isMesh: boolean;
  meshCount?: number;
  badge?: string;
}

export interface Registration {
  id: string;
  fullName: string;
  phoneNumber: string;
  address: string;
  selectedPackage: string;
  additionalServices: string[];
  createdAt: string;
  status: 'pending' | 'contacted' | 'installed' | 'cancelled';
}

export interface FAQItem {
  question: string;
  answer: string;
}
