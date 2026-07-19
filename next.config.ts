import type { NextConfig } from "next";
import { withPayload } from "@payloadcms/next/withPayload";

const nextConfig: NextConfig = {
  images: {
    // Optimization is enabled (sharp is installed). Images are same-origin
    // (Payload media at /api/media/file/* and static /images/*), so no
    // remotePatterns are needed.
    formats: ["image/avif", "image/webp"],
  },
};

export default withPayload(nextConfig);
