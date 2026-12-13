import type { Field } from "payload";

export function seoFields(): Field {
  return {
    name: "seo",
    type: "group",
    label: "SEO",
    fields: [
      {
        name: "title",
        type: "text",
        localized: true,
      },
      {
        name: "description",
        type: "textarea",
        localized: true,
      },
      {
        name: "canonicalUrl",
        type: "text",
      },
      {
        name: "noIndex",
        type: "checkbox",
        defaultValue: false,
      },
    ],
  };
}
