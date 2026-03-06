"use client";

import { Camera } from "lucide-react";
import { CldUploadWidget } from "next-cloudinary";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";

interface ProfileImageUploadProps {
  currentImageUrl: string;
  onUploadComplete: (url: string) => void;
  initials: string;
}

export function ProfileImageUpload({
  currentImageUrl,
  onUploadComplete,
  initials,
}: ProfileImageUploadProps) {
  return (
    <CldUploadWidget
      uploadPreset={process.env.NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET}
      options={{
        maxFiles: 1,
        resourceType: "image",
        sources: ["local", "camera"],
        cropping: true,
        croppingAspectRatio: 1,
        croppingShowDimensions: true,
        folder: "taxfree/profiles",
        maxFileSize: 5000000,
      }}
      onSuccess={(result) => {
        if (typeof result.info === "object" && "secure_url" in result.info) {
          onUploadComplete(result.info.secure_url as string);
        }
      }}
    >
      {({ open }) => (
        <div className="space-y-3">
          <div className="relative w-fit mx-auto group">
            <Avatar className="h-24 w-24 border-2 border-amber-500/30">
              <AvatarImage src={currentImageUrl || undefined} />
              <AvatarFallback className="bg-amber-500/10 text-amber-500 text-2xl font-semibold">
                {initials}
              </AvatarFallback>
            </Avatar>
            <button
              type="button"
              onClick={() => open()}
              className="absolute inset-0 flex items-center justify-center rounded-full bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer"
            >
              <Camera className="h-6 w-6 text-white" />
            </button>
          </div>
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => open()}
            className="w-full border-amber-500/20 text-amber-500 hover:bg-amber-500/10 hover:text-amber-500"
          >
            <Camera className="h-4 w-4 mr-2" />
            Change Photo
          </Button>
        </div>
      )}
    </CldUploadWidget>
  );
}
