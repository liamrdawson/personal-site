import { createServerFn } from "@tanstack/react-start";
import { client } from "./client";
import { POST_QUERY, POSTS_QUERY } from "./queries";

export const getPosts = createServerFn({ method: "GET" }).handler(() =>
  client.fetch(POSTS_QUERY),
);

export const getPost = createServerFn({ method: "GET" })
  .validator((input: { slug: string }) => input)
  .handler(({ data }) => client.fetch(POST_QUERY, { slug: data.slug }));
