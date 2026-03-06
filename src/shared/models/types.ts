export interface Country {
  id: string;
  name: string;
  code: string;
  flag_emoji: string;
  region: string;
  vat_rate: number;
  tax_refund_info: string;
  store_count?: number;
}

export interface Store {
  id: string;
  name: string;
  country_code: string;
  city: string;
  address: string | null;
  website: string | null;
  category: string;
  description: string | null;
  tax_refund_details: string | null;
  latitude: number | null;
  longitude: number | null;
  image_url: string | null;
  featured: boolean;
  country_name?: string;
  country_flag?: string;
  is_favorite?: boolean;
  is_visited?: boolean;
}

export interface UserProfile {
  id: string;
  email: string;
  display_name: string | null;
  profile_image_url: string | null;
  home_country: string | null;
  preferred_currency: string;
}

export interface Stats {
  total_countries: number;
  total_stores: number;
  total_categories: number;
  user_favorites: number;
  user_visited: number;
}

export type StoreCategory =
  | 'Luxury Fashion'
  | 'Department Store'
  | 'Beauty & Cosmetics'
  | 'Watches & Jewelry'
  | 'Electronics & More'
  | 'Duty Free'
  | 'Food & Gourmet'
  | 'Home & Lifestyle';

export const STORE_CATEGORIES: StoreCategory[] = [
  'Luxury Fashion',
  'Department Store',
  'Beauty & Cosmetics',
  'Watches & Jewelry',
  'Electronics & More',
  'Duty Free',
  'Food & Gourmet',
  'Home & Lifestyle',
];
