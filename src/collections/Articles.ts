import type { CollectionConfig } from "payload";

import { isAdmin, isAdminOrEditor, publishedOrAuthenticated } from "../access";
import { seoFields } from "../fields/seo";

export const Articles: CollectionConfig = {
  slug: "articles",
  versions: {
    drafts: true,
  },
  admin: {
    useAsTitle: "title",
    defaultColumns: ["title", "category", "publishedAt", "_status"],
  },
  access: {
    read: publishedOrAuthenticated,
    create: isAdminOrEditor,
    update: isAdminOrEditor,
    delete: isAdmin,
  },
  fields: [
    {
      name: "title",
      type: "text",
      localized: true,
      required: true,
    },
    {
      name: "slug",
      type: "text",
      unique: true,
      required: true,
      index: true,
    },
    {
      name: "excerpt",
      type: "textarea",
      localized: true,
      required: true,
    },
    {
      name: "content",
      type: "richText",
      localized: true,
      required: true,
    },
    {
      name: "publishedAt",
      type: "date",
      index: true,
    },
    {
      name: "category",
      type: "select",
      options: [
        {
          label: "Health Tips",
          value: "health-tips",
        },
        {
          label: "Hospital News",
          value: "hospital-news",
        },
        {
          label: "Medical Guide",
          value: "medical-guide",
        },
      ],
    },
    {
      name: "relatedDepartment",
      type: "relationship",
      relationTo: "departments",
    },
    {
      name: "authorDoctor",
      type: "relationship",
      relationTo: "doctors",
    },
    {
      name: "coverImage",
      type: "upload",
      relationTo: "media",
    },
    seoFields(),
  ],
};
