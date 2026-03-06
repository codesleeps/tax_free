"use client";

import { Globe, ShoppingBag, Tag, Sparkles } from "lucide-react";
import { useState } from "react";
import { useCountries, useStores, useStats } from "@/client-lib/api-client";
import { StoreCard } from "@/components/StoreCard";
import { Card, CardContent } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";

export default function HomePage() {
  const [selectedCountry, setSelectedCountry] = useState<string>("");
  const { data: countries, isLoading: countriesLoading } = useCountries();
  const { data: stats } = useStats();

  const storeParams = selectedCountry
    ? { country_code: selectedCountry, featured: "true" }
    : { featured: "true" };
  const { data: featuredStores, isLoading: storesLoading } = useStores(storeParams);

  const selectedCountryData = countries?.find((c) => c.code === selectedCountry);

  return (
    <div className="max-w-6xl mx-auto space-y-10 pb-12">
      {/* Hero Section */}
      <section className="text-center pt-8 md:pt-16 pb-4 space-y-4">
        <div className="flex items-center justify-center gap-2 mb-4">
          <Sparkles className="h-5 w-5 text-amber-500" />
          <span className="text-xs uppercase tracking-[0.3em] text-amber-600 dark:text-amber-400 font-medium">
            Premium Shopping Guide
          </span>
          <Sparkles className="h-5 w-5 text-amber-500" />
        </div>
        <h1
          className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight text-amber-500"
          style={{ fontFamily: "'Georgia', serif" }}
        >
          TAX FREE
          <br />
          SHOPPING
        </h1>
        <p className="text-lg md:text-xl text-muted-foreground max-w-md mx-auto">
          Discover tax-free stores worldwide
        </p>
        <Separator className="max-w-24 mx-auto bg-amber-500/30" />
      </section>

      {/* Country Selector */}
      <section className="max-w-md mx-auto">
        <Select value={selectedCountry} onValueChange={setSelectedCountry}>
          <SelectTrigger className="h-12 border-amber-500/30 focus:ring-amber-500/30 bg-card">
            <SelectValue placeholder="Select your travel destination" />
          </SelectTrigger>
          <SelectContent>
            {countriesLoading ? (
              <div className="p-4">
                <Skeleton className="h-4 w-full" />
              </div>
            ) : (
              countries?.map((country) => (
                <SelectItem key={country.code} value={country.code}>
                  {country.flag_emoji} {country.name}
                </SelectItem>
              ))
            )}
          </SelectContent>
        </Select>
      </section>

      {/* Country Summary Card */}
      {selectedCountryData && (
        <section className="max-w-lg mx-auto">
          <Card className="border-amber-500/30 bg-gradient-to-br from-amber-500/5 to-transparent">
            <CardContent className="p-6 space-y-4">
              <div className="flex items-center gap-3">
                <span className="text-4xl">{selectedCountryData.flag_emoji}</span>
                <div>
                  <h2
                    className="text-xl font-semibold"
                    style={{ fontFamily: "'Georgia', serif" }}
                  >
                    {selectedCountryData.name}
                  </h2>
                  <p className="text-sm text-muted-foreground">{selectedCountryData.region}</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="bg-amber-500/10 rounded-lg px-4 py-2">
                  <p className="text-xs text-muted-foreground">VAT Rate</p>
                  <p className="text-lg font-bold text-amber-500">
                    {selectedCountryData.vat_rate}%
                  </p>
                </div>
                {selectedCountryData.store_count !== undefined && (
                  <div className="bg-amber-500/10 rounded-lg px-4 py-2">
                    <p className="text-xs text-muted-foreground">Stores</p>
                    <p className="text-lg font-bold text-amber-500">
                      {selectedCountryData.store_count}
                    </p>
                  </div>
                )}
              </div>
              {selectedCountryData.tax_refund_info && (
                <div className="border-l-2 border-amber-500/50 pl-4">
                  <p className="text-xs uppercase tracking-wider text-amber-600 dark:text-amber-400 mb-1 font-medium">
                    Tax Refund Info
                  </p>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {selectedCountryData.tax_refund_info}
                  </p>
                </div>
              )}
            </CardContent>
          </Card>
        </section>
      )}

      {/* Featured Stores */}
      <section className="space-y-6">
        <div className="flex items-center gap-2">
          <Sparkles className="h-4 w-4 text-amber-500" />
          <h2
            className="text-2xl font-semibold"
            style={{ fontFamily: "'Georgia', serif" }}
          >
            {selectedCountry ? "Featured Stores" : "Featured Worldwide"}
          </h2>
        </div>

        {storesLoading ? (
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
        ) : featuredStores && featuredStores.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {featuredStores.map((store) => (
              <StoreCard key={store.id} store={store} />
            ))}
          </div>
        ) : (
          <Card className="border-dashed border-amber-500/20">
            <CardContent className="p-8 text-center text-muted-foreground">
              <ShoppingBag className="h-10 w-10 mx-auto mb-3 text-amber-500/30" />
              <p>No featured stores found{selectedCountry ? " for this country" : ""}.</p>
            </CardContent>
          </Card>
        )}
      </section>

      {/* Stats Bar */}
      {stats && (
        <section className="pt-4">
          <div className="grid grid-cols-3 gap-4">
            <div className="text-center p-4 rounded-xl bg-card border border-border/50">
              <Globe className="h-5 w-5 mx-auto mb-2 text-amber-500" />
              <p className="text-2xl font-bold text-amber-500">{stats.total_countries}</p>
              <p className="text-xs text-muted-foreground uppercase tracking-wider">Countries</p>
            </div>
            <div className="text-center p-4 rounded-xl bg-card border border-border/50">
              <ShoppingBag className="h-5 w-5 mx-auto mb-2 text-amber-500" />
              <p className="text-2xl font-bold text-amber-500">{stats.total_stores}</p>
              <p className="text-xs text-muted-foreground uppercase tracking-wider">Stores</p>
            </div>
            <div className="text-center p-4 rounded-xl bg-card border border-border/50">
              <Tag className="h-5 w-5 mx-auto mb-2 text-amber-500" />
              <p className="text-2xl font-bold text-amber-500">{stats.total_categories}</p>
              <p className="text-xs text-muted-foreground uppercase tracking-wider">Categories</p>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
