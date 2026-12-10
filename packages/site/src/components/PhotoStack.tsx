import { useRef, useState } from "react";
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

/** How far a finger must travel sideways to count as a swipe, in px. */
const SWIPE_DISTANCE = 40;

/**
 * A loose pile of photos, as on the previous site.
 * - Mouse: hover over a photo to bring it to the front; leaving the pile puts
 *   the first photo back on top.
 * - Touch: tap anywhere on the pile for the next photo, or swipe left/right to
 *   go forward/back.
 * - Keyboard and screen readers: focus or activate a photo to bring it forward.
 */
export function PhotoStack({ gallery }: { gallery: Gallery }) {
  const photos = (gallery.images ?? []).filter((p) => p.asset).slice(0, 4);
  const [front, setFront] = useState<number | null>(null);
  // The pointer currently pressed on the pile, to tell taps and swipes apart
  // from mouse clicks and keyboard focus.
  const press = useRef<{ type: string; x: number; y: number; at: number }>(
    null,
  );
  const swiped = useRef(false);
  const layout = LAYOUTS[photos.length];
  if (!layout) return null;

  const count = photos.length;
  const current = front ?? 0;
  const step = (by: number) => setFront((current + by + count) % count);
  const byPointer = () =>
    press.current !== null && Date.now() - press.current.at < 1000;
  const byTouch = () => byPointer() && press.current?.type !== "mouse";

  return (
    <figure
      aria-label={`Photo stack, ${count} photos`}
      className="mt-paragraph grid touch-pan-y grid-cols-12 gap-x-4 lg:gap-x-6"
      onPointerDown={(e) => {
        press.current = {
          type: e.pointerType,
          x: e.clientX,
          y: e.clientY,
          at: Date.now(),
        };
        swiped.current = false;
      }}
      onPointerUp={(e) => {
        const start = press.current;
        if (!start || start.type === "mouse") return;
        const dx = e.clientX - start.x;
        const dy = e.clientY - start.y;
        if (Math.abs(dx) > SWIPE_DISTANCE && Math.abs(dx) > Math.abs(dy)) {
          swiped.current = true;
          press.current = null;
          step(dx < 0 ? 1 : -1);
        }
      }}
      onPointerCancel={() => {
        press.current = null;
      }}
      onPointerLeave={(e) => {
        if (e.pointerType === "mouse") setFront(null);
      }}
    >
      {photos.map((photo, i) => {
        const [start, end, offset] = layout[i];
        const onTop = current === i;
        const size = dimensions(photo);
        return (
          <button
            key={photo._key}
            type="button"
            aria-current={onTop}
            data-front={onTop}
            onPointerEnter={(e) => {
              if (e.pointerType === "mouse") setFront(i);
            }}
            onFocus={() => {
              // Focus from a tap is handled by the click; this is keyboard focus.
              if (!byPointer()) setFront(i);
            }}
            onClick={() => {
              if (!swiped.current) {
                if (byTouch()) step(1);
                else setFront(i);
              }
              press.current = null;
            }}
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
      <p aria-live="polite" className="sr-only">
        {front !== null &&
          `Photo ${current + 1} of ${count}: ${photos[current].alt}`}
      </p>
    </figure>
  );
}
