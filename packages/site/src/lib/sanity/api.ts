import { createServerFn } from "@tanstack/react-start";
import { client } from "./client";
import { POST_QUERY, POSTS_QUERY } from "./queries";

export const getPosts = createServerFn({ method: "GET" }).handler(() =>
  client.fetch(POSTS_QUERY),
);

export const getPost = createServerFn({ method: "GET" })
  .validator((input: { slug: string }) => input)
  .handler(async ({ data }) => {
    const post = await client.fetch(POST_QUERY, { slug: data.slug });
    if (!post?.body) return post;

    // Imported here so the highlighter stays out of the browser bundle.
    const { highlight } = await import("#/lib/highlight");
    const body = await Promise.all(
      post.body.map(async (block) =>
        block._type === "code"
          ? {
              ...block,
              html: await highlight(block.code ?? "", block.language),
            }
          : block,
      ),
    );
    return { ...post, body };
  });
