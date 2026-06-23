import path from "node:path";
import { fileURLToPath } from "node:url";

import { loadEnvConfig } from "@next/env";
import type { NextConfig } from "next";

const landingRoot = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.join(landingRoot, "..");

/** Root `.env` is shared; `landing/.env` can override. */
loadEnvConfig(repoRoot);
loadEnvConfig(landingRoot);

const nextConfig: NextConfig = {
  turbopack: {
    root: landingRoot,
  },
};

export default nextConfig;
