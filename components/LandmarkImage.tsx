"use client";

import Image from "next/image";
import { useState, type ReactNode } from "react";

interface LandmarkImageProps {
  src: string;
  alt: string;
  badge?: ReactNode;
}

export default function LandmarkImage({ src, alt, badge }: LandmarkImageProps) {
  const [failed, setFailed] = useState(false);
  if (failed) return null;
  return (
    <div className="relative h-36 overflow-hidden bg-mist">
      <Image
        src={src}
        alt={alt}
        fill
        className="object-cover"
        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        onError={() => setFailed(true)}
      />
      {badge && (
        <div className="absolute bottom-3 left-3 z-10">
          {badge}
        </div>
      )}
    </div>
  );
}
