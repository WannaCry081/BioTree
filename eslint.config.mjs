// @ts-check
import nextConfig from "eslint-config-next/core-web-vitals";
import nextTypescript from "eslint-config-next/typescript";

const eslintConfig = [
  { ignores: [".agents/**", ".claude/**", "node_modules/**"] },
  ...nextConfig,
  ...nextTypescript,
];

export default eslintConfig;
