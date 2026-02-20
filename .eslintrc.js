module.exports = {
  root: true,
  extends: ["@react-native", "plugin:@typescript-eslint/recommended"],
  parser: "@typescript-eslint/parser",
  plugins: ["@typescript-eslint", "jest"],
  env: {
    "jest/globals": true,
  },
  rules: {
    // Optional: reduce noise
    "@typescript-eslint/no-unused-vars": ["warn"],
    "react-native/no-inline-styles": "warn",
    "@typescript-eslint/no-explicit-any": "off",
    "react-hooks/exhaustive-deps": "warn",
  },
};
