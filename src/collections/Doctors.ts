import type { CollectionConfig } from "payload";

import { isAdmin, isAdminOrEditor, publishedOrAuthenticated } from "../access";
import { seoFields } from "../fields/seo";

export const Doctors: CollectionConfig = {
  slug: "doctors",
  versions: {
    drafts: true,
  },
  admin: {
    useAsTitle: "name",
    defaultColumns: [
      "name",
      "specialty",
      "acceptingBookingRequests",
      "isFeatured",
      "_status",
    ],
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
      name: "title",
      type: "text",
      localized: true,
      required: true,
    },
    {
      name: "specialty",
      type: "text",
      localized: true,
      required: true,
    },
    {
      name: "departments",
      type: "relationship",
      relationTo: "departments",
      hasMany: true,
      required: true,
    },
    {
      name: "branches",
      type: "relationship",
      relationTo: "branches",
      hasMany: true,
    },
    {
      name: "bio",
      type: "richText",
      localized: true,
    },
    {
      name: "qualifications",
      type: "array",
      localized: true,
      fields: [
        {
          name: "text",
          type: "text",
          required: true,
        },
      ],
    },
    {
      name: "scheduleSummary",
      type: "textarea",
      localized: true,
    },
    {
      name: "photo",
      type: "upload",
      relationTo: "media",
    },
    {
      name: "acceptingBookingRequests",
      type: "checkbox",
      defaultValue: true,
    },
    {
      name: "isFeatured",
      type: "checkbox",
      defaultValue: false,
    },
    seoFields(),
  ],
};
