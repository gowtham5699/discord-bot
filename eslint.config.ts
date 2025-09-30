import { ESLint } from "eslint";

export default [
  {
    files: ["**/*.ts"],
    languageOptions: {
      parser: "@typescript-eslint/parser",
      parserOptions: {
        project: "./tsconfig.json",
        sourceType: "module",
      },
    },
    plugins: {
      "@typescript-eslint": require("@typescript-eslint/eslint-plugin"),
      import: require("eslint-plugin-import"),
      node: require("eslint-plugin-node"),
    },
    rules: {
      // TypeScript-specific rules
      "@typescript-eslint/no-unused-vars": [
        "warn",
        { argsIgnorePattern: "^_" },
      ],
      "@typescript-eslint/explicit-function-return-type": "off",

      // Node.js best practices
      "node/no-unsupported-features/es-syntax": "off",

      // Import rules
      "import/order": ["warn", { "newlines-between": "always" }],

      // General
      "no-console": "off",

      extends: ["plugin:@typescript-eslint/recommended", "prettier"],
    },
  },
];
