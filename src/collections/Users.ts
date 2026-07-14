import type { CollectionConfig } from "payload";

// Admin/editor accounts. Auth is enabled so this collection powers /admin login.
export const Users: CollectionConfig = {
  slug: "users",
  auth: true,
  admin: {
    useAsTitle: "email",
  },
  fields: [
    // `email` and `password` are added automatically by `auth: true`.
    {
      name: "name",
      type: "text",
    },
  ],
};
