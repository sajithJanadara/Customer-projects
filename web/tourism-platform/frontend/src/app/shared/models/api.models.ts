export type TourType =
  | 'Adventure'
  | 'Cultural'
  | 'Beach'
  | 'Wildlife'
  | 'Family'
  | 'Honeymoon'
  | 'Luxury'
  | 'Wellness'
  | 'Custom';

export type PublishStatus = 'DRAFT' | 'PUBLISHED';
export type SeasonStatus = 'ACTIVE' | 'INACTIVE';

export interface MediaAsset {
  id?: string;
  url: string;
  alt: string;
  width?: number;
  height?: number;
  mimeType?: string;
  sizeBytes?: number;
}

export interface TourSeason {
  id?: string;
  name: string;
  startDate: string;
  endDate: string;
  pricePerPerson: number;
  currency: string;
  minPax: number;
  maxPax: number;
  status: SeasonStatus;
}

export interface ItineraryDay {
  day: number | string;
  title: string;
  description: string;
}

export interface TourEntity {
  id: string;
  customerId: string;
  title: string;
  slug: string;
  summary: string;
  description: string;
  durationDays: number;
  tourType: TourType;
  featured: boolean;
  status: PublishStatus;
  heroImage: MediaAsset;
  gallery: MediaAsset[];
  itinerary: ItineraryDay[];
  inclusions: string[];
  exclusions: string[];
  seasons: TourSeason[];
  createdAt: string;
  updatedAt: string;
}

export interface DestinationEntity {
  id: string;
  customerId: string;
  name: string;
  slug: string;
  region: string;
  teaser: string;
  description: string;
  heroImage: MediaAsset;
  gallery: MediaAsset[];
  thingsToDo: string[];
  bestTime: string;
  nearby: string[];
  status: PublishStatus;
  createdAt: string;
  updatedAt: string;
}

export interface BlogEntity {
  id: string;
  customerId: string;
  title: string;
  slug: string;
  category: string;
  excerpt: string;
  content: string;
  heroImage: MediaAsset;
  status: PublishStatus;
  publishedAt?: string;
  createdAt: string;
  updatedAt: string;
}

export type EnquiryStatus = 'NEW' | 'IN_PROGRESS' | 'CONTACTED' | 'CLOSED';

export interface EnquiryEntity {
  id: string;
  name: string;
  email: string;
  phone?: string;
  travelType?: string;
  message: string;
  preferredStartDate?: string;
  preferredEndDate?: string;
  travellers?: number;
  status: EnquiryStatus;
  createdAt: string;
  updatedAt: string;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface AuthUser {
  id: string;
  email: string;
  name: string;
  role: 'ADMIN' | 'EDITOR';
}

export interface LoginResponse {
  accessToken: string;
  user: AuthUser;
}

export interface PageResponse<T> {
  items: T[];
  total: number;
  page: number;
  limit: number;
}

export interface ApiError {
  message: string;
  code?: string;
  details?: unknown;
}
