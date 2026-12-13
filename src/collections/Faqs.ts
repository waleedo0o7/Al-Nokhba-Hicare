import type { CollectionConfig } from "payload";

import { isAdmin, isAdminOrEditor, publishedOrAuthenticated } from "../access";

export const Faqs: CollectionConfig = {
  slug: "faqs",
  versions: {
    drafts: true,
  },
  admin: {
    useAsTitle: "question",
    defaultColumns: [
      "question",
      "category",
      "medicallyReviewed",
      "displayOrder",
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
      name: "question",
      type: "text",
      localized: true,
      required: true,
    },
    {
      name: "answer",
      type: "textarea",
      localized: true,
      required: true,
    },
    {
      name: "category",
      type: "select",
      options: [
        {
          label: "General",
          value: "general",
        },
        {
          label: "Appointments",
          value: "appointments",
        },
        {
          label: "Emergency",
          value: "emergency",
        },
        {
          label: "Departments",
          value: "departments",
        },
      ],
    },
    {
      name: "relatedDepartment",
      type: "relationship",
      relationTo: "departments",
    },
    {
      name: "medicallyReviewed",
      type: "checkbox",
      defaultValue: false,
    },
    {
      name: "displayOrder",
      type: "number",
      defaultValue: 0,
    },
  ],
};
