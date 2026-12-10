import {
  createMemoryHistory,
  createRouter,
  RouterProvider,
} from "@tanstack/react-router";
import { render } from "@testing-library/react";
import { routeTree } from "#/routeTree.gen";

/** Renders the real route tree in memory, starting at `path`. */
export async function renderApp(path = "/") {
  const router = createRouter({
    routeTree,
    history: createMemoryHistory({ initialEntries: [path] }),
  });
  await router.load();
  return { router, ...render(<RouterProvider router={router} />) };
}
