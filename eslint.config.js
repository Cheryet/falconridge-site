import js from "@eslint/js";
import tseslint from "typescript-eslint";
import astro from "eslint-plugin-astro";
import jsxA11y from "eslint-plugin-jsx-a11y";
import globals from "globals";

export default [
  { ignores: ["dist/", ".astro/", "node_modules/"] },
  js.configs.recommended,
  ...tseslint.configs.recommended,
  ...astro.configs.recommended,
  ...astro.configs["jsx-a11y-recommended"],
  { files: ["**/*.tsx"], rules: jsxA11y.flatConfigs.recommended.rules },
  {
    // role="list" is intentional on unstyled lists (Safari/VoiceOver drops list semantics otherwise).
    rules: { "astro/jsx-a11y/no-redundant-roles": ["error", { ul: ["list"], ol: ["list"] }] },
  },
  // Generic shadcn wrapper: the control is associated where it is used.
  { files: ["src/components/ui/label.tsx"], rules: { "jsx-a11y/label-has-associated-control": "off" } },
  { languageOptions: { globals: { ...globals.browser, ...globals.node } } },
];
