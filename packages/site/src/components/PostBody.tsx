import { PortableText, type PortableTextComponents } from "@portabletext/react";
import { urlFor } from "#/lib/sanity/image";
import type { POST_QUERY_RESULT } from "#/lib/sanity/sanity.types";

export type PostBodyValue = NonNullable<NonNullable<POST_QUERY_RESULT>["body"]>;

type SanityImage = { _key?: string; alt?: string; asset?: { _ref: string } };

function BodyImage({ value }: { value: SanityImage }) {
  if (!value.asset) return null;
  return (
    <img
      src={urlFor(value).width(1200).fit("max").url()}
      alt={value.alt ?? ""}
      loading="lazy"
      className="my-8 w-full rounded"
    />
  );
}

const components: PortableTextComponents = {
  types: {
    image: ({ value }) => <BodyImage value={value} />,
    gallery: ({ value }: { value: { images?: SanityImage[] } }) => (
      <div className="my-8 grid gap-4 sm:grid-cols-2">
        {value.images?.map((image, i) => (
          <BodyImage key={image._key ?? i} value={image} />
        ))}
      </div>
    ),
    code: ({ value }: { value: { code?: string; language?: string } }) => (
      <pre className="my-6 overflow-x-auto rounded bg-neutral-900 p-4 text-sm text-neutral-100">
        <code data-language={value.language}>{value.code}</code>
      </pre>
    ),
  },
  marks: {
    code: ({ children }) => (
      <code className="rounded bg-neutral-100 px-1 py-0.5 text-[0.9em]">
        {children}
      </code>
    ),
    link: ({ value, children }) => {
      const href: string = value?.href ?? "#";
      const external = /^https?:\/\//.test(href);
      return (
        <a
          href={href}
          className="underline underline-offset-4"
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
    <div className="prose-like space-y-5 font-content leading-relaxed">
      <PortableText value={value} components={components} />
    </div>
  );
}
