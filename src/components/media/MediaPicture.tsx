import { getImageProps } from "next/image";
import { mediaById, mediaSrc, type MediaId } from "@/data/media";

/*
  A pre-processed photo (scripts/process-media.mjs) as <picture>: AVIF first,
  WebP fallback, each with its own srcset of the widths we exported.
  getImageProps (next/image) supplies the <img> attributes: intrinsic
  width/height, alt, loading and decoding. The files are already optimised,
  so they are served as-is (unoptimized) and not re-encoded.
*/
export function MediaPicture({
  id,
  sizes,
  className = "",
  eager = false,
}: {
  id: MediaId;
  sizes: string;
  className?: string;
  /** Only for an above-the-fold LCP image: eager + fetchpriority high. */
  eager?: boolean;
}) {
  const m = mediaById(id);
  const set = (ext: "avif" | "webp") => m.widths.map((w) => `${mediaSrc(id, w, ext)} ${w}w`).join(", ");
  const fallback = m.widths.find((w) => w >= 960) ?? m.widths.at(-1)!;
  const { props } = getImageProps({
    src: mediaSrc(id, fallback, "webp"),
    alt: m.alt,
    width: m.width,
    height: m.height,
    sizes,
    unoptimized: true,
    ...(eager ? { loading: "eager" as const, fetchPriority: "high" as const } : { loading: "lazy" as const, decoding: "async" as const }),
  });
  return (
    <picture>
      <source type="image/avif" srcSet={set("avif")} sizes={sizes} />
      <source type="image/webp" srcSet={set("webp")} sizes={sizes} />
      <img {...props} alt={m.alt} srcSet={set("webp")} sizes={sizes} className={className} />
    </picture>
  );
}
