import { createServerFn } from "@tanstack/react-start";
import { client } from "./client";
import { ABOUT_QUERY, POST_QUERY, POSTS_QUERY } from "./queries";

type Block = { _type: string; code?: string; language?: string };

/** Adds highlighted HTML to each code block, on the server. */
async function highlightCode<T extends Block>(body: T[]) {
  // Imported here so the highlighter stays out of the browser bundle.
  const { highlight } = await import("#/lib/highlight");
  return Promise.all(
    body.map(async (block) =>
      block._type === "code"
        ? {
            ...block,
            html: await highlight(block.code ?? "", block.language),
          }
        : block,
    ),
  );
}

export const getPosts = createServerFn({ method: "GET" }).handler(() =>
  client.fetch(POSTS_QUERY),
);

export const getPost = createServerFn({ method: "GET" })
  .validator((input: { slug: string }) => input)
  .handler(async ({ data }) => {
    const post = await client.fetch(POST_QUERY, { slug: data.slug });
    if (!post?.body) return post;
    return { ...post, body: await highlightCode(post.body) };
  });

export const getAbout = createServerFn({ method: "GET" }).handler(async () => {
  const about = await client.fetch(ABOUT_QUERY);
  if (!about?.body) return about;
  return { ...about, body: await highlightCode(about.body) };
});
