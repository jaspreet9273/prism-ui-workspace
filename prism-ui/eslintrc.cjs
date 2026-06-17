/** @type {import("eslint").Linter.Config} */
module.exports = {
  root: true,
  parser: "@typescript-eslint/parser",
  parserOptions: {
    ecmaVersion: "latest",
    sourceType: "module",
    ecmaFeatures: { jsx: true },
    project: "./tsconfig.json",
    tsconfigRootDir: __dirname,
  },
  env: { browser: true, es2022: true },
  plugins: ["@typescript-eslint", "react", "react-hooks", "jsx-a11y"],
  extends: [
    "eslint:recommended",
    "plugin:react/recommended",
    "plugin:react/jsx-runtime",
    "plugin:react-hooks/recommended",
  ],
  rules: {
    "@typescript-eslint/no-explicit-any": "error",
    "react/prop-types": "off",
  },
  settings: {
    react: { version: "detect" },
  },
  ignorePatterns: [
    "dist/",
    "storybook-static/",
    "*.config.*",
    ".storybook/",
    "node_modules/",
  ],
};
