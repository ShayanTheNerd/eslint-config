import type { PluginRules } from '#types/eslintRules.d.ts';
import type { DeepNonNullable } from '#types/helpers.d.ts';
import type { Options } from '#types/index.d.ts';

import { defaultOptions } from '#helpers/options/defaultOptions.ts';
import { isEnabled } from '#utils/isEnabled.ts';

function getBaselineRules(options: DeepNonNullable<Options>) {
  const baselineOption = options.configs.baseline;
  const {
    baseline,
    javascriptFeatures: {
      ignoredFeatures: userIgnoredFeatures,
      ignoredNodeTypes: userIgnoredNodeTypes,
    },
  } = isEnabled(baselineOption) ? baselineOption : defaultOptions.configs.baseline;

  const baselineRules = {
    'baseline-js/no-atomics-pause': 'warn',
    'baseline-js/no-bigint64array': 'warn',
    'baseline-js/no-function-caller-arguments': 'warn',
    'baseline-js/no-math-sum-precise': 'warn',
    'baseline-js/no-temporal': 'warn',
    'baseline-js/use-baseline': ['warn', {
      baseline,
      includeWebApis: {
        preset: 'auto',
      },
      includeJsBuiltins: {
        preset: 'auto',
      },
      ignoreFeatures: ['async-clipboard', ...userIgnoredFeatures],
      ignoreNodeTypes: userIgnoredNodeTypes,
    }],
  } satisfies PluginRules<'baseline-js'>;

  return baselineRules;
}

export { getBaselineRules };
