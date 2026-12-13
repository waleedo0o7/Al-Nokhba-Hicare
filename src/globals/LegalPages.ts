import type { GlobalConfig } from "payload";

import { isAdmin, isAdminField } from "../access";
import { seoFields } from "../fields/seo";

export const LegalPages: GlobalConfig = {
  slug: "legal-pages",
  access: {
    read: () => true,
    update: isAdmin,
  },
  fields: [
    {
      name: "privacyTitle",
      type: "text",
      localized: true,
    },
    {
      name: "privacyUpdatedAt",
      type: "date",
    },
    {
      name: "privacyContent",
      type: "richText",
      localized: true,
    },
    {
      name: "privacyApproved",
      type: "checkbox",
      defaultValue: false,
      access: {
        update: isAdminField,
      },
    },
    {
      name: "termsTitle",
      type: "text",
      localized: true,
    },
    {
      name: "termsContent",
      type: "richText",
      localized: true,
    },
    seoFields(),
  ],
};
