import nextCoreWebVitals from "eslint-config-next/core-web-vitals";
import nextTypescript from "eslint-config-next/typescript";

const config = [
  {
    ignores: [
      ".next/**",
      "node_modules/**",
      "scripts/**/*.cjs",
      "*.config.js",
      "*.config.cjs",
    ],
  },
  ...nextCoreWebVitals,
  ...nextTypescript,
];

export default config;
