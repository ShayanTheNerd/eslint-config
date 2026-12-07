import type { ESLint, Linter } from 'eslint';
import type { DeepNonNullable } from '#types/helpers.d.ts';
import type { Options } from '#types/index.d.ts';

import { mergeConfigs } from 'eslint-flat-config-utils';
import eslintPluginBaselineJs from 'eslint-plugin-baseline-js';

import { globs } from '#helpers/globs.ts';
import { defaultOptions } from '#helpers/options/defaultOptions.ts';
import { getBaselineRules } from '#rules/baseline.ts';
import { isEnabled } from '#utils/isEnabled.ts';
import { isTruthy } from '#utils/isTruthy.ts';

function getBaselineConfig(options: DeepNonNullable<Options>): Linter.Config {
  const { vue, astro, baseline } = options.configs;
  const { overrides } = isEnabled(baseline) ? baseline : defaultOptions.configs.baseline;

  const baselineConfig = {
    name: 'shayanthenerd/baseline',
    files: [
      globs.src,
      globs.jsxTsx,
      isEnabled(vue) ? globs.vue : '',
      isEnabled(astro) ? globs.astro : '',
    ].filter(isTruthy),
    ignores: [globs.test, globs.coverage],
    plugins: {
      /* eslint-disable-next-line @typescript-eslint/no-unsafe-type-assertion */
      'baseline-js': eslintPluginBaselineJs as ESLint.Plugin,
    },
    rules: getBaselineRules(options),
  } satisfies Linter.Config;

  return mergeConfigs(baselineConfig, overrides);
}

export { getBaselineConfig };
