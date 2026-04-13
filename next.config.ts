import type { NextConfig } from "next";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const nextConfig: NextConfig = {
  // Evita confundir este app com o package-lock na pasta do usuário (C:\Users\Frida).
  outputFileTracingRoot: path.join(__dirname),
};

export default nextConfig;
