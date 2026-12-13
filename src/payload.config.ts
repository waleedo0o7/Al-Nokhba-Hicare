import path from "node:path";
import { fileURLToPath } from "node:url";
import { postgresAdapter } from "@payloadcms/db-postgres";
import { lexicalEditor } from "@payloadcms/richtext-lexical";
import { buildConfig } from "payload";
import sharp from "sharp";

import { Articles } from "./collections/Articles";
import { BookingRequests } from "./collections/BookingRequests";
import { Branches } from "./collections/Branches";
import { Departments } from "./collections/Departments";
import { Doctors } from "./collections/Doctors";
import { Faqs } from "./collections/Faqs";
import { Media } from "./collections/Media";
import { Services } from "./collections/Services";
import { Users } from "./collections/Users";
import { HomePage } from "./globals/HomePage";
import { LegalPages } from "./globals/LegalPages";
import { Navigation } from "./globals/Navigation";
import { SiteSettings } from "./globals/SiteSettings";

const filename = fileURLToPath(import.meta.url);
const dirname = path.dirname(filename);

export default buildConfig({
  admin: {
    user: Users.slug,
    importMap: {
      baseDir: path.resolve(dirname),
    },
  },
  collections: [
    Users,
    Media,
    Departments,
    Doctors,
    Services,
    Branches,
    Articles,
    Faqs,
    BookingRequests,
  ],
  globals: [SiteSettings, Navigation, HomePage, LegalPages],
  editor: lexicalEditor(),
  secret: process.env.PAYLOAD_SECRET || "",
  typescript: {
    outputFile: path.resolve(dirname, "payload-types.ts"),
  },
  db: postgresAdapter({
    pool: {
      connectionString: process.env.DATABASE_URI || "",
    },
    migrationDir: path.resolve(dirname, "migrations"),
  }),
  localization: {
    locales: [
      {
        label: "العربية",
        code: "ar",
      },
      {
        label: "English",
        code: "en",
      },
    ],
    defaultLocale: "ar",
    fallback: true,
  },
  sharp,
});
