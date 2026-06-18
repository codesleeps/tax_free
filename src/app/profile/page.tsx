"use client";

import { Heart, Clock, Save } from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { useSession } from "@/client-lib/auth-client";
import {
  useProfile,
  useCountries,
  useStats,
  updateProfile,
} from "@/client-lib/api-client";
import { ProfileImageUpload } from "@/components/ProfileImageUpload";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";

const CURRENCIES = [
  { code: "USD", label: "US Dollar ($)" },
  { code: "EUR", label: "Euro (\u20ac)" },
  { code: "GBP", label: "British Pound (\u00a3)" },
  { code: "JPY", label: "Japanese Yen (\u00a5)" },
  { code: "CHF", label: "Swiss Franc (CHF)" },
  { code: "AUD", label: "Australian Dollar (A$)" },
  { code: "CAD", label: "Canadian Dollar (C$)" },
  { code: "SGD", label: "Singapore Dollar (S$)" },
  { code: "HKD", label: "Hong Kong Dollar (HK$)" },
  { code: "KRW", label: "Korean Won (\u20a9)" },
];

export default function ProfilePage() {
  const { data: session } = useSession();

  const { data: profile, isLoading: profileLoading, error: profileError } = useProfile();
  const { data: countries } = useCountries();
  const { data: stats } = useStats();

  const [displayName, setDisplayName] = useState("");
  const [profileImageUrl, setProfileImageUrl] = useState("");
  const [homeCountry, setHomeCountry] = useState("");
  const [preferredCurrency, setPreferredCurrency] = useState("USD");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (profile) {
      setDisplayName(profile.display_name ?? session?.user?.name ?? "");
      setProfileImageUrl(profile.profile_image_url ?? "");
      setHomeCountry(profile.home_country ?? "");
      setPreferredCurrency(profile.preferred_currency ?? "USD");
    }
  }, [profile, session]);

  const handleSave = async () => {
    setSaving(true);
    try {
      await updateProfile({
        display_name: displayName || null,
        profile_image_url: profileImageUrl || null,
        home_country: homeCountry || null,
        preferred_currency: preferredCurrency,
      });
      toast.success("Profile updated successfully");
    } catch {
      toast.error("Failed to update profile");
    } finally {
      setSaving(false);
    }
  };

  const initials = (displayName || session?.user?.name || "U")
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);

  if (profileLoading) {
    return (
      <div className="max-w-2xl mx-auto space-y-6 pb-12 pt-4">
        <Skeleton className="h-20 w-20 rounded-full mx-auto" />
        <Skeleton className="h-8 w-48 mx-auto" />
        <Skeleton className="h-64 w-full" />
      </div>
    );
  }

  // Not signed in
  if (!session?.user && profileError) {
    return (
      <div className="max-w-2xl mx-auto space-y-8 pb-12 pt-12 text-center">
        <div className="text-6xl mb-4">🔒</div>
        <h1 className="text-3xl font-bold" style={{ fontFamily: "'Georgia', serif" }}>
          Sign In Required
        </h1>
        <p className="text-muted-foreground max-w-md mx-auto">
          Sign in to save your favorite tax-free stores, track visited shops, and manage your profile.
        </p>
        <a
          href="/login"
          className="inline-block px-6 py-3 bg-amber-500 text-black rounded-lg hover:bg-amber-600 font-medium transition-colors"
        >
          Sign In
        </a>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto space-y-8 pb-12">
      {/* Header */}
      <div className="pt-4 text-center space-y-4">
        <Avatar className="h-20 w-20 mx-auto border-2 border-amber-500/30">
          <AvatarImage src={profileImageUrl || session?.user?.image || undefined} />
          <AvatarFallback className="bg-amber-500/10 text-amber-500 text-xl font-semibold">
            {initials}
          </AvatarFallback>
        </Avatar>
        <div>
          <h1
            className="text-3xl font-bold"
            style={{ fontFamily: "'Georgia', serif" }}
          >
            {displayName || session?.user?.name || "Your Profile"}
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            {session?.user?.email}
          </p>
        </div>
      </div>

      <Separator className="bg-amber-500/10" />

      {/* Profile Form */}
      <Card className="border-amber-500/10">
        <CardContent className="p-6 space-y-5">
          <h2
            className="text-lg font-semibold text-amber-600 dark:text-amber-400"
            style={{ fontFamily: "'Georgia', serif" }}
          >
            Edit Profile
          </h2>

          <div className="space-y-2">
            <Label htmlFor="displayName" className="text-sm">
              Display Name
            </Label>
            <Input
              id="displayName"
              value={displayName}
              onChange={(e) => setDisplayName(e.target.value)}
              placeholder="Your display name"
              className="border-amber-500/20 focus-visible:ring-amber-500/30 bg-background"
            />
          </div>

          <div className="space-y-2">
            <Label className="text-sm">Profile Image</Label>
            <ProfileImageUpload
              currentImageUrl={profileImageUrl || session?.user?.image || ""}
              onUploadComplete={(url) => setProfileImageUrl(url)}
              initials={initials}
            />
          </div>

          <div className="space-y-2">
            <Label className="text-sm">Home Country</Label>
            <Select value={homeCountry || "none"} onValueChange={(v) => setHomeCountry(v === "none" ? "" : v)}>
              <SelectTrigger className="border-amber-500/20 bg-background">
                <SelectValue placeholder="Select your home country" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="none">Not set</SelectItem>
                {countries?.map((c) => (
                  <SelectItem key={c.code} value={c.code}>
                    {c.flag_emoji} {c.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label className="text-sm">Preferred Currency</Label>
            <Select value={preferredCurrency} onValueChange={setPreferredCurrency}>
              <SelectTrigger className="border-amber-500/20 bg-background">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {CURRENCIES.map((c) => (
                  <SelectItem key={c.code} value={c.code}>
                    {c.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <Button
            onClick={handleSave}
            disabled={saving}
            className="w-full bg-amber-500 text-black hover:bg-amber-600 font-medium"
          >
            <Save className="h-4 w-4 mr-2" />
            {saving ? "Saving..." : "Save Profile"}
          </Button>
        </CardContent>
      </Card>

      {/* Stats */}
      {stats && (
        <div className="grid grid-cols-2 gap-4">
          <Card className="border-amber-500/10">
            <CardContent className="p-5 text-center">
              <Heart className="h-6 w-6 mx-auto mb-2 text-amber-500" />
              <p className="text-2xl font-bold text-amber-500">
                {stats.user_favorites}
              </p>
              <p className="text-xs text-muted-foreground uppercase tracking-wider mt-1">
                Favorites
              </p>
            </CardContent>
          </Card>
          <Card className="border-amber-500/10">
            <CardContent className="p-5 text-center">
              <Clock className="h-6 w-6 mx-auto mb-2 text-amber-500" />
              <p className="text-2xl font-bold text-amber-500">
                {stats.user_visited}
              </p>
              <p className="text-xs text-muted-foreground uppercase tracking-wider mt-1">
                Visited
              </p>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}
