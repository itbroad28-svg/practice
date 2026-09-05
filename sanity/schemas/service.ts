import { defineType, defineField } from "sanity";

export default defineType({
  name: "service",
  title: "Service",
  type: "document",
  fields: [
    defineField({ name: "name", type: "string", validation: (R) => R.required() }),
    defineField({
      name: "slug",
      type: "slug",
      options: { source: "name", maxLength: 96 },
      validation: (R) => R.required(),
    }),
    defineField({ name: "summary", type: "string", validation: (R) => R.required() }),
    defineField({ name: "description", type: "text", rows: 4, validation: (R) => R.required() }),
    defineField({ name: "forConditions", title: "For conditions", type: "array", of: [{ type: "string" }] }),
    defineField({ name: "order", type: "number", validation: (R) => R.required() }),
  ],
  orderings: [{ title: "Display order", name: "orderAsc", by: [{ field: "order", direction: "asc" }] }],
});
