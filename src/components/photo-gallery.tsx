"use client";

import { ChevronLeft, ChevronRight, X } from "lucide-react";
import Image, { type StaticImageData } from "next/image";
import { useRef, useState } from "react";

type Photo = { src: StaticImageData; alt: string };

// Masonry gallery: photos keep their own shape and flow down two columns
// (three on wider screens). Tapping one opens a full-screen viewer that can be
// stepped through with the arrows, a swipe, or the keyboard.
export function PhotoGallery({ photos }: { photos: Photo[] }) {
  const [index, setIndex] = useState<number | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const touchStartX = useRef<number | null>(null);

  const open = (i: number) => {
    setIndex(i);
    dialog.current?.showModal();
  };
  const close = () => dialog.current?.close();
  const step = (by: number) =>
    setIndex((i) => (i === null ? i : (i + by + photos.length) % photos.length));

  const current = index === null ? null : photos[index];

  return (
    <>
      <div className="columns-2 gap-2 sm:columns-3">
        {photos.map((photo, i) => (
          <button
            key={photo.src.src}
            type="button"
            onClick={() => open(i)}
            aria-label={`View photo ${i + 1} of ${photos.length}: ${photo.alt}`}
            className="mb-2 block w-full cursor-zoom-in break-inside-avoid rounded-xl"
          >
            <Image src={photo.src} alt={photo.alt} sizes="(min-width: 640px) 200px, 45vw" className="h-auto w-full" />
          </button>
        ))}
      </div>

      <dialog
        ref={dialog}
        aria-label="Photo viewer"
        onClose={() => setIndex(null)}
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft") step(-1);
          if (e.key === "ArrowRight") step(1);
        }}
        className="fixed inset-0 m-0 size-full max-h-none max-w-none bg-night/95 p-0 text-cream backdrop:bg-night"
      >
        {current && index !== null && (
          <div className="flex h-full flex-col">
            <div className="flex items-center justify-between px-4 pt-3">
              <p className="font-mono text-xs uppercase tracking-widest text-mute" aria-live="polite">
                {index + 1} / {photos.length}
              </p>
              <button type="button" onClick={close} aria-label="Close" className="viewer-btn">
                <X className="size-6" />
              </button>
            </div>

            <div
              className="relative mx-3 my-3 min-h-0 flex-1"
              onTouchStart={(e) => (touchStartX.current = e.touches[0].clientX)}
              onTouchEnd={(e) => {
                if (touchStartX.current === null) return;
                const dx = e.changedTouches[0].clientX - touchStartX.current;
                touchStartX.current = null;
                if (Math.abs(dx) > 40) step(dx < 0 ? 1 : -1);
              }}
            >
              <Image
                key={current.src.src}
                src={current.src}
                alt={current.alt}
                fill
                sizes="100vw"
                className="object-contain"
              />
            </div>

            <div className="flex items-center justify-center gap-6 px-4 pb-5">
              <button type="button" onClick={() => step(-1)} aria-label="Previous photo" className="viewer-btn">
                <ChevronLeft className="size-6" />
              </button>
              <p className="min-w-0 flex-1 text-center text-sm text-cream/90">{current.alt}</p>
              <button type="button" onClick={() => step(1)} aria-label="Next photo" className="viewer-btn">
                <ChevronRight className="size-6" />
              </button>
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
