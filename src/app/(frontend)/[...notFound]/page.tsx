import { notFound } from "next/navigation";

// Any path not matched by a real route falls here and renders the branded
// (frontend)/not-found.tsx (with navbar + footer). Specific routes always win
// over this catch-all; /admin and /api live in the (payload) group, untouched.
export default function CatchAllNotFound() {
  notFound();
}
