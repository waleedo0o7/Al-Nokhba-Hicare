import type { CollectionConfig } from "payload";

import { isAdmin, isAdminOrEditor, publishedOrAuthenticated } from "../access";
import { seoFields } from "../fields/seo";

export const Departments: CollectionConfig = {
  slug: "departments",
  versions: {
    drafts: true,
  },
  admin: {
    useAsTitle: "name",
    defaultColumns: ["name", "slug", "isFeatured", "displayOrder", "_status"],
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
    {
      name: "displayOrder",
      type: "number",
      defaultValue: 0,
    },
    {
      name: "whatsappAvailable",
      type: "checkbox",
      defaultValue: true,
    },
    seoFields(),
  ],
};
