import { createFileRoute } from "@tanstack/react-router";
import photo1 from "#/assets/about/1.jpg";
import photo2 from "#/assets/about/2.jpg";
import photo3 from "#/assets/about/3.jpg";
import { Slide } from "#/components/SlidingImage";
import { pageAddress, SITE_NAME, SITE_URL } from "#/lib/site";

const DESCRIPTION = "About Liam Dawson: husband, father, software engineer.";

/** Three 35mm portraits. On phones only the middle one, at full width. */
const PHOTOS = [
  {
    src: photo1,
    alt: "A blurry black and white 35mm photo of Liam smiling at the camera",
    wide: true,
  },
  {
    src: photo2,
    alt: "A black and white 35mm photo of Liam smiling at the camera",
    wide: false,
  },
  {
    src: photo3,
    alt: "A blurry black and white 35mm photo of Liam smiling at the camera",
    wide: true,
  },
];

export const Route = createFileRoute("/about")({
  head: () => {
    const address = pageAddress("/about");
    return {
      meta: [
        { title: `About | ${SITE_NAME}` },
        { name: "description", content: DESCRIPTION },
        { property: "og:title", content: `About | ${SITE_NAME}` },
        { property: "og:description", content: DESCRIPTION },
        { property: "og:type", content: "profile" },
        { property: "og:image", content: new URL(photo2, SITE_URL).href },
        ...address.meta,
      ],
      links: address.links,
    };
  },
  component: About,
});

function About() {
  return (
    <article>
      <h1>About</h1>
      <div className="mt-8 grid grid-cols-1 gap-4 min-[500px]:grid-cols-3">
        {PHOTOS.map((photo) => (
          <div
            key={photo.src}
            className={photo.wide ? "hidden min-[500px]:block" : undefined}
          >
            <Slide>
              <img
                src={photo.src}
                alt={photo.alt}
                width={600}
                height={750}
                fetchPriority="high"
                className="aspect-4/5 w-full object-cover"
              />
            </Slide>
          </div>
        ))}
      </div>
      <div className="mt-paragraph prose-content">
        <p>Hi, I’m Liam.</p>
        <p>I’m a husband, father, software engineer, and curious tinkerer.</p>
        <p>
          Born and raised in North Wales, I initially worked in the TV industry
          in London after university, but soon found my true passion in tech.
          Now based in Winchester, England, I specialise in full-stack web
          development, helping brands optimise their digital experiences and
          deliver outstanding customer journeys.
        </p>
        <p>
          I’m fortunate to work in a field where innovation drives change, and I
          love that I get to use my skills to enhance people’s everyday online
          experiences and support the scalability of great companies.
        </p>
        <p>
          On this site, I share insights and learnings from my journey in
          software engineering. From industry trends to personal insights, I
          enjoy jotting down ideas that might be valuable for others.
        </p>
        <p>
          Outside of work, my favourite things are spending time with my family,
          photography, and, on the very rare occasion, exercise.
        </p>
      </div>
    </article>
  );
}
