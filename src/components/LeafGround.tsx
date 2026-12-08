import { SIZES, responsive } from "@/lib/media";

/**
 * A soft leaf ground behind a section (public/images/backgrounds,
 * leaf-ground-01 … 10): decoration only. It is multiplied onto the
 * section's own colour, so the section keeps its ground and only the
 * leaves show (index.css, .leaf-ground). The section takes the class
 * `has-leaf-ground`. One per page as a rule; One Holland Village's page
 * has two (08 behind the photographs, 03 behind Getting here).
 */
export function LeafGround({ image, className = "" }: { image: number; className?: string }) {
  const src = `/images/backgrounds/leaf-ground-${String(image).padStart(2, "0")}.png`;
  return (
    <img
      className={`leaf-ground ${className}`.trim()}
      {...responsive(src, SIZES.full)}
      alt=""
      aria-hidden="true"
      loading="lazy"
      decoding="async"
    />
  );
}
