import manifest from "@/content/place-photos.json";

interface PhotoFile { w: number; src: string }
interface PhotoEntry { width: number; height: number; preview: string; files: { avif: PhotoFile[]; webp: PhotoFile[] } }

const PHOTOS = manifest as Record<string, PhotoEntry>;
const srcSet = (files: PhotoFile[]) => files.map((file) => `${file.src} ${file.w}w`).join(", ");

/**
 * A photo from assets/places, served as files prepared ahead of time by
 * `npm run images` (see scripts/build-images.mjs). Nothing is resized when a
 * visitor asks for it, the files are cached for a year, and a blurred preview
 * fills the space until the photo arrives.
 *
 * `sizes` tells the browser how wide the photo is shown, so it picks the
 * smallest file that still looks sharp. Set `priority` for the one photo at the
 * top of a page; everything else loads as it nears the screen.
 */
export function PlacePhoto({
  photo,
  alt,
  sizes,
  priority = false,
  className = "",
}: {
  photo: string;
  alt: string;
  sizes: string;
  priority?: boolean;
  className?: string;
}) {
  const entry = PHOTOS[photo];
  if (!entry) throw new Error(`Unknown photo "${photo}". Add it to assets/places and run "npm run images".`);
  const fallback = entry.files.webp.find((file) => file.w >= 800) ?? entry.files.webp[entry.files.webp.length - 1];

  return (
    <picture className="contents">
      {priority && (
        <link rel="preload" as="image" type="image/avif" imageSrcSet={srcSet(entry.files.avif)} imageSizes={sizes} fetchPriority="high" />
      )}
      <source type="image/avif" srcSet={srcSet(entry.files.avif)} sizes={sizes} />
      <source type="image/webp" srcSet={srcSet(entry.files.webp)} sizes={sizes} />
      {/* A plain <img>: the files are already sized and compressed, so next/image's on-demand resizing would only add a slow first request. */}
      <img
        src={fallback.src}
        alt={alt}
        width={entry.width}
        height={entry.height}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : undefined}
        decoding="async"
        className={className}
        style={{ backgroundImage: `url(${entry.preview})`, backgroundSize: "cover", backgroundPosition: "center" }}
      />
    </picture>
  );
}
