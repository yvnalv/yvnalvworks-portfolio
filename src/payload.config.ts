import path from "path";
import { fileURLToPath } from "url";

import { postgresAdapter } from "@payloadcms/db-postgres";
import { lexicalEditor } from "@payloadcms/richtext-lexical";
import { buildConfig } from "payload";
import sharp from "sharp";

import { Users } from "./collections/Users";
import { Media } from "./collections/Media";
import { Projects } from "./collections/Projects";
import { Articles } from "./collections/Articles";
import { Services } from "./collections/Services";
import { SiteSettings } from "./globals/SiteSettings";

const filename = fileURLToPath(import.meta.url);
const dirname = path.dirname(filename);

export default buildConfig({
  // Used to build absolute URLs (e.g. Open Graph images). Must be set to the
  // public origin in production, or social previews point at localhost.
  serverURL: process.env.NEXT_PUBLIC_SERVER_URL || "",
  admin: {
    user: Users.slug,
    // Use Payload's built-in avatar instead of Gravatar so the admin makes no
    // external image request (keeps the CSP tight — no gravatar.com needed).
    avatar: "default",
  },
  collections: [Projects, Articles, Services, Media, Users],
  globals: [SiteSettings],
  editor: lexicalEditor(),
  secret: process.env.PAYLOAD_SECRET || "",
  typescript: {
    outputFile: path.resolve(dirname, "payload-types.ts"),
  },
  db: postgresAdapter({
    // Migrations live in src/migrations and are applied with `payload migrate`
    // (run on container startup — see docker-entrypoint.sh).
    migrationDir: path.resolve(dirname, "migrations"),
    // Disable dev auto-push so every environment gets its schema the same way:
    // from migrations. Push would silently drift the dev DB, which then makes
    // `payload migrate` stop and ask for confirmation (hanging the container).
    push: false,
    pool: {
      connectionString: process.env.DATABASE_URI || "",
    },
  }),
  sharp,
});
