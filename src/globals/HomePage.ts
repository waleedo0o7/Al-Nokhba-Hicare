import type { GlobalConfig } from "payload";

import { isAdmin } from "../access";
import { seoFields } from "../fields/seo";

export const HomePage: GlobalConfig = {
  slug: "home-page",
  access: {
    read: () => true,
    update: isAdmin,
  },
  fields: [
    {
      name: "heroTitle",
      type: "text",
      localized: true,
    },
    {
      name: "heroSubtitle",
      type: "textarea",
      localized: true,
    },
    {
      name: "heroCtaLabel",
      type: "text",
      localized: true,
    },
    {
      name: "emergencyBannerTitle",
      type: "text",
      localized: true,
    },
    {
      name: "emergencyBannerText",
      type: "textarea",
      localized: true,
    },
    {
      name: "aboutSectionTitle",
      type: "text",
      localized: true,
    },
    {
      name: "aboutSectionBody",
      type: "textarea",
      localized: true,
    },
    seoFields(),
  ],
};
