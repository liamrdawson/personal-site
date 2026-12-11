import { PortableText, type PortableTextComponents } from "@portabletext/react";
import { urlFor } from "#/lib/sanity/image";
import type { POST_QUERY_RESULT } from "#/lib/sanity/sanity.types";
import { PhotoStack } from "./PhotoStack";

export type PostBodyValue = NonNullable<NonNullable<POST_QUERY_RESULT>["body"]>;

type SanityImage = { _key?: string; alt?: string; asset?: { _ref: string } };

function BodyImage({ value }: { value: SanityImage }) {
  if (!value.asset) return null;
  return (
    <img
      src={urlFor(value).width(1200).fit("max").url()}
      alt={value.alt ?? ""}
      loading="lazy"
      className="my-8 w-full"
    />
  );
}

const components: PortableTextComponents = {
  types: {
    image: ({ value }) => <BodyImage value={value} />,
    gallery: ({ value }) => <PhotoStack gallery={value} />,
    code: ({
      value,
    }: {
      value: { code?: string; language?: string; html?: string };
    }) =>
      value.html ? (
        <div
          className="mt-paragraph text-small [&>pre]:overflow-x-auto [&>pre]:p-4"
          data-language={value.language}
          // biome-ignore lint/security/noDangerouslySetInnerHtml: Shiki's output, made on the server; it escapes the code.
          dangerouslySetInnerHTML={{ __html: value.html }}
        />
      ) : (
        <pre className="mt-paragraph overflow-x-auto bg-paper-deep p-4 text-small">
          <code data-language={value.language}>{value.code}</code>
        </pre>
      ),
  },
  marks: {
    code: ({ children }) => (
      <code className="bg-paper-deep px-1 py-0.5 text-small">{children}</code>
    ),
    link: ({ value, children }) => {
      const href: string = value?.href ?? "#";
      const external = /^https?:\/\//.test(href);
      return (
        <a
          href={href}
          className="border-b border-current transition-colors duration-250 ease-out hover:border-transparent"
          {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
        >
          {children}
        </a>
      );
    },
  },
};

export function PostBody({ value }: { value: PostBodyValue }) {
  return (
    <div className="prose-content">
      <PortableText value={value} components={components} />
    </div>
  );
}
