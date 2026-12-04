# @shayanthenerd/eslint-config &nbsp; [![license-badge]][license] [![npm-version-badge]][npmx]

ESLint configuration for enforcing best practices and maintaining a consistent coding style. [Inspect configurations][online-preview]!

- **Flexible**: [Highly-customizable options](#customization) and configurations with sensible defaults.
- **Smart**: Context-aware linting with [automatic dependency detection](#automatic-dependency-detection) and _.gitignore_ recognition.
- **Comprehensive**: [Supports useful plugins](#plugin-support) for TypeScript, React & Next, Vue & Nuxt, Astro, Tailwind, and more.
- **Type-safe**: [Fully-typed and well-documented API](#api-reference) with `overrides` support for built-in configuration objects.
- **Modern**: Requires ESLint ^10.9.0 and Node.js ^20.19.0 (ESM-only)

## Table of Contents
- [Plugin Support](#plugin-support)
- [Installation and Configuration](#installation-and-configuration)
- [Customization](#customization)
- [Automatic Dependency Detection](#automatic-dependency-detection)
- [Framework and Tool Integrations](#framework-and-tool-integrations)
- [IDE Support](#ide-support)
- [Formatting](#formatting)
- [API Reference](#api-reference)
- [Versioning Policy](#versioning-policy)
- [Contribution Guide](#contribution-guide)
- [Credits](#credits)
- [License](#license)

## Plugin Support
Legend:
- ✅ — **Enabled** by default
- 🔍 — [**Automatically detected**](#automatic-dependency-detection)
- ⚙️ — **Opt-in** (requires manual configuration)

| Category                                                                                                | Activation |
| :------------------------------------------------------------------------------------------------------ | :--------: |
| **Languages**                                                                                           |            |
| [JavaScript][eslint]                                                                                    |     ✅      |
| [TypeScript][plugin-ts]                                                                                 |     🔍      |
| [Markdown][plugin-md]                                                                                   |     ✅      |
| [HTML][plugin-html]                                                                                     |     ⚙️      |
| [CSS][plugin-css] ([eslint-cssicorn][plugin-cssicorn])                                                  |     ⚙️      |
| **Formatting**                                                                                          |            |
| [Stylistic][plugin-stylistic]                                                                           |     ✅      |
| [Perfectionist][plugin-perfectionist]                                                                   |     ✅      |
| **Frameworks & Libraries**                                                                              |            |
| [Astro][plugin-astro] ([jsx-accessibility][plugin-jsx-a11y-x])                                          |     🔍      |
| [React][plugin-react] ([jsx-accessibility][plugin-jsx-a11y-x], [@html-eslint/react][plugin-html-react]) |     🔍      |
| [Next][plugin-next]                                                                                     |     🔍      |
| [TanStack Start][plugin-tanstack-start], [TanStack Query][plugin-tanstack-query], [TanStack Router][plugin-tanstack-router]                                                                                |     🔍      |
| [Vue & Nuxt][plugin-vue] ([vue-accessibility][plugin-vue-a11y])                                         |     🔍      |
| [Tailwind][plugin-tailwind]                                                                             |     ⚙️      |
| [Zod & Zod Mini][plugin-zod]                                                                            |     🔍      |
| **Testing Tools**                                                                                       |            |
| [Storybook][plugin-storybook]                                                                           |     🔍      |
| [Vitest][plugin-vitest]                                                                                 |     🔍      |
| [Cypress][plugin-cypress]                                                                               |     🔍      |
| [Playwright][plugin-playwright]                                                                         |     🔍      |
| **Miscellaneous**                                                                                       |            |
| [_package.json_][plugin-package-json]                                                                   |     ✅      |
| [Node][plugin-n]                                                                                        |     ✅      |
| [Promises][plugin-promise]                                                                              |     ✅      |
| [Imports][plugin-import-x]                                                                              |     ✅      |
| [Unicorn][plugin-unicorn]                                                                               |     ✅      |
| [Baseline][plugin-baseline] ([css/use-baseline], [@html-eslint/use-baseline], [@html-eslint/react/use-baseline])                                                                                          |     🔍      |

## Installation and Configuration
1. Install the package and ESLint as dev dependencies:
   ```shell
   pnpm i -D @shayanthenerd/eslint-config eslint
   ```

2. Create an ESLint configuration file (_eslint.config.js_) at the root of your project:
   ```js title="eslint.config.js"
   import { defineConfig } from '@shayanthenerd/eslint-config';

   export default defineConfig();
   ```

   Note: TypeScript configuration files (_eslint.config.ts_) are also supported. Node.js versions below v22.18.0 may require [additional setup][eslint-config-ts-setup].

3. Add the following scripts to your _package.json_:
   ```json title="package.json"
   {
     "scripts": {
       "lint": "eslint --max-warnings=0 --cache --cache-location='node_modules/.cache/.eslintcache'",
       "lint:fix": "eslint --fix --max-warnings=0 --cache --cache-location='node_modules/.cache/.eslintcache'",
       "lint:inspect": "pnpx @eslint/config-inspector"
     }
   }
   ```

---

After installation:
- Use `pnpm run lint` to lint files without modifying them (useful for CI).
- Use `pnpm run lint:fix` to lint and fix files.
- Use `pnpm run lint:inspect` to see a visual breakdown of your configuration.
- See [IDE Support](#ide-support) for editor integration.
- See [Customization](#customization) for advanced configuration and [Rule Overrides](#rule-overrides) for changing individual rule settings.
- See [Formatting](#formatting) for formatting options and Prettier integration.

## Customization
`defineConfig()` supports both simple and advanced use cases:
```js title="eslint.config.js"
import eslintPluginYaml from 'eslint-plugin-yaml';
import * as eslintPluginRegexp from 'eslint-plugin-regexp';

import { defineConfig } from '@shayanthenerd/eslint-config';

// Use the default configuration:
export default defineConfig();

// Customize the built-in configurations:
export default defineConfig({
  autoDetectDeps: false,
  configs: {
    storybook: false,
    markdown: {
      language: 'commonmark',
    },
  },
});

// Use custom configuration objects:
export default defineConfig([
  {
    files: ['**/*.yaml', '**/*.yml'],
    ignores: ['**/*.schema.yaml', '**/*.schema.yml'],
    extends: [eslintPluginYaml.configs.recommended],
  },
  eslintPluginRegexp.configs['flat/recommended'],
]);

// Customize the built-in configurations and use custom configuration objects:
export default defineConfig(
  {
    autoDetectDeps: 'verbose',
    configs: {
      typescript: {
        typeDefinitionStyle: 'type',
        overrides: {
          rules: {
            '@typescript-eslint/explicit-module-boundary-types': 'error',
          },
        },
      },
    },
  },
  [
    {
      files: ['**/*.yaml', '**/*.yml'],
      ignores: ['**/*.schema.yaml', '**/*.schema.yml'],
      extends: [eslintPluginYaml.configs.recommended],
    },
    eslintPluginRegexp.configs['flat/recommended'],
  ],
);
```

### Rule Overrides
Every configuration accepts an `overrides` option. These values are merged into the generated configuration and take precedence over the defaults.
```ts
import type { ESLint, Linter } from 'eslint';

interface Overrides {
  name?: string,
  files?: (string | string[])[],
  ignores?: string[],
  plugins?: Record<string, ESLint.Plugin>,
  languageOptions?: Linter.Config['languageOptions'],
  settings?: Record<string, unknown>,
  rules?: ConfigRules, // The available rules in the current configuration object
}
```

Use the rule ID shown in an ESLint error/warning message and set its severity under the configuration that owns that rule. Values use standard ESLint syntax (`'off'`, `'warn'`, `'error'`, or a rule-options array).

```js
configs: {
  javascript: {
    overrides: {
      rules: {
        'max-depth': 'off'
      },
    },
  },
  importX: {
    overrides: {
      rules: {
        'import-x/no-extraneous-dependencies': 'warn'
      },
    },
  },
},
```

Most rules follow the `configs.<config-name>.overrides.rules['<plugin-name>/<rule-name>']` pattern, but not all. Core rules such as `max-depth` belong to `javascript`, `n/*` belongs to `node`, `link-checker/*` belongs to `nuxt`, `jsx-a11y-x/*` belongs to `react`, `vuejs-accessibility/*` belongs to `vue`, testing rules are nested under `test` (e.g., `configs.test.vitest.overrides.rules`), and a few Unicorn rules, such as `unicorn/relative-url-style`, can be configured separately for HTML and Markdown under `html` and `markdown`, respectively.

Set `configs.baseline.baseline` once to choose the Baseline level used across JavaScript, CSS, HTML, and React. Configure exceptions by language: `configs.baseline.javascriptFeatures` for JavaScript and `configs.css.baselineFeatures` for CSS. To change a rule’s severity, use `overrides.rules` under the config that enables it: `baseline`, `css`, `html`, or `react`.

## Automatic Dependency Detection
[local-pkg][local-pkg] is used to detect installed dependencies and automatically enable the relevant integrations. Package managers that hoist transitive dependencies (such as NPM and Bun) may sometimes cause an integration to get enabled unexpectedly. This is because **_local-pkg_ scans _node_modules_ instead of _package.json_.**

PNPM's strict dependency resolution avoids this issue.

> [!NOTE]
> For example, `eslint-plugin-storybook` depends on `storybook`, which is hoisted by NPM and Bun. As a result, the integration for `storybook` will be enabled automatically, even if you haven't explicitly installed it.

`configs.baseline` is automatically enabled when `autoDetectDeps: true` and `env: 'browser'` (both are the defaults).

To opt out of this behavior, either [globally disable automatic dependency detection](#customization) or manually disable the unwanted integrations that were enabled automatically.

## Framework and Tool Integrations
### Tailwind
To enable the Tailwind integration, provide the location of your Tailwind configuration or CSS entry point.
```js title="eslint.config.js"
import { defineConfig } from '@shayanthenerd/eslint-config';

export default defineConfig({
  configs: {
    tailwind: {
      /* Either option is sufficient, but both can be provided. */
      config: './tailwind.config.js',
      entryPoint: './app/assets/styles/app.css',
    },
  },
});
```

For editor integration, to reduce noise and avoid inconsistent diagnostics from the [Tailwind CSS IntelliSense VS Code extension][extension-tailwind], add the following settings to _.vscode/settings.json_:
```json title=".vscode/settings.json"
{
  "tailwindCSS.lint.cssConflict": "ignore",
  "tailwindCSS.lint.recommendedVariantOrder": "ignore",
  "tailwindCSS.lint.suggestCanonicalClasses": "ignore",

  "eslint.rules.customizations": [
    { "rule": "better-tailwindcss/*", "severity": "off", "fixable": true },
    { "rule": "better-tailwindcss/no-restricted-classes", "severity": "warn", "fixable": true },
    { "rule": "better-tailwindcss/no-conflicting-classes", "severity": "error", "fixable": false },
    { "rule": "better-tailwindcss/no-unknown-classes", "severity": "warn", "fixable": false }
  ]
}
```

### Astro
The accessibility rules in [eslint-plugin-astro][plugin-astro] require [eslint-plugin-jsx-a11y-x][plugin-jsx-a11y-x] as a peer dependency. Install it with:
```shell
pnpm add -D eslint-plugin-jsx-a11y-x
```
When both `astro` and `eslint-plugin-jsx-a11y-x` are detected as dependencies, `configs.astro.accessibility` is set to `true` automatically. To disable the accessibility rules, set `configs.astro.accessibility` to `false`.

### Vue
[ESLint Stylistic][plugin-stylistic] and [eslint-plugin-vue][plugin-vue] don't format `<style>` blocks inside Vue SFCs. On the other hand, [Prettier][prettier] cannot be limited to just `<style>` blocks, and formats the whole file, including `<script>` and `<template>` blocks, which could conflict with ESLint. To work around this, you may use Tailwind, format styles manually, keep styles in separate `.css` files, or use Prettier and resolve any resulting conflicts.

Read more about the formatting options and Prettier integration in the [Formatting](#formatting) section.

### Nuxt
The required Nuxt configurations and rules are already included, so there's no need to use the [@nuxt/eslint][eslint-nuxt] module.

### React/Next
The required Next configurations and rules, including for core web vitals, are already provided, so there's no need to use [eslint-config-next][eslint-next]. Similarly, the React integration also provides React-specific configurations and rules for accessibility and React Hooks.

### TanStack Start
> [!NOTE]
> The rules in [@tanstack/eslint-plugin-start][plugin-tanstack-start] require type information, and will be disabled automatically if the TypeScript integration is not enabled.

### Markdown
Markdown linting is powered by [@eslint/markdown][plugin-md].

By default, the plugin uses GitHub Flavored Markdown (GFM). You can [switch to CommonMark](#customization) if you prefer, but rules related to tables, label references, and other GFM syntax will be disabled because CommonMark doesn't support them.

> [!NOTE]
> Fenced code blocks inside Markdown files are not linted.

### Node.js
Some rules depend on the specified Node.js version. Visit the documentation for [version-resolution options and project-specific configurations](https://github.com/eslint-community/eslint-plugin-n#configured-nodejs-version-range).

## IDE Support
Install the VS Code extensions for [ESLint][extension-eslint] and [Prettier][extension-prettier].

> [!TIP]
> In case you're using PNPM without `shamefullyHoist: true` and ESLint's VS Code extension isn't working as expected, add the following to your _pnpm-workspace.yaml_ and run `pnpm install --yes`:
> ```yaml title="pnpm-workspace.yaml"
> publicHoistPattern:
>   - '*eslint*'
> ```

You can also add the following to your _.vscode/settings.json_:
```jsonc title=".vscode/settings.json"
{
  /* Enforce Unix-like line endings (LF). */
  "files.eol": "\n",

  /* Enforce 2 spaces for indentation, even when using the Tab key (`⇥`). */
  "editor.tabSize": 2,
  "editor.insertSpaces": true,
  "editor.detectIndentation": false,

  "editor.codeActionsOnSave": {
    /* Imports are sorted and organized with eslint-plugin-perfectionist. */
    "source.sortImports": "never",
    "source.organizeImports": "never",
    "source.removeUnusedImports": "never",

    /* Apply ESLint fixes when saving files. */
    "source.fixAll.eslint": "explicit"
  },

  "eslint.run": "onSave",
  "eslint.format.enable": true,
  "eslint.validate": [
    "javascript",
    "typescript",
    "javascriptreact",
    "typescriptreact",
    "json",
    "markdown",
    "html",
    "css",
    "tailwindcss",
    "astro",
    "vue"
  ],

  /* If the Stylistic integration is enabled, use these settings to silently auto-fix the corresponding rules in the editor. */
  "eslint.rules.customizations": [
    { "rule": "*styl*", "severity": "off", "fixable": true },
    { "rule": "*sort*", "severity": "off", "fixable": true },
    { "rule": "*indent", "severity": "off", "fixable": true },
    { "rule": "*quotes", "severity": "off", "fixable": true },
    { "rule": "import*", "severity": "off", "fixable": true },
    { "rule": "*-spac*", "severity": "off", "fixable": true },
    { "rule": "*order*", "severity": "off", "fixable": true },
    { "rule": "*newline*", "severity": "off", "fixable": true },
    { "rule": "*attribute*", "severity": "off", "fixable": true },
    { "rule": "vue/max-len", "severity": "off", "fixable": true },
    { "rule": "vue/comma-dangle", "severity": "off", "fixable": true },
    { "rule": "vue/space-in-parens", "severity": "off", "fixable": true }
  ]
}
```
For per-rule changes, see [Rule Overrides](#rule-overrides).

## Formatting
This configuration uses [ESLint Stylistic][plugin-stylistic] to format:
- JavaScript and TypeScript (_js_, _cjs_, _mjs_, _jsx_, _ts_, _cts_, _mts_, _tsx_),
- Astro (similar to _jsx_/_tsx_), and
- Vue's `<script>` blocks.

HTML and Vue's `<template>` blocks are formatted with [@html-eslint/eslint-plugin][plugin-html] and [eslint-plugin-vue][plugin-vue], respectively.

For file types that ESLint Stylistic does not handle—such as CSS, JSON, YAML, and Markdown—you can use [Prettier][prettier] instead. To make setup easier, this package also provides a customizable [shared Prettier configuration][prettier-shared-config] with the same defaults as the Stylistic integration.

### Using Prettier Alongside ESLint Stylistic
<details>
  <summary>
    In this setup, Prettier should only target files that ESLint Stylistic doesn't handle.
  </summary>

  <br />

  1. Install Prettier as a dev dependency:
     ```shell
     pnpm i -D prettier
     ```

  2. Create a Prettier config file in the root of your project (_prettier.config.js_):
     ```js title="prettier.config.js"
     import prettierConfig from '@shayanthenerd/eslint-config/prettier';

     /** @type {import('prettier').Config} */
     export default {
       ...prettierConfig,
       semi: false, // Override `semi` from the shared config
     };
     ```

     Or if you prefer using TypeScript (_prettier.config.ts_):
     ```ts title="prettier.config.ts"
     import type { Config } from 'prettier';

     import prettierConfig from '@shayanthenerd/eslint-config/prettier';

     export default {
       ...prettierConfig,
       semi: false, // Override `semi` from the shared config
     } satisfies Config;
     ```

  3. Add the following script to _package.json_:
     ```json title="package.json"
     {
       "scripts": {
         "format": "prettier --write . '!pnpm-lock.yaml' '!**/*.{js,cjs,mjs,jsx,ts,cts,mts,tsx,html,vue,astro}' --cache"
       }
     }
     ```

  4. Add the following settings to _.vscode/settings.json_:
     ```json title=".vscode/settings.json"
     {
       "editor.formatOnSave": true,
       "editor.defaultFormatter": "esbenp.prettier-vscode",
       "[javascript][typescript][javascriptreact][typescriptreact][html][vue][astro][{**/package.json}]": {
         "editor.defaultFormatter": "dbaeumer.vscode-eslint"
       },
     }
     ```
</details>

### Using Prettier Alone
<details>
  <summary>
    If you prefer to use Prettier as the only formatter, disable the Stylistic integration and let Prettier handle all formatting.
  </summary>

  <br />

  1. Disable the Stylistic rules in _eslint.config.js_:
     ```js title="eslint.config.js"
     import { defineConfig } from '@shayanthenerd/eslint-config';

     export default defineConfig({
       configs: {
         stylistic: false,

         /**
           * The following rules remain enabled when the Stylistic integration is disabled.
           * Disable them manually if you use the corresponding Prettier plugins, such as:
           * - prettier-plugin-packagejson
           * - prettier-plugin-sort-imports
           * - prettier-plugin-tailwindcss
           */
         packageJson: {
           overrides: {
             rules: {
               'package-json/order-properties': 'off',
             },
           },
         },
         perfectionist: {
           overrides: {
             rules: {
               'perfectionist/sort-imports': 'off',
               'perfectionist/sort-named-imports': 'off',
             },
           },
         },
         tailwind: {
           overrides: {
             rules: {
               'better-tailwindcss/enforce-consistent-class-order': 'off',
             },
           },
         },
       },
     });
     ```
     For per-rule changes, see [Rule Overrides](#rule-overrides).

  2. Add the following settings to _.vscode/settings.json_:
     ```json title=".vscode/settings.json"
     {
       "editor.formatOnSave": true,
       "editor.defaultFormatter": "esbenp.prettier-vscode",

       /* This runs before the formatter and doesn't cause conflicts. */
       "editor.codeActionsOnSave": {
         "source.fixAll.eslint": "explicit"
       }
     }
     ```

  3. Add the following script to _package.json_:
     ```json title="package.json"
     {
       "scripts": {
         "format": "prettier --write . '!pnpm-lock.yaml' --cache",
       }
     }
     ```
     To avoid conflicts, do not run the `format` and the `lint:fix` scripts on the same files simultaneously.
</details>


## API Reference
<details>
  <summary>
    <!-- eslint-disable-next-line markdown/no-html -->
    The API reference of the <code>options</code> object passed to <code>defineConfig</code>
  </summary><br />

  <small>Some types are omitted or aliased for brevity.</small>

  <!-- START_AUTO-GENERATED_API_REFERENCE -->
  ```ts
  import type { ESLint, Linter } from 'eslint';

  type VueAttributeCategory =
    | 'SLOT'
    | 'EVENTS'
    | 'GLOBAL'
    | 'UNIQUE'
    | 'CONTENT'
    | 'DEFINITION'
    | 'OTHER_ATTR'
    | 'ATTR_STATIC'
    | 'ATTR_DYNAMIC'
    | 'CONDITIONALS'
    | 'LIST_RENDERING'
    | 'TWO_WAY_BINDING'
    | 'OTHER_DIRECTIVES'
    | 'RENDER_MODIFIERS'
    | 'ATTR_SHORTHAND_BOOL';

  interface Overrides {
    name?: string,
    files?: (string | string[])[],
    ignores?: string[],
    plugins?: Record<string, ESLint.Plugin>,
    languageOptions?: Linter.Config['languageOptions'],
    settings?: Record<string, unknown>,
    rules?: ConfigRules, // The available rules in the current configuration object
  }

  interface Options {
    autoDetectDeps?: boolean | 'verbose',
    env?: 'browser' | 'bun' | 'deno' | 'node',
    gitignore?: false | string,
    packageDir?: string,
    tsConfig?: false | {
      filename?: string,
      rootDir?: string,
    },

    project?: {
      basePath?: string,
      globals?: {
        astro?: boolean,
        audioWorklet?: boolean,
        browser?: boolean,
        bun?: boolean,
        commonjs?: boolean,
        deno?: boolean,
        node?: boolean,
        nodeBuiltin?: boolean,
        serviceworker?: boolean,
        sharedWorker?: boolean,
        vitest?: boolean,
        vue?: boolean,
        webextension?: boolean,
        worker?: boolean,
        custom?: Record<string, 'off' | boolean | 'readable' | 'readonly' | 'writable' | 'writeable'>,
      },
      ignores?: string[],
      linterOptions?: {
        noInlineConfig?: boolean,
        reportUnusedDisableDirectives?: 'off' | 'warn' | 'error',
        reportUnusedInlineConfigs?: 'off' | 'warn' | 'error',
      },
      name?: string,
      rules?: Linter.RulesRecord,
      settings?: Record<string, unknown>,
    },

    configs?: {
      astro?: boolean | {
        accessibility?: boolean,
        overrides?: Overrides,
      },
      baseline?: boolean | {
        baseline?: number | 'newly' | 'widely',
        javascriptFeatures?: {
          ignoredFeatures?: string[],
          ignoredNodeTypes?: string[],
        },
        overrides?: Overrides,
      },
      css?: boolean | {
        allowedUnknownPseudoSelectors?: string[],
        baselineFeatures?: {
          allowedAtRules?: AllowedAtRules,
          allowedFunctions?: AllowedFunctions,
          allowedMediaConditions?: AllowedMediaConditions,
          allowedProperties?: AllowedProperties,
          allowedPropertyValues?: AllowedPropertyValues,
          allowedSelectors?: AllowedSelectors,
          allowedUnits?: AllowedUnits,
        },
        overrides?: Overrides,
      },
      html?: boolean | {
        idNamingConvention?: 'camelCase' | 'kebab-case' | 'PascalCase' | 'snake_case',
        overrides?: Overrides,
      },
      importX?: boolean | {
        overrides?: Overrides,
      },
      javascript?: {
        maxDepth?: number,
        maxNestedCallbacks?: number,
        overrides?: Overrides,
      },
      markdown?: boolean | {
        allowedHtmlTags?: string[],
        frontmatter?: false | 'json' | 'toml' | 'yaml',
        language?: 'gfm' | 'commonmark',
        overrides?: Overrides,
      },
      next?: boolean | {
        overrides?: Overrides,
      },
      node?: boolean | {
        overrides?: Overrides,
      },
      nuxt?: boolean | {
        icon?: boolean | {
          component?: string,
        },
        image?: boolean,
        ui?: boolean | {
          prefix?: string,
        },
        overrides?: Overrides,
      },
      packageJson?: boolean | {
        allowedDistTags?: string[],
        allowedDistTagsFor?: ('dependencies' | 'devDependencies' | 'peerDependencies' | 'optionalDependencies')[],
        overrides?: Overrides,
      },
      perfectionist?: boolean | {
        sortType?: 'custom' | 'natural' | 'unsorted' | 'line-length' | 'alphabetical' | 'subgroup-order',
        overrides?: Overrides,
      },
      promise?: boolean | {
        overrides?: Overrides,
      },
      react?: boolean | {
        accessibility?: boolean | {
          anchorComponents?: string[],
          headingComponents?: string[],
          imageComponents?: string[],
        },
        overrides?: Overrides,
      },
      stylistic?: boolean | {
        arrowParens?: 'always' | 'as-needed',
        indent?: number,
        jsxQuotes?: 'prefer-double' | 'prefer-single',
        maxAttributesPerLine?: number,
        maxConsecutiveEmptyLines?: number,
        maxLineLength?: number,
        memberDelimiterStyle?: 'semi' | 'comma',
        quotes?: 'double' | 'single' | 'backtick',
        selfCloseVoidHtmlElements?: 'never' | 'always',
        semi?: 'never' | 'always',
        trailingComma?: 'never' | 'always' | 'only-multiline' | 'always-multiline',
        overrides?: Overrides,
      },
      tailwind?: false | {
        config: string,
        cwd?: string,
        entryPoint?: string,
        ignoredUnknownClasses?: string[],
        multilineSort?: boolean,
        overrides?: Overrides,
      } | {
        config?: string,
        cwd?: string,
        entryPoint: string,
        ignoredUnknownClasses?: string[],
        multilineSort?: boolean,
        overrides?: Overrides,
      },
      tanstack?: boolean | {
        query?: boolean,
        router?: boolean,
        start?: boolean,
        overrides?: Overrides,
      },
      test?: {
        maxNestedDescribe?: number,
        testFunction?: 'it' | 'test',
        cypress?: boolean | {
          overrides?: Overrides,
        },
        playwright?: boolean | {
          overrides?: Overrides,
        },
        storybook?: boolean | {
          overrides?: Overrides,
        },
        vitest?: boolean | {
          overrides?: Overrides,
        },
      },
      typescript?: boolean | {
        allowedDefaultProjects?: string[],
        methodSignatureStyle?: 'method' | 'property',
        removeUnusedImports?: boolean,
        typeDefinitionStyle?: 'type' | 'interface',
        overrides?: Overrides,
      },
      unicorn?: boolean | {
        functionStyle?: {
          callbacks?: 'ignore' | 'arrow-function' | 'function-expression',
          default?: 'ignore' | 'declaration' | 'arrow-function' | 'function-expression',
          defaultExport?: 'ignore' | 'declaration' | 'arrow-function' | 'function-expression',
          namedExports?: 'ignore' | 'declaration' | 'arrow-function' | 'function-expression',
          namedFunctions?: 'ignore' | 'declaration' | 'arrow-function' | 'function-expression',
          objectProperties?: 'ignore' | 'method' | 'arrow-function' | 'function-expression',
          reassignedVariables?: 'ignore' | 'arrow-function' | 'function-expression',
          typedVariables?: 'ignore' | 'arrow-function' | 'function-expression',
        },
        overrides?: Overrides,
      },
      vue?: boolean | {
        accessibility?: boolean | {
          accessibleChildComponents?: string[],
          anchorComponents?: string[],
          imageComponents?: string[],
        },
        allowedStyleAttributes?: ['plain' | 'module' | 'scoped', 'plain' | 'module' | 'scoped'],
        attributeHyphenation?: 'never' | 'always',
        attributesOrder?: (VueAttributeCategory | VueAttributeCategory[])[],
        blockLang?: {
          script?: 'js' | 'ts' | 'jsx' | 'tsx' | 'implicit',
          style?: 'css' | 'scss' | 'postcss' | 'implicit',
        },
        blocksOrder?: (
          | 'docs'
          | 'template'
          | 'script[setup]'
          | 'style[scoped]'
          | 'i18n[locale=en]'
          | 'script:not([setup])'
          | 'style:not([scoped])'
          | 'i18n:not([locale=en])'
        )[],
        componentNameCaseInTemplate?: 'kebab-case' | 'PascalCase',
        destructureProps?: 'never' | 'always' | 'only-when-assigned',
        ignoredUndefinedComponents?: string[],
        macrosOrder?: (
          | 'definePage'
          | 'defineEmits'
          | 'defineModel'
          | 'defineProps'
          | 'defineSlots'
          | 'defineCustom'
          | 'defineExpose'
          | 'defineOptions'
        )[],
        preferVBindSameNameShorthand?: 'never' | 'always',
        preferVBindTrueShorthand?: 'never' | 'always',
        restrictedElements?: (string | {
          element: string | string[],
          message: string,
        })[],
        restrictedStaticAttributes?: (string | {
          element: string,
          key: string,
          message: string,
          value: true | string,
        })[],
        templateMaxLineLength?: number,
        vForDelimiterStyle?: 'in' | 'of',
        vOnHandlerStyle?: 'inline' | 'inline-function' | ['inline' | 'method', 'inline' | 'inline-function'],
        overrides?: Overrides,
      },
      zod?: boolean | {
        mini?: boolean,
        overrides?: Overrides,
      },
    },
  }
  ```
  <!-- END_AUTO-GENERATED_API_REFERENCE -->
</details>

## Versioning Policy
This project adheres to [The Semantic Versioning Standard][semver]. However, to facilitate rapid development and fast iteration, **the following changes are considered non-breaking**:
- Updates to dependency versions
- Modifications to rule options
- Enabling or disabling rules and plugins

Under this policy, minor updates may introduce new linting errors, which could break your project's build pipeline. To prevent this, it's recommended to use an exact version. Alternatively, you can use a tilde (`~`) version range in your _package.json_ file (e.g., `"@shayanthenerd/eslint-config": "~1.2.3"`), which will restrict updates to patches only, ensuring your project's build pipeline remains stable.

You can find a list of all available versions and their changelogs on the [releases page][releases].

## Contribution Guide
Contributions of all kinds are welcome. Please check out the [CONTRIBUTING.md][contributing] file.

## Credits
This project was inspired by the work of [Anthony Fu][antfu], whose generous contributions to the JavaScript and the ESLint ecosystem were instrumental in making it possible.

## License
[MIT][license] License © 2025-PRESENT — [Shayan Zamani][ShayanTheNerd]

<!-- Badges -->
[license]: LICENSE
[license-badge]: https://img.shields.io/badge/License-MIT-blue.svg?logoColor=FEFEFE&labelColor=3B82F6&color=3B82F6
[npm-version-badge]: https://img.shields.io/npm/v/@shayanthenerd/eslint-config?label=&logo=npm&logoColor=FEFEFE&labelColor=3B82F6&color=3B82F6
[npmx]: https://www.npmjs.com/package/@shayanthenerd/eslint-config

<!-- Editor Extensions -->
[extension-eslint]: https://marketplace.visualstudio.com/items?itemName=dbaeumer.vscode-eslint
[extension-prettier]: https://marketplace.visualstudio.com/items?itemName=esbenp.prettier-vscode
[extension-tailwind]: https://marketplace.visualstudio.com/items?itemName=bradlc.vscode-tailwindcss

<!-- ESLint Plugins -->
[plugin-astro]: https://ota-meshi.github.io/eslint-plugin-astro
[plugin-baseline]: https://baselinejs.vercel.app
[plugin-css]: https://github.com/eslint/css
[plugin-cssicorn]: https://github.com/sindresorhus/eslint-cssicorn
[plugin-cypress]: https://github.com/cypress-io/eslint-plugin-cypress
[plugin-html]: https://html-eslint.org
[plugin-html-react]: https://html-eslint.org/docs/react/getting-started
[plugin-import-x]: https://github.com/un-ts/eslint-plugin-import-x
[plugin-jsx-a11y-x]: https://github.com/jsx-eslint/eslint-plugin-jsx-a11y-x
[plugin-md]: https://github.com/eslint/markdown
[plugin-n]: https://github.com/eslint-community/eslint-plugin-n
[plugin-next]: https://github.com/vercel/next.js/tree/HEAD/packages/eslint-plugin-next
[plugin-package-json]: https://github.com/JoshuaKGoldberg/eslint-plugin-package-json
[plugin-perfectionist]: https://perfectionist.dev
[plugin-playwright]: https://github.com/mskelton/eslint-plugin-playwright
[plugin-promise]: https://github.com/eslint-community/eslint-plugin-promise
[plugin-react]: https://eslint-react.xyz
[plugin-storybook]: https://storybook.js.org/docs/configure/integration/eslint-plugin
[plugin-stylistic]: https://eslint.style
[plugin-tailwind]: https://github.com/schoero/eslint-plugin-better-tailwindcss
[plugin-tanstack-query]: https://tanstack.com/query/latest/docs/eslint/eslint-plugin-query
[plugin-tanstack-router]: https://tanstack.com/router/latest/docs/eslint/eslint-plugin-router
[plugin-tanstack-start]: https://tanstack.com/start/latest/docs/eslint/eslint-plugin-start
[plugin-ts]: https://typescript-eslint.io
[plugin-unicorn]: https://github.com/sindresorhus/eslint-plugin-unicorn
[plugin-vitest]: https://github.com/vitest-dev/eslint-plugin-vitest
[plugin-vue]: https://eslint.vuejs.org
[plugin-vue-a11y]: https://vue-a11y.github.io/eslint-plugin-vuejs-accessibility
[plugin-zod]: https://github.com/marcalexiei/eslint-zod

<!-- ESLint Rules -->
[@html-eslint/react/use-baseline]: https://github.com/eslint/css/blob/main/docs/rules/use-baseline.md#options
[@html-eslint/use-baseline]: https://html-eslint.org/docs/rules/use-baseline#options
[css/use-baseline]: https://github.com/eslint/css/blob/main/docs/rules/use-baseline.md#options

<!-- References -->
[antfu]: https://github.com/antfu
[contributing]: .github/CONTRIBUTING.md
[eslint]: https://eslint.org
[online-preview]: https://eslintconfig.netlify.app
[eslint-config-ts-setup]: https://eslint.org/docs/latest/use/configure/configuration-files#typescript-configuration-files
[eslint-next]: https://nextjs.org/docs/app/api-reference/config/eslint
[eslint-nuxt]: https://eslint.nuxt.com
[local-pkg]: https://github.com/antfu-collective/local-pkg
[prettier]: https://prettier.io
[prettier-shared-config]: https://prettier.io/docs/sharing-configurations
[releases]: https://github.com/ShayanTheNerd/eslint-config/releases
[semver]: https://semver.org
[ShayanTheNerd]: https://github.com/ShayanTheNerd
