/* ---------------------------------------------------------------------------
 * The photograph of a row on the Scalp & Hair Concerns pages (the hub's
 * reading paths, an article's consultation): no frame, cropped about its
 * focal point; the row's styles ease it into the cream beside its words
 * (src/styles/concern-pages.css, .shc-row-photo).
 * ------------------------------------------------------------------------- */
import type { CSSProperties } from "react";
import type { ConcernPhoto } from "@/content/concernPages";
import { mediaColor, mediaEntry, responsive } from "@/lib/media";

/** The full width on phones and upright tablets, a little over half the row
    beside its words on wider screens (concern-pages.css, .shc-row). */
const SIZES =
  "(max-width: 860px) 100vw, (orientation: portrait) and (max-width: 1100px) 100vw, min(54vw, 840px)";

export function RowPhoto({ photo }: { photo: ConcernPhoto }) {
  const { image, focus } = photo;
  const entry = mediaEntry(image.src);
  return (
    <figure
      className="shc-row-photo"
      style={
        {
          backgroundColor: mediaColor(image.src),
          "--shc-focus": focus ?? "50% 50%",
        } as CSSProperties
      }
    >
      <img
        {...responsive(image.src, SIZES)}
        width={entry?.width}
        height={entry?.height}
        alt={image.alt}
        loading="lazy"
        decoding="async"
      />
    </figure>
  );
}
