import type { PluginRules } from '#types/eslintRules.d.ts';
import type { DeepNonNullable } from '#types/helpers.d.ts';
import type { Options } from '#types/index.d.ts';

import path from 'node:path';

import { isEnabled } from '#utils/isEnabled.ts';

function getImportXRules(options: DeepNonNullable<Options>) {
  const {
    packageDir,
    configs: {
      next,
      unicorn,
      typescript,
    },
  } = options;
  const isNextEnabled = isEnabled(next);
  const isTypescriptEnabled = isEnabled(typescript);

  const importXRules = {
    /* Helpful Warnings */
    'import-x/export': isTypescriptEnabled ? 'off' : 'error',
    'import-x/no-deprecated': 'warn',
    'import-x/no-empty-named-blocks': 'error',
    'import-x/no-extraneous-dependencies': ['error', {
      includeTypes: true,
      packageDir: path.resolve(packageDir),
    }],
    'import-x/no-mutable-exports': 'error',
    'import-x/no-named-as-default': 'error',

    /* Module Systems */
    'import-x/no-amd': 'error',
    'import-x/no-commonjs': isEnabled(unicorn) ? 'off' : 'error',
    'import-x/no-import-module-exports': 'error',

    /* Static Analysis */
    'import-x/named': isTypescriptEnabled ? 'off' : 'error',
    'import-x/default': isTypescriptEnabled ? 'off' : 'error',
    'import-x/namespace': ['error', { allowComputed: true }],
    'import-x/no-absolute-path': 'warn',
    'import-x/no-cycle': ['error', { maxDepth: 1, ignoreExternal: true }],
    'import-x/no-self-import': 'error',
    'import-x/no-unresolved': isTypescriptEnabled ? 'off' : ['error', { includeTypes: true }],
    'import-x/no-useless-path-segments': 'error',

    /* Style Guide */
    'import-x/consistent-type-specifier-style': 'warn',
    'import-x/exports-last': isNextEnabled ? 'off' : 'warn',
    'import-x/first': ['warn', 'disable-absolute-first'],
    'import-x/group-exports': isNextEnabled ? 'off' : 'warn',
    'import-x/no-duplicates': ['error', {
      considerReexports: true,
      considerQueryString: true,
    }],
    'import-x/no-named-default': 'error',
  } satisfies PluginRules<'import-x'>;

  return importXRules;
}

export { getImportXRules };
