import { solvro } from "@solvro/config/eslint";
import { globalIgnores } from "eslint/config";

export default solvro([
  globalIgnores([
    "./src/generated/prisma*",
    ".commitlintrc.js",
    "eslint.config.mjs",
    ".dist/**",
    "./migrations/**",
    "prisma.config.ts",
  ]),
]);
