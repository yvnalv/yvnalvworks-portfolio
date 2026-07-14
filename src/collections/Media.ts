import type { CollectionConfig } from "payload";
import path from "path";

// Uploaded media (project covers, screenshots, article images).
// Files are stored under <cwd>/public/media so they are served as static assets
// (cwd is the project root in dev and /app in the Docker image).
export const Media: CollectionConfig = {
  slug: "media",
  access: {
    read: () => true,
  },
  upload: {
    staticDir: path.resolve(process.cwd(), "public/media"),
  },
  fields: [
    {
      name: "alt",
      type: "text",
      required: true,
    },
  ],
};
