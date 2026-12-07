'use client';

import { useState } from "react";
import Image from "next/image";

export function UmkmDetailGallery({
  name,
  images,
}: {
  name: string;
  images: string[];
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const currentImage = images[activeIndex] ?? images[0];

  return (
    <div>
      <div className="relative aspect-[16/10] w-full rounded-2xl overflow-hidden border border-[#DCE9DF] bg-[#F8FAF5]">
        <Image
          src={currentImage}
          alt={name}
          fill
          priority
          sizes="(max-width: 1024px) 100vw, 66vw"
          className="object-cover"
        />
      </div>

      {images.length > 1 && (
        <div className="grid grid-cols-3 gap-3 mt-3">
          {images.slice(0, 3).map((src, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={`${src}-${idx}`}
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-label={`Lihat foto ${idx + 1} ${name}`}
                className={`relative aspect-[16/10] rounded-xl overflow-hidden border-2 transition-all ${
                  isActive
                    ? "border-[#166534] ring-2 ring-[#166534]/20"
                    : "border-[#DCE9DF] opacity-80 hover:opacity-100"
                }`}
              >
                <Image
                  src={src}
                  alt={`${name} foto ${idx + 1}`}
                  fill
                  sizes="(max-width: 1024px) 33vw, 22vw"
                  className="object-cover"
                />
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
