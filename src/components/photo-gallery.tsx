import Image, { type StaticImageData } from "next/image";

// Masonry gallery: photos keep their own shape and flow down two columns
// (three on wider screens).
export function PhotoGallery({ photos }: { photos: { src: StaticImageData; alt: string }[] }) {
  return (
    <div className="columns-2 gap-2 sm:columns-3">
      {photos.map((photo) => (
        <Image
          key={photo.src.src}
          src={photo.src}
          alt={photo.alt}
          sizes="(min-width: 640px) 200px, 45vw"
          className="mb-2 h-auto w-full break-inside-avoid"
        />
      ))}
    </div>
  );
}
