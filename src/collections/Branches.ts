import type { CollectionConfig } from "payload";

import {
  isAdmin,
  isAdminOrEditor,
  publishedOrAuthenticated,
} from "../access";
import { verifiedContactFields } from "../fields/verifiedContact";

export const Branches: CollectionConfig = {
  slug: "branches",
  versions: {
    drafts: true,
  },
  admin: {
    useAsTitle: "name",
    defaultColumns: ["name", "phone", "isPrimary", "phoneVerified", "_status"],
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
      name: "address",
      type: "textarea",
      localized: true,
      required: true,
    },
    ...verifiedContactFields("phone", "Phone"),
    ...verifiedContactFields("emergencyPhone", "Emergency phone"),
    ...verifiedContactFields("whatsappNumber", "WhatsApp"),
    {
      name: "workingHours",
      type: "textarea",
      localized: true,
    },
    ...verifiedContactFields("mapUrl", "Map URL"),
    {
      name: "isPrimary",
      type: "checkbox",
      defaultValue: false,
    },
    {
      name: "channelVerified",
      label: "Legacy channel verification",
      type: "checkbox",
      defaultValue: false,
      admin: { readOnly: true },
      access: {
        create: () => false,
        update: () => false,
      },
    },
  ],
};
