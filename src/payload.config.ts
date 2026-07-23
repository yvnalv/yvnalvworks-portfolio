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
import { Resume } from "./globals/Resume";

const filename = fileURLToPath(import.meta.url);
const dirname = path.dirname(filename);

export default buildConfig({
  // No serverURL on purpose: it would make media URLs absolute
  // (http://host/api/media/file/...), which next/image treats as remote and
  // rejects (400) unless allow-listed. Keeping them relative lets next/image
  // optimize them as same-origin. Absolute Open Graph URLs come from Next's
  // metadataBase (NEXT_PUBLIC_SERVER_URL), not from Payload.
  admin: {
    user: Users.slug,
    // Use Payload's built-in avatar instead of Gravatar so the admin makes no
    // external image request (keeps the CSP tight — no gravatar.com needed).
    avatar: "default",
  },
  collections: [Projects, Articles, Services, Media, Users],
  globals: [SiteSettings, Resume],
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
