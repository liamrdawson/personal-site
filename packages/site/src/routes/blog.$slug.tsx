import { createFileRoute, notFound } from "@tanstack/react-router";
import { PostBody } from "#/components/PostBody";
import { getPost } from "#/lib/sanity/api";

export const Route = createFileRoute("/blog/$slug")({
  loader: async ({ params }) => {
    const post = await getPost({ data: { slug: params.slug } });
    if (!post) throw notFound();
    return post;
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? [
          { title: `${loaderData.title} | Liam Dawson` },
          { name: "description", content: loaderData.description },
          { property: "og:title", content: loaderData.title },
          { property: "og:description", content: loaderData.description },
          { property: "og:type", content: "article" },
        ]
      : [],
  }),
  component: BlogPost,
});

function BlogPost() {
  const post = Route.useLoaderData();

  return (
    <article>
      <h1>{post.title}</h1>
      {post.publishedAt && (
        <time
          dateTime={post.publishedAt}
          className="mt-2 block text-small text-neutral-500"
        >
          {new Date(post.publishedAt).toLocaleDateString("en-GB", {
            dateStyle: "long",
          })}
        </time>
      )}
      {post.body && (
        <div className="mt-paragraph">
          <PostBody value={post.body} />
        </div>
      )}
    </article>
  );
}
