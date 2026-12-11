import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { PostBody } from "#/components/PostBody";
import { SlidingImage } from "#/components/SlidingImage";
import { formatDate } from "#/lib/date";
import { getPost } from "#/lib/sanity/api";
import { urlFor } from "#/lib/sanity/image";
import { pageAddress } from "#/lib/site";

export const Route = createFileRoute("/blog/$slug")({
  loader: async ({ params }) => {
    const post = await getPost({ data: { slug: params.slug } });
    if (!post) throw notFound();
    return post;
  },
  head: ({ loaderData, params }) => {
    if (!loaderData) return {};
    const address = pageAddress(`/blog/${params.slug}`);
    return {
      links: address.links,
      meta: [
        { title: `${loaderData.title} | Liam Dawson` },
        { name: "description", content: loaderData.description },
        { property: "og:title", content: loaderData.title },
        { property: "og:description", content: loaderData.description },
        { property: "og:type", content: "article" },
        ...address.meta,
        ...(loaderData.mainImage?.asset
          ? [
              {
                property: "og:image",
                content: urlFor(loaderData.mainImage)
                  .width(1200)
                  .height(630)
                  .fit("crop")
                  .url(),
              },
            ]
          : []),
      ],
    };
  },
  component: BlogPost,
});

function BlogPost() {
  const post = Route.useLoaderData();

  return (
    <>
      <article>
        <h1>{post.title}</h1>
        {post.publishedAt && (
          <time
            dateTime={post.publishedAt}
            className="mt-2 block text-small text-ink-muted"
          >
            {formatDate(post.publishedAt)}
          </time>
        )}
        {post.mainImage && (
          // Keyed by post so the reveal replays when moving between posts.
          <div key={post._id} className="mt-8">
            <SlidingImage image={post.mainImage} />
          </div>
        )}
        {post.body && (
          <div className="mt-paragraph">
            <PostBody value={post.body} />
          </div>
        )}
      </article>
      {/* The way back once you've finished reading. */}
      <p className="mt-section font-content">
        <Link to="/" className="link">
          All posts
        </Link>
      </p>
    </>
  );
}
