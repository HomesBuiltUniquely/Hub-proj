import { dirname } from "path";
import { fileURLToPath } from "url";
import { FlatCompat } from "@eslint/eslintrc";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const compat = new FlatCompat({
  baseDirectory: __dirname,
});

const eslintConfig = [
  ...compat.extends("next/core-web-vitals", "next/typescript"),
  {
    files: ["src/new-site/**/*.{js,jsx,ts,tsx}", "src/app/new/**/*.{js,jsx,ts,tsx}"],
    rules: {
      // This site is a port of a static HTML site. Its scripts (site.js, home.js, popup.js)
      // expect full page loads and raw <img> tags, not next/link or next/image.
      "@next/next/no-html-link-for-pages": "off",
      "@next/next/no-img-element": "off",
      "@next/next/no-head-element": "off",
      "react/no-unescaped-entities": "off",
    },
  },
];

export default eslintConfig;
