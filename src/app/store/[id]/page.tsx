"use client";

import {
  ArrowLeft,
  Heart,
  MapPin,
  ExternalLink,
  Clock,
  Tag,
} from "lucide-react";
import Link from "next/link";
import { use, useEffect, useMemo, useState } from "react";
import { toast } from "sonner";
import {
  useStore,
  useFavorites,
  useVisited,
  toggleFavorite,
  markVisited,
} from "@/client-lib/api-client";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";

export default function StoreDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const { data: store, isLoading } = useStore(id);
  const { data: favorites } = useFavorites();
  const { data: visited } = useVisited();

  const isFavorite = useMemo(() => {
    return favorites?.some((f) => f.id === id) ?? false;
  }, [favorites, id]);

  const isVisited = useMemo(() => {
    return visited?.some((v) => v.id === id) ?? false;
  }, [visited, id]);

  const [localFavorite, setLocalFavorite] = useState(false);
  const [localVisited, setLocalVisited] = useState(false);
  const [favoriting, setFavoriting] = useState(false);
  const [visiting, setVisiting] = useState(false);

  useEffect(() => {
    setLocalFavorite(isFavorite);
  }, [isFavorite]);

  useEffect(() => {
    setLocalVisited(isVisited);
  }, [isVisited]);

  const handleFavorite = async () => {
    setFavoriting(true);
    try {
      await toggleFavorite(id, localFavorite);
      setLocalFavorite(!localFavorite);
      toast.success(localFavorite ? "Removed from favorites" : "Added to favorites");
    } catch {
      toast.error("Failed to update favorite");
    } finally {
      setFavoriting(false);
    }
  };

  const handleVisited = async () => {
    if (localVisited) return;
    setVisiting(true);
    try {
      await markVisited(id);
      setLocalVisited(true);
      toast.success("Marked as visited!");
    } catch {
      toast.error("Failed to mark as visited");
    } finally {
      setVisiting(false);
    }
  };

  if (isLoading) {
    return (
      <div className="max-w-3xl mx-auto space-y-6 pb-12 pt-4">
        <Skeleton className="h-6 w-32" />
        <Skeleton className="h-10 w-3/4" />
        <Skeleton className="h-6 w-1/2" />
        <Skeleton className="h-40 w-full" />
        <Skeleton className="h-32 w-full" />
      </div>
    );
  }

  if (!store) {
    return (
      <div className="max-w-3xl mx-auto pt-8 text-center">
        <p className="text-muted-foreground">Store not found</p>
        <Button asChild variant="ghost" className="mt-4 text-amber-500">
          <Link href="/explore">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Explore
          </Link>
        </Button>
      </div>
    );
  }

  const mapsUrl =
    store.latitude && store.longitude
      ? `https://www.google.com/maps/search/?api=1&query=${store.latitude},${store.longitude}`
      : null;

  return (
    <div className="max-w-3xl mx-auto space-y-6 pb-12">
      {/* Back Button */}
      <div className="pt-4">
        <Button
          asChild
          variant="ghost"
          size="sm"
          className="text-muted-foreground hover:text-amber-500"
        >
          <Link href="/explore">
            <ArrowLeft className="h-4 w-4 mr-1" />
            Back to Explore
          </Link>
        </Button>
      </div>

      {/* Store Header */}
      <div className="space-y-3">
        <h1
          className="text-3xl md:text-4xl font-bold"
          style={{ fontFamily: "'Georgia', serif" }}
        >
          {store.name}
        </h1>
        <div className="flex flex-wrap items-center gap-3">
          <Badge className="bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20 hover:bg-amber-500/15">
            <Tag className="h-3 w-3 mr-1" />
            {store.category}
          </Badge>
          <div className="flex items-center gap-1 text-sm text-muted-foreground">
            <MapPin className="h-3.5 w-3.5 text-amber-500/70" />
            {store.city}
            {store.country_flag && ` ${store.country_flag}`}
            {store.country_name && (
              <Link
                href={`/explore/${store.country_code}`}
                className="text-amber-500 hover:underline ml-1"
              >
                {store.country_name}
              </Link>
            )}
          </div>
          {store.featured && (
            <Badge
              variant="outline"
              className="border-amber-500/30 text-amber-500 text-xs"
            >
              ★ Featured
            </Badge>
          )}
        </div>
      </div>

      <Separator className="bg-amber-500/10" />

      {/* Description */}
      {store.description && (
        <div className="space-y-2">
          <h2
            className="text-lg font-semibold text-amber-600 dark:text-amber-400"
            style={{ fontFamily: "'Georgia', serif" }}
          >
            About
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            {store.description}
          </p>
        </div>
      )}

      {/* Tax Refund Details */}
      {store.tax_refund_details && (
        <Card className="border-amber-500/30 bg-gradient-to-br from-amber-500/5 to-transparent">
          <CardContent className="p-5">
            <h2
              className="text-sm uppercase tracking-wider text-amber-600 dark:text-amber-400 font-medium mb-2"
              style={{ fontFamily: "'Georgia', serif" }}
            >
              Tax Refund Details
            </h2>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {store.tax_refund_details}
            </p>
          </CardContent>
        </Card>
      )}

      {/* Address */}
      {store.address && (
        <div className="space-y-2">
          <h2
            className="text-lg font-semibold text-amber-600 dark:text-amber-400"
            style={{ fontFamily: "'Georgia', serif" }}
          >
            Address
          </h2>
          <p className="text-muted-foreground">{store.address}</p>
          {mapsUrl && (
            <Button
              variant="outline"
              size="sm"
              className="border-amber-500/30 text-amber-500 hover:bg-amber-500/10 hover:text-amber-500"
              onClick={() => window.open(mapsUrl, "_blank")}
            >
              <MapPin className="h-3.5 w-3.5 mr-1.5" />
              View on Google Maps
            </Button>
          )}
        </div>
      )}

      {/* Embedded Map */}
      {store.latitude && store.longitude && (
        <Card className="border-amber-500/10 overflow-hidden">
          <iframe
            src={`https://www.google.com/maps?q=${store.latitude},${store.longitude}&z=15&output=embed`}
            width="100%"
            height="300"
            style={{ border: 0 }}
            loading="lazy"
            allowFullScreen
            referrerPolicy="no-referrer-when-downgrade"
            title={`Map location of ${store.name}`}
          />
        </Card>
      )}

      <Separator className="bg-amber-500/10" />

      {/* Action Buttons */}
      <div className="flex flex-wrap gap-3">
        <Button
          onClick={handleFavorite}
          disabled={favoriting}
          variant={localFavorite ? "default" : "outline"}
          className={
            localFavorite
              ? "bg-amber-500 text-black hover:bg-amber-600"
              : "border-amber-500/30 text-amber-500 hover:bg-amber-500/10 hover:text-amber-500"
          }
        >
          <Heart
            className={`h-4 w-4 mr-2 ${localFavorite ? "fill-current" : ""}`}
          />
          {localFavorite ? "Favorited" : "Add to Favorites"}
        </Button>

        <Button
          onClick={handleVisited}
          disabled={visiting || localVisited}
          variant={localVisited ? "default" : "outline"}
          className={
            localVisited
              ? "bg-amber-500/20 text-amber-500 border-amber-500/30 cursor-default hover:bg-amber-500/20"
              : "border-amber-500/30 text-amber-500 hover:bg-amber-500/10 hover:text-amber-500"
          }
        >
          <Clock className={`h-4 w-4 mr-2`} />
          {localVisited ? "Visited ✓" : "Mark as Visited"}
        </Button>

        {store.website && (
          <Button
            variant="outline"
            className="border-amber-500/30 text-amber-500 hover:bg-amber-500/10 hover:text-amber-500"
            onClick={() => window.open(store.website!, "_blank")}
          >
            <ExternalLink className="h-4 w-4 mr-2" />
            Visit Website
          </Button>
        )}
      </div>
    </div>
  );
}
