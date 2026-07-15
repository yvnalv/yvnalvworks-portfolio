import type { Access } from "payload";

/**
 * Logged-in users (the admin) see everything; anonymous visitors only ever see
 * published documents. Reused by every public content collection.
 */
export const publishedOnly: Access = ({ req: { user } }) => {
  if (user) return true;
  return {
    _status: { equals: "published" },
  };
};
