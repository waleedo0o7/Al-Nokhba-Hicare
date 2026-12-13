import type { CollectionConfig } from "payload";

import { isAdmin, isAdminOrEditor, publishedOrAuthenticated } from "../access";
import { seoFields } from "../fields/seo";

export const Services: CollectionConfig = {
  slug: "services",
  versions: {
    drafts: true,
  },
  admin: {
    useAsTitle: "name",
    defaultColumns: ["name", "department", "isFeatured", "_status"],
  },
  access: {
    read: publishedOrAuthenticated,
    create: isAdminOrEditor,
    update: isAdminOrEditor,
    delete: isAdmin,
  },
  fields: [
    {
      name: "name",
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
      name: "department",
      type: "relationship",
      relationTo: "departments",
    },
    {
      name: "shortDescription",
      type: "textarea",
      localized: true,
      required: true,
    },
    {
      name: "description",
      type: "richText",
      localized: true,
    },
    {
      name: "image",
      type: "upload",
      relationTo: "media",
    },
    {
      name: "isFeatured",
      type: "checkbox",
      defaultValue: false,
    },
    seoFields(),
  ],
};
