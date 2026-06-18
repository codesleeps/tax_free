import axios from "axios";
import useSWR, { mutate } from "swr";
import type { Country, Store, UserProfile, Stats, RefundRequest } from "@/shared/models/types";

export const apiClient = axios.create({
  baseURL: "/api",
});

const fetcher = <T>(url: string) => apiClient.get<T>(url).then((res) => res.data);

// Countries
export function useCountries() {
  return useSWR<Country[], Error>('/countries', fetcher);
}

// Stores with optional filters
export interface StoreFilters {
  country_code?: string;
  city?: string;
  category?: string;
  search?: string;
  featured?: string;
}

function buildStoresUrl(params?: StoreFilters): string {
  const base = '/stores';
  if (!params) return base;
  const searchParams = new URLSearchParams();
  if (params.country_code) searchParams.set('country_code', params.country_code);
  if (params.city) searchParams.set('city', params.city);
  if (params.category) searchParams.set('category', params.category);
  if (params.search) searchParams.set('search', params.search);
  if (params.featured) searchParams.set('featured', params.featured);
  const qs = searchParams.toString();
  return qs ? `${base}?${qs}` : base;
}

export function useStores(params?: StoreFilters) {
  const url = buildStoresUrl(params);
  return useSWR<Store[], Error>(url, fetcher);
}

// Single store
export function useStore(id: string | null) {
  return useSWR<Store, Error>(id ? `/stores/${id}` : null, fetcher);
}

// Profile
export function useProfile() {
  return useSWR<UserProfile, Error>('/profile', fetcher);
}

export async function updateProfile(data: Partial<UserProfile>) {
  try {
    return await apiClient.post<UserProfile>('/profile', data).then((res) => res.data);
  } finally {
    await mutate('/profile');
  }
}

// Favorites
export function useFavorites() {
  return useSWR<Store[], Error>('/favorites', fetcher);
}

export async function toggleFavorite(storeId: string, isFavorite: boolean) {
  try {
    if (isFavorite) {
      await apiClient.delete(`/favorites?store_id=${storeId}`);
    } else {
      await apiClient.post('/favorites', { store_id: storeId });
    }
  } finally {
    await mutate('/favorites');
    // Mutate all store-related keys
    await mutate((key: unknown) => typeof key === 'string' && key.startsWith('/stores'), undefined, { revalidate: true });
    await mutate('/stats');
  }
}

// Visited
export function useVisited() {
  return useSWR<Store[], Error>('/visited', fetcher);
}

export async function markVisited(storeId: string) {
  try {
    return await apiClient.post('/visited', { store_id: storeId }).then((res) => res.data);
  } finally {
    await mutate('/visited');
    await mutate('/stats');
  }
}

// Stats
export function useStats() {
  return useSWR<Stats, Error>('/stats', fetcher);
}

// Refunds
export function useRefunds(status?: string) {
  const url = status ? `/refunds?status=${status}` : '/refunds';
  return useSWR<RefundRequest[], Error>(url, fetcher);
}

export async function createRefund(data: Partial<RefundRequest>) {
  try {
    return await apiClient.post<RefundRequest>('/refunds', data).then((res) => res.data);
  } finally {
    await mutate('/refunds');
  }
}
