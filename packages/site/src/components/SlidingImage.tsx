import type { ReactNode } from "react";
import { urlFor } from "#/lib/sanity/image";
import type { POST_QUERY_RESULT } from "#/lib/sanity/sanity.types";

type SanityImage = NonNullable<NonNullable<POST_QUERY_RESULT>["mainImage"]>;

const WIDTH = 700;
const HEIGHT = 500;

/**
 * Glides its photo into place, as on the previous site: the frame slides up
 * to reveal it while the photo slides down and zooms out to fit.
 */
export function Slide({ children }: { children: ReactNode }) {
  return (
    <div className="overflow-hidden">
      <div className="motion-safe:animate-asset-slide-up overflow-hidden">
        <div className="motion-safe:animate-asset-slide-down">{children}</div>
      </div>
    </div>
  );
}

/** A post's main photo, sliding into place. */
export function SlidingImage({ image }: { image: SanityImage }) {
  const { asset } = image;
  if (!asset) return null;

  const src = (width: number) =>
    urlFor({
      asset,
      crop: image.crop ?? undefined,
      hotspot: image.hotspot ?? undefined,
    })
      .width(width)
      .height(Math.round((width * HEIGHT) / WIDTH))
      .fit("crop")
      .url();

  return (
    <Slide>
      <img
        src={src(WIDTH * 2)}
        srcSet={[WIDTH, WIDTH * 2, WIDTH * 3]
          .map((w) => `${src(w)} ${w}w`)
          .join(", ")}
        sizes="(min-width: 42rem) 39rem, calc(100vw - 3rem)"
        width={WIDTH}
        height={HEIGHT}
        alt={image.alt ?? ""}
        fetchPriority="high"
        className="aspect-7/5 w-full object-cover"
      />
    </Slide>
  );
}
