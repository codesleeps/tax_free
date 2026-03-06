"use client";

import { Search, ShoppingBag } from "lucide-react";
import { useMemo, useState } from "react";
import { useCountries, useStores, useFavorites } from "@/client-lib/api-client";
import { StoreCard } from "@/components/StoreCard";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { STORE_CATEGORIES } from "@/shared/models/types";

export default function ExplorePage() {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("");
  const [selectedCountry, setSelectedCountry] = useState<string>("");
  const [selectedCity, setSelectedCity] = useState<string>("");
  const [debouncedSearch, setDebouncedSearch] = useState("");

  const { data: countries } = useCountries();
  const { data: favorites } = useFavorites();

  const storeParams = useMemo(() => {
    const params: Record<string, string> = {};
    if (selectedCountry) params.country_code = selectedCountry;
    if (selectedCity) params.city = selectedCity;
    if (selectedCategory) params.category = selectedCategory;
    if (debouncedSearch) params.search = debouncedSearch;
    return params;
  }, [selectedCountry, selectedCity, selectedCategory, debouncedSearch]);

  const { data: stores, isLoading } = useStores(storeParams);

  // Get unique cities from stores for the selected country
  const { data: allStoresForCities } = useStores(
    selectedCountry ? { country_code: selectedCountry } : undefined
  );
  const cities = useMemo(() => {
    if (!allStoresForCities) return [];
    const citySet = new Set(allStoresForCities.map((s) => s.city));
    return Array.from(citySet).sort();
  }, [allStoresForCities]);

  const favoriteIds = useMemo(() => {
    return new Set(favorites?.map((f) => f.id) ?? []);
  }, [favorites]);

  // Debounce search
  const handleSearch = (value: string) => {
    setSearch(value);
    const timeout = setTimeout(() => setDebouncedSearch(value), 400);
    return () => clearTimeout(timeout);
  };

  const handleCountryChange = (value: string) => {
    setSelectedCountry(value === "all" ? "" : value);
    setSelectedCity("");
  };

  const handleCityChange = (value: string) => {
    setSelectedCity(value === "all" ? "" : value);
  };

  const toggleCategory = (cat: string) => {
    setSelectedCategory((prev) => (prev === cat ? "" : cat));
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6 pb-12">
      {/* Header */}
      <div className="pt-4">
        <h1
          className="text-3xl font-bold text-amber-500"
          style={{ fontFamily: "'Georgia', serif" }}
        >
          Explore Stores
        </h1>
        <p className="text-muted-foreground mt-1">
          Find tax-free shopping destinations around the world
        </p>
      </div>

      {/* Search & Filters */}
      <div className="space-y-4">
        {/* Search Bar */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search stores, cities..."
            value={search}
            onChange={(e) => handleSearch(e.target.value)}
            className="pl-10 h-11 border-amber-500/20 focus-visible:ring-amber-500/30 bg-card"
          />
        </div>

        {/* Dropdowns */}
        <div className="flex flex-wrap gap-3">
          <Select value={selectedCountry || "all"} onValueChange={handleCountryChange}>
            <SelectTrigger className="w-[180px] border-amber-500/20 bg-card">
              <SelectValue placeholder="All Countries" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Countries</SelectItem>
              {countries?.map((c) => (
                <SelectItem key={c.code} value={c.code}>
                  {c.flag_emoji} {c.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          {cities.length > 0 && (
            <Select value={selectedCity || "all"} onValueChange={handleCityChange}>
              <SelectTrigger className="w-[180px] border-amber-500/20 bg-card">
                <SelectValue placeholder="All Cities" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Cities</SelectItem>
                {cities.map((city) => (
                  <SelectItem key={city} value={city}>
                    {city}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          )}
        </div>

        {/* Category Pills */}
        <div className="flex flex-wrap gap-2">
          {STORE_CATEGORIES.map((cat) => (
            <Badge
              key={cat}
              variant={selectedCategory === cat ? "default" : "outline"}
              className={`cursor-pointer transition-all text-xs px-3 py-1 ${
                selectedCategory === cat
                  ? "bg-amber-500 text-black hover:bg-amber-600 border-amber-500"
                  : "border-amber-500/30 text-muted-foreground hover:border-amber-500/60 hover:text-amber-500"
              }`}
              onClick={() => toggleCategory(cat)}
            >
              {cat}
            </Badge>
          ))}
        </div>
      </div>

      {/* Results */}
      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {Array.from({ length: 6 }).map((_, i) => (
            <Card key={i} className="h-48">
              <CardContent className="p-5 space-y-3">
                <Skeleton className="h-5 w-3/4" />
                <Skeleton className="h-4 w-1/2" />
                <Skeleton className="h-4 w-1/3" />
                <Skeleton className="h-12 w-full" />
              </CardContent>
            </Card>
          ))}
        </div>
      ) : stores && stores.length > 0 ? (
        <>
          <p className="text-sm text-muted-foreground">
            {stores.length} store{stores.length !== 1 ? "s" : ""} found
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {stores.map((store) => (
              <StoreCard
                key={store.id}
                store={store}
                isFavorite={favoriteIds.has(store.id)}
              />
            ))}
          </div>
        </>
      ) : (
        <Card className="border-dashed border-amber-500/20">
          <CardContent className="p-12 text-center text-muted-foreground">
            <ShoppingBag className="h-12 w-12 mx-auto mb-4 text-amber-500/30" />
            <p className="text-lg">No stores found</p>
            <p className="text-sm mt-1">Try adjusting your filters</p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
