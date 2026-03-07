"use client";

import { Heart, MapPin, ExternalLink } from "lucide-react";
import Link from "next/link";
import { useState, useEffect } from "react";
import { toast } from "sonner";
import { toggleFavorite } from "@/client-lib/api-client";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import type { Store } from "@/shared/models/types";

interface StoreCardProps {
  store: Store;
  isFavorite?: boolean;
  onFavoriteChange?: () => void;
}

export function StoreCard({ store, isFavorite = false, onFavoriteChange }: StoreCardProps) {
  const [favoriting, setFavoriting] = useState(false);
  const [localFavorite, setLocalFavorite] = useState(isFavorite);

  // Sync with prop changes
  useEffect(() => {
    setLocalFavorite(isFavorite);
  }, [isFavorite]);

  const handleFavorite = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setFavoriting(true);
    try {
      await toggleFavorite(store.id, localFavorite);
      setLocalFavorite(!localFavorite);
      toast.success(localFavorite ? "Removed from favorites" : "Added to favorites");
      onFavoriteChange?.();
    } catch {
      toast.error("Failed to update favorite");
    } finally {
      setFavoriting(false);
    }
  };

  return (
    <Link href={`/store/${store.id}`} className="block group">
      <Card className="h-full transition-all duration-300 border border-border/50 hover:border-amber-500/50 hover:shadow-[0_0_20px_rgba(245,158,11,0.08)] bg-card">
        <CardContent className="p-5 flex flex-col h-full gap-3">
          {/* Header */}
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0 flex-1">
              <h3 className="font-semibold text-base leading-tight truncate" style={{ fontFamily: "'Georgia', serif" }}>
                {store.name}
              </h3>
              <div className="flex items-center gap-1.5 mt-1.5 text-sm text-muted-foreground">
                <MapPin className="h-3.5 w-3.5 shrink-0 text-amber-500/70" />
                <span className="truncate">
                  {store.city}
                  {store.country_flag ? ` ${store.country_flag}` : ''}
                </span>
              </div>
            </div>
            <Button
              variant="ghost"
              size="icon"
              className="shrink-0 h-8 w-8 hover:bg-amber-500/10"
              onClick={handleFavorite}
              disabled={favoriting}
            >
              <Heart
                className={`h-4 w-4 transition-colors ${
                  localFavorite
                    ? "fill-amber-500 text-amber-500"
                    : "text-muted-foreground group-hover:text-amber-500/70"
                }`}
              />
            </Button>
          </div>

          {/* Category Badge */}
          <Badge
            variant="secondary"
            className="w-fit text-xs bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20 hover:bg-amber-500/15"
          >
            {store.category}
          </Badge>

          {/* Description */}
          {store.description && (
            <p className="text-sm text-muted-foreground line-clamp-2 flex-1">
              {store.description}
            </p>
          )}
          {!store.description && <div className="flex-1" />}

          {/* Footer */}
          <div className="flex items-center justify-between pt-2 border-t border-border/50">
            {store.website ? (
              <Button
                variant="ghost"
                size="sm"
                className="text-xs text-amber-600 dark:text-amber-400 hover:text-amber-500 hover:bg-amber-500/10 px-2 h-7"
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  window.open(store.website!, '_blank');
                }}
              >
                <ExternalLink className="h-3 w-3 mr-1" />
                Visit Website
              </Button>
            ) : (
              <span />
            )}
            {store.featured && (
              <Badge variant="outline" className="text-[10px] border-amber-500/30 text-amber-500">
                ★ Featured
              </Badge>
            )}
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
