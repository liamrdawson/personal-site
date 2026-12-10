import { useState } from "react";
import { urlFor } from "#/lib/sanity/image";
import type { PostBodyValue } from "./PostBody";

type Gallery = Extract<PostBodyValue[number], { _type: "gallery" }>;
type Photo = NonNullable<Gallery["images"]>[number];

/**
 * Where each photo sits in the 12-column stack, by number of photos:
 * [first column, end column, top offset in 4rem steps]. Same as the old site.
 */
const LAYOUTS: Record<number, [number, number, number][]> = {
  1: [[1, 13, 0]],
  2: [
    [4, 12, 0],
    [1, 11, 1],
  ],
  3: [
    [3, 11, 0],
    [1, 10, 2],
    [4, 13, 4],
  ],
  4: [
    [2, 10, 1],
    [1, 9, 0],
    [3, 11, 2],
    [5, 13, 4],
  ],
};

/** Pixel size of the photo as cropped in Sanity, read from the asset id. */
function dimensions(photo: Photo) {
  const match = photo.asset?._ref.match(/-(\d+)x(\d+)-/);
  if (!match) return undefined;
  const crop = photo.crop;
  return {
    width: Math.round(
      Number(match[1]) * (1 - (crop?.left ?? 0) - (crop?.right ?? 0)),
    ),
    height: Math.round(
      Number(match[2]) * (1 - (crop?.top ?? 0) - (crop?.bottom ?? 0)),
    ),
  };
}

/**
 * A loose pile of photos, as on the previous site. Hover over a photo (or tap
 * or focus it) to bring it to the front; leaving the pile puts the first photo
 * back on top.
 */
export function PhotoStack({ gallery }: { gallery: Gallery }) {
  const photos = (gallery.images ?? []).filter((p) => p.asset).slice(0, 4);
  const [front, setFront] = useState<number | null>(null);
  const layout = LAYOUTS[photos.length];
  if (!layout) return null;

  return (
    <div
      className="mt-paragraph grid grid-cols-12 gap-x-4 lg:gap-x-6"
      onPointerLeave={(e) => {
        if (e.pointerType === "mouse") setFront(null);
      }}
    >
      {photos.map((photo, i) => {
        const [start, end, offset] = layout[i];
        const onTop = front === null ? i === 0 : front === i;
        const size = dimensions(photo);
        return (
          <button
            key={photo._key}
            type="button"
            data-front={onTop}
            onPointerEnter={() => setFront(i)}
            onFocus={() => setFront(i)}
            onClick={() => setFront(i)}
            className={`relative row-start-1 block self-start outline-offset-4 ${onTop ? "z-10" : "z-0"}`}
            style={{
              gridColumn: `${start} / ${end}`,
              marginTop: `${offset * 4}rem`,
            }}
          >
            <img
              src={urlFor(photo).width(800).url()}
              srcSet={[400, 800, 1200]
                .map((w) => `${urlFor(photo).width(w).url()} ${w}w`)
                .join(", ")}
              sizes="(min-width: 42rem) 26rem, 66vw"
              width={size?.width}
              height={size?.height}
              alt={photo.alt}
              loading="lazy"
              className="block h-auto w-full"
            />
          </button>
        );
      })}
    </div>
  );
}
