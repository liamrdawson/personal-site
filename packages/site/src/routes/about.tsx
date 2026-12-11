import { createFileRoute, notFound } from "@tanstack/react-router";
import { PostBody } from "#/components/PostBody";
import { Slide } from "#/components/SlidingImage";
import { getAbout } from "#/lib/sanity/api";
import { urlFor } from "#/lib/sanity/image";
import type { ABOUT_QUERY_RESULT } from "#/lib/sanity/sanity.types";
import { pageAddress, SITE_NAME } from "#/lib/site";

type Photo = NonNullable<NonNullable<ABOUT_QUERY_RESULT>["photos"]>[number];

/** Portrait photos, cropped to 4:5 around their hotspot. */
const photoUrl = (photo: Photo, width: number) =>
  urlFor({
    asset: photo.asset ?? { _ref: "" },
    crop: photo.crop ?? undefined,
    hotspot: photo.hotspot ?? undefined,
  })
    .width(width)
    .height(Math.round((width * 5) / 4))
    .fit("crop")
    .url();

export const Route = createFileRoute("/about")({
  loader: async () => {
    const about = await getAbout();
    if (!about) throw notFound();
    return about;
  },
  head: ({ loaderData }) => {
    if (!loaderData) return {};
    const address = pageAddress("/about");
    const photos = loaderData.photos ?? [];
    const preview = photos[1] ?? photos[0];
    return {
      meta: [
        { title: `About | ${SITE_NAME}` },
        { name: "description", content: loaderData.description ?? undefined },
        { property: "og:title", content: `About | ${SITE_NAME}` },
        {
          property: "og:description",
          content: loaderData.description ?? undefined,
        },
        { property: "og:type", content: "profile" },
        ...(preview?.asset
          ? [{ property: "og:image", content: photoUrl(preview, 1200) }]
          : []),
        ...address.meta,
      ],
      links: address.links,
    };
  },
  component: About,
});

function About() {
  const about = Route.useLoaderData();
  const photos = (about.photos ?? []).filter((photo) => photo.asset);

  return (
    <article>
      <h1>About</h1>
      {photos.length > 0 && (
        // Three side by side; on phones only the middle one, at full width.
        <div className="mt-8 grid grid-cols-1 gap-4 min-[500px]:grid-cols-3">
          {photos.map((photo, i) => (
            <div
              key={photo._key}
              className={
                photos.length === 3 && i !== 1
                  ? "hidden min-[500px]:block"
                  : undefined
              }
            >
              <Slide>
                <img
                  src={photoUrl(photo, 800)}
                  srcSet={[400, 800, 1200]
                    .map((w) => `${photoUrl(photo, w)} ${w}w`)
                    .join(", ")}
                  sizes="(min-width: 500px) 13rem, calc(100vw - 3rem)"
                  width={400}
                  height={500}
                  alt={photo.alt}
                  fetchPriority="high"
                  className="aspect-4/5 w-full object-cover"
                />
              </Slide>
            </div>
          ))}
        </div>
      )}
      {about.body && (
        <div className="mt-paragraph">
          <PostBody value={about.body} />
        </div>
      )}
    </article>
  );
}
