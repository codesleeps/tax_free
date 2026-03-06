import { STORE_CATEGORIES } from './types';
import type { Country, Store, UserProfile, Stats, StoreCategory } from './types';

describe('types', () => {
  describe('STORE_CATEGORIES', () => {
    it('should contain exactly 8 categories', () => {
      expect(STORE_CATEGORIES).toHaveLength(8);
    });

    it('should contain all expected categories', () => {
      expect(STORE_CATEGORIES).toContain('Luxury Fashion');
      expect(STORE_CATEGORIES).toContain('Department Store');
      expect(STORE_CATEGORIES).toContain('Beauty & Cosmetics');
      expect(STORE_CATEGORIES).toContain('Watches & Jewelry');
      expect(STORE_CATEGORIES).toContain('Electronics & More');
      expect(STORE_CATEGORIES).toContain('Duty Free');
      expect(STORE_CATEGORIES).toContain('Food & Gourmet');
      expect(STORE_CATEGORIES).toContain('Home & Lifestyle');
    });

    it('should have unique values', () => {
      const unique = new Set(STORE_CATEGORIES);
      expect(unique.size).toBe(STORE_CATEGORIES.length);
    });
  });

  describe('type shapes', () => {
    it('should allow creating a valid Country object', () => {
      const country: Country = {
        id: '123',
        name: 'Japan',
        code: 'JP',
        flag_emoji: '🇯🇵',
        region: 'Asia',
        vat_rate: 10,
        tax_refund_info: 'Tax-free shopping available',
        store_count: 5,
      };
      expect(country.code).toBe('JP');
      expect(country.store_count).toBe(5);
    });

    it('should allow Country without optional store_count', () => {
      const country: Country = {
        id: '123',
        name: 'Japan',
        code: 'JP',
        flag_emoji: '🇯🇵',
        region: 'Asia',
        vat_rate: 10,
        tax_refund_info: 'Info',
      };
      expect(country.store_count).toBeUndefined();
    });

    it('should allow creating a valid Store object', () => {
      const store: Store = {
        id: '456',
        name: 'Ginza Six',
        country_code: 'JP',
        city: 'Tokyo',
        address: '6-10-1 Ginza',
        website: 'https://ginza6.tokyo',
        category: 'Luxury Fashion',
        description: 'Premier luxury shopping complex',
        tax_refund_details: 'Tax-free counter on B1F',
        latitude: 35.6695,
        longitude: 139.7637,
        image_url: null,
        featured: true,
        country_name: 'Japan',
        country_flag: '🇯🇵',
        is_favorite: false,
        is_visited: false,
      };
      expect(store.name).toBe('Ginza Six');
      expect(store.featured).toBe(true);
    });

    it('should allow Store with null optional fields', () => {
      const store: Store = {
        id: '456',
        name: 'Test Store',
        country_code: 'JP',
        city: 'Tokyo',
        address: null,
        website: null,
        category: 'Duty Free',
        description: null,
        tax_refund_details: null,
        latitude: null,
        longitude: null,
        image_url: null,
        featured: false,
      };
      expect(store.address).toBeNull();
      expect(store.country_name).toBeUndefined();
    });

    it('should allow creating a valid UserProfile object', () => {
      const profile: UserProfile = {
        id: '789',
        email: 'test@example.com',
        display_name: 'Test User',
        profile_image_url: null,
        home_country: 'US',
        preferred_currency: 'USD',
      };
      expect(profile.email).toBe('test@example.com');
    });

    it('should allow creating a valid Stats object', () => {
      const stats: Stats = {
        total_countries: 20,
        total_stores: 88,
        total_categories: 8,
        user_favorites: 3,
        user_visited: 5,
      };
      expect(stats.total_countries).toBe(20);
    });

    it('should validate StoreCategory type', () => {
      const cat: StoreCategory = 'Luxury Fashion';
      expect(STORE_CATEGORIES).toContain(cat);
    });
  });
});
