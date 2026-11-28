import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

export default defineConfig([
  ...nextVitals,
  ...nextTs,
  globalIgnores(["out/**", ".next/**", "node_modules/**", "design-system/**", ".superpowers/**", ".claude/**", "next-env.d.ts"]),
]);
