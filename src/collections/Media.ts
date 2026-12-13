import path from "node:path";
import { fileURLToPath } from "node:url";
import type { Access, CollectionConfig } from "payload";

const filename = fileURLToPath(import.meta.url);
const dirname = path.dirname(filename);

const isAuthenticated: Access = ({ req: { user } }) => Boolean(user);

export const Media: CollectionConfig = {
  slug: "media",
  access: {
    read: () => true,
    create: isAuthenticated,
    update: isAuthenticated,
    delete: isAuthenticated,
  },
  upload: {
    staticDir: path.resolve(dirname, "../../media"),
  },
  fields: [
    {
      name: "alt",
      type: "text",
      required: true,
      localized: true,
    },
    {
      name: "source",
      type: "text",
    },
    {
      name: "copyright",
      type: "text",
    },
  ],
};
