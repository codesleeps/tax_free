"use client";

import { ArrowLeft, ShoppingBag } from "lucide-react";
import Link from "next/link";
import { use, useMemo, useState } from "react";
import { useCountries, useStores, useFavorites } from "@/client-lib/api-client";
import { StoreCard } from "@/components/StoreCard";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";
import { STORE_CATEGORIES } from "@/shared/models/types";

export default function CountryDetailPage({ params }: { params: Promise<{ code: string }> }) {
  const { code } = use(params);
  const [selectedCategory, setSelectedCategory] = useState<string>("");

  const { data: countries, isLoading: countriesLoading } = useCountries();
  const country = countries?.find((c) => c.code === code);

  const storeParams = useMemo(() => {
    const p: Record<string, string> = { country_code: code };
    if (selectedCategory) p.category = selectedCategory;
    return p;
  }, [code, selectedCategory]);

  const { data: stores, isLoading: storesLoading } = useStores(storeParams);
  const { data: favorites } = useFavorites();

  const favoriteIds = useMemo(() => {
    return new Set(favorites?.map((f) => f.id) ?? []);
  }, [favorites]);

  // Get categories available in this country
  const { data: allCountryStores } = useStores({ country_code: code });
  const availableCategories = useMemo(() => {
    if (!allCountryStores) return [];
    const cats = new Set(allCountryStores.map((s) => s.category));
    return STORE_CATEGORIES.filter((c) => cats.has(c));
  }, [allCountryStores]);

  if (countriesLoading) {
    return (
      <div className="max-w-6xl mx-auto space-y-6 pb-12 pt-4">
        <Skeleton className="h-8 w-48" />
        <Skeleton className="h-32 w-full" />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {Array.from({ length: 3 }).map((_, i) => (
            <Skeleton key={i} className="h-48" />
          ))}
        </div>
      </div>
    );
  }

  if (!country) {
    return (
      <div className="max-w-6xl mx-auto pt-8 text-center">
        <p className="text-muted-foreground">Country not found</p>
        <Button asChild variant="ghost" className="mt-4 text-amber-500">
          <Link href="/explore">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Explore
          </Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto space-y-6 pb-12">
      {/* Back Button */}
      <div className="pt-4">
        <Button asChild variant="ghost" size="sm" className="text-muted-foreground hover:text-amber-500">
          <Link href="/explore">
            <ArrowLeft className="h-4 w-4 mr-1" />
            Back to Explore
          </Link>
        </Button>
      </div>

      {/* Country Header */}
      <div className="flex items-center gap-4">
        <span className="text-5xl">{country.flag_emoji}</span>
        <div>
          <h1
            className="text-3xl font-bold"
            style={{ fontFamily: "'Georgia', serif" }}
          >
            {country.name}
          </h1>
          <div className="flex items-center gap-3 mt-1">
            <Badge variant="outline" className="border-amber-500/30 text-amber-500">
              {country.region}
            </Badge>
            <span className="text-sm text-muted-foreground">
              VAT: <span className="text-amber-500 font-semibold">{country.vat_rate}%</span>
            </span>
          </div>
        </div>
      </div>

      {/* Tax Refund Info */}
      {country.tax_refund_info && (
        <Card className="border-amber-500/30 bg-gradient-to-br from-amber-500/5 to-transparent">
          <CardContent className="p-5">
            <p className="text-xs uppercase tracking-wider text-amber-600 dark:text-amber-400 font-medium mb-2">
              Tax Refund Information
            </p>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {country.tax_refund_info}
            </p>
          </CardContent>
        </Card>
      )}

      <Separator className="bg-amber-500/10" />

      {/* Category Filter */}
      {availableCategories.length > 0 && (
        <div className="flex flex-wrap gap-2">
          <Badge
            variant={selectedCategory === "" ? "default" : "outline"}
            className={`cursor-pointer transition-all text-xs px-3 py-1 ${
              selectedCategory === ""
                ? "bg-amber-500 text-black hover:bg-amber-600 border-amber-500"
                : "border-amber-500/30 text-muted-foreground hover:border-amber-500/60 hover:text-amber-500"
            }`}
            onClick={() => setSelectedCategory("")}
          >
            All
          </Badge>
          {availableCategories.map((cat) => (
            <Badge
              key={cat}
              variant={selectedCategory === cat ? "default" : "outline"}
              className={`cursor-pointer transition-all text-xs px-3 py-1 ${
                selectedCategory === cat
                  ? "bg-amber-500 text-black hover:bg-amber-600 border-amber-500"
                  : "border-amber-500/30 text-muted-foreground hover:border-amber-500/60 hover:text-amber-500"
              }`}
              onClick={() => setSelectedCategory(selectedCategory === cat ? "" : cat)}
            >
              {cat}
            </Badge>
          ))}
        </div>
      )}

      {/* Stores Grid */}
      {storesLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {Array.from({ length: 6 }).map((_, i) => (
            <Skeleton key={i} className="h-48" />
          ))}
        </div>
      ) : stores && stores.length > 0 ? (
        <>
          <p className="text-sm text-muted-foreground">
            {stores.length} store{stores.length !== 1 ? "s" : ""}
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
            <p>No stores found in this category</p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
