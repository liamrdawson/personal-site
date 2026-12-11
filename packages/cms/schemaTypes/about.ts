import { defineField, defineType } from "sanity";

/** The About page. There is only ever one: see the Studio structure. */
export default defineType({
  name: "about",
  title: "About",
  type: "document",
  fields: [
    defineField({
      name: "description",
      title: "Description",
      description: "For search engines and link previews.",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "photos",
      title: "Photos",
      description:
        "Three portraits, shown side by side. Phones show only the middle one, which is also the link preview image.",
      type: "array",
      validation: (rule) => rule.required().length(3),
      options: { layout: "grid" },
      of: [
        {
          type: "image",
          options: { hotspot: true },
          fields: [
            {
              title: "Alternative Text",
              name: "alt",
              type: "string",
              validation: (rule) => rule.required(),
              options: { isHighlighted: true },
            },
          ],
        },
      ],
    }),
    defineField({
      name: "body",
      title: "Body",
      type: "blockContent",
      validation: (rule) => rule.required(),
    }),
  ],
  preview: {
    prepare: () => ({ title: "About" }),
  },
});
