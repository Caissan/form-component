import js from "@eslint/js";
import pluginVue from "eslint-plugin-vue";
import tseslint from "typescript-eslint";
import globals from "globals";

export default [
  {
    ignores: [
      "dist/**",
      "node_modules/**",
      "*.min.js",
      "**/*.d.ts"
    ]
  },
  js.configs.recommended,
  ...tseslint.configs.recommended,
  ...pluginVue.configs["flat/essential"],
  {
    languageOptions: {
      globals: {
        ...globals.browser,
        ...globals.node,
        ...globals.es2021
      }
    }
  },
  {
    files: ["**/*.vue"],
    languageOptions: {
      parserOptions: {
        parser: tseslint.parser,
        ecmaVersion: "latest",
        sourceType: "module"
      }
    }
  },
  {
    rules: {
      "vue/multi-word-component-names": "off",
      "vue/require-default-prop": "off",
      "vue/html-self-closing": ["error", {
        html: { void: "always", normal: "never", component: "always" },
        svg: "always",
        math: "always"
      }],
      "@typescript-eslint/no-explicit-any": "warn",
      "@typescript-eslint/no-unused-vars": ["error", {
        argsIgnorePattern: "^_",
        varsIgnorePattern: "^_"
      }],
      "prefer-const": "error",
      "no-var": "error",
      "object-shorthand": "error",
      "prefer-template": "error",
      "vue/no-v-html": "off",
      "vue/max-attributes-per-line": ["error", {
        singleline: 2,
        multiline: 1
      }],
      "vue/html-quotes": ["error", "double"],
      "vue/html-indent": ["error", 2],
      "vue/script-indent": ["error", 2, { baseIndent: 0 }],
      "no-unused-vars": ["error", { argsIgnorePattern: "^_" }],
      "no-console": "off",
      "comma-dangle": ["error", "never"],
      "quotes": ["error", "double"],
      "semi": ["error", "always"],
      "no-trailing-spaces": "error",
      "eol-last": "error",
      "linebreak-style": "off",
      "template-curly-spacing": "error",
      "arrow-spacing": "error",
      "indent": ["error", 2, { SwitchCase: 1 }]
    }
  }
];
