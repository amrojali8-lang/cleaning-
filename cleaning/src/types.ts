export interface Service {
  id: string;
  title: string;
  description: string;
  priceEstimate: string;
  iconName: string;
  features: string[];
}

export interface BeforeAfterPair {
  id: string;
  title: string;
  subtitle: string;
  beforeImage: string;
  afterImage: string;
  beforeAlt: string;
  afterAlt: string;
  dirtyText: string;
  cleanText: string;
}

export interface Testimonial {
  id: string;
  name: string;
  location: string;
  rating: number;
  quote: string;
}

export interface BookingSubmission {
  id: string;
  name: string;
  email: string;
  phone: string;
  serviceType: string;
  homeSize: string;
  frequency: string;
  preferredDate: string;
  notes: string;
  status: 'pending' | 'confirmed';
  createdAt: string;
}
