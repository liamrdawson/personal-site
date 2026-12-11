import { TanStackDevtools } from "@tanstack/react-devtools";
import {
  createRootRoute,
  HeadContent,
  Link,
  Outlet,
  Scripts,
} from "@tanstack/react-router";
import { TanStackRouterDevtoolsPanel } from "@tanstack/react-router-devtools";
import type { ReactNode } from "react";
import { Footer } from "#/components/Footer";
import { Header } from "#/components/Header";
import { SITE_NAME } from "#/lib/site";
import appCss from "../styles.css?url";

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      // Matches the page's paper colour, for browser toolbars on phones.
      { name: "theme-color", content: "#f9f6f0" },
      { title: SITE_NAME },
      { property: "og:site_name", content: SITE_NAME },
    ],
    links: [{ rel: "stylesheet", href: appCss }],
  }),
  shellComponent: RootDocument,
  component: RootLayout,
  notFoundComponent: () => (
    <>
      <p className="font-content text-ink-muted">
        Sorry, that page doesn't exist.
      </p>
      <p className="mt-paragraph font-content">
        <Link to="/" className="link">
          All posts
        </Link>
      </p>
    </>
  ),
});

export function RootLayout() {
  return (
    // At least the window's height, so the footer sits at the bottom of
    // short pages rather than partway up.
    <div className="flex min-h-dvh flex-col">
      <Header />
      <main className="mx-auto w-full max-w-2xl flex-1 px-6 py-10">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}

function RootDocument({ children }: { children: ReactNode }) {
  return (
    <html lang="en-GB">
      <head>
        <HeadContent />
      </head>
      <body className="bg-paper text-ink antialiased">
        {children}
        {import.meta.env.DEV && (
          <TanStackDevtools
            config={{ position: "bottom-right" }}
            plugins={[
              {
                name: "TanStack Router",
                render: <TanStackRouterDevtoolsPanel />,
              },
            ]}
          />
        )}
        <Scripts />
      </body>
    </html>
  );
}
