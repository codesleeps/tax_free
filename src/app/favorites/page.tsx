"use client";

import { Heart, ShoppingBag } from "lucide-react";
import Link from "next/link";
import { useMemo } from "react";
import { useFavorites } from "@/client-lib/api-client";
import { StoreCard } from "@/components/StoreCard";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import type { Store } from "@/shared/models/types";

export default function FavoritesPage() {
  const { data: favorites, isLoading, mutate: mutateFavorites } = useFavorites();

  // Group by country
  const grouped = useMemo(() => {
    if (!favorites) return {};
    const groups: Record<string, { country_name: string; country_flag: string; stores: Store[] }> = {};
    for (const store of favorites) {
      const key = store.country_code;
      if (!groups[key]) {
        groups[key] = {
          country_name: store.country_name ?? store.country_code,
          country_flag: store.country_flag ?? "",
          stores: [],
        };
      }
      groups[key]!.stores.push(store);
    }
    return groups;
  }, [favorites]);

  const groupKeys = Object.keys(grouped);

  return (
    <div className="max-w-6xl mx-auto space-y-6 pb-12">
      {/* Header */}
      <div className="pt-4">
        <div className="flex items-center gap-2">
          <Heart className="h-5 w-5 text-amber-500" />
          <h1
            className="text-3xl font-bold text-amber-500"
            style={{ fontFamily: "'Georgia', serif" }}
          >
            Favorites
          </h1>
        </div>
        <p className="text-muted-foreground mt-1">
          Your saved tax-free shopping destinations
        </p>
      </div>

      {/* Content */}
      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {Array.from({ length: 3 }).map((_, i) => (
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
      ) : groupKeys.length > 0 ? (
        <div className="space-y-8">
          {groupKeys.map((key) => {
            const group = grouped[key];
            if (!group) return null;
            return (
              <div key={key} className="space-y-4">
                <div className="flex items-center gap-2">
                  <span className="text-xl">{group.country_flag}</span>
                  <h2
                    className="text-xl font-semibold"
                    style={{ fontFamily: "'Georgia', serif" }}
                  >
                    {group.country_name}
                  </h2>
                  <span className="text-sm text-muted-foreground">
                    ({group.stores.length})
                  </span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {group.stores.map((store) => (
                    <StoreCard
                      key={store.id}
                      store={store}
                      isFavorite={true}
                      onFavoriteChange={() => mutateFavorites()}
                    />
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <Card className="border-dashed border-amber-500/20">
          <CardContent className="p-16 text-center">
            <Heart className="h-16 w-16 mx-auto mb-4 text-amber-500/20" />
            <h2
              className="text-xl font-semibold mb-2"
              style={{ fontFamily: "'Georgia', serif" }}
            >
              No favorites yet
            </h2>
            <p className="text-muted-foreground mb-6">
              Start exploring and save your favorite tax-free stores!
            </p>
            <Button asChild className="bg-amber-500 text-black hover:bg-amber-600">
              <Link href="/explore">
                <ShoppingBag className="h-4 w-4 mr-2" />
                Explore Stores
              </Link>
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
