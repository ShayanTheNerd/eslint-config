import type { PluginRules, RuleOptions } from '#types/eslintRules.d.ts';
import type { ConfigWithOverrides } from '#types/index.d.ts';

type ConfigRules = PluginRules<'baseline-js'>;

interface BaselineOptions extends ConfigWithOverrides<ConfigRules> {
  /**
   * Enforce the use of baseline features in HTML, CSS, JavaScript, and React.
   *
   * Aside from `'widely'` and `'newly'`, it can also be set to a numeric baseline year, such as `2025`, to allow features that became baseline newly available that year or earlier. Minimum numeric baseline year is `2000`.
   *
   * @default 'widely'
   *
   * @see [@typescript-eslint/method-signature-style](https://typescript-eslint.io/rules/method-signature-style)
   */
  baseline?: RuleOptions<'baseline-js/use-baseline'>['available'],

  /**
   * Allow certain JavaScript features to be used even if they are not baseline features.
   *
   * @see [baseline-js/use-baseline: options](https://github.com/eslint/baseline-js/blob/main/docs/rules/use-baseline.md#options)
   */
  javascriptFeatures?: {
    /**
     * Feature IDs or regex patterns for features that are allowed to be used regardless of the baseline.
     *
     * New items extend the defaults instead of overriding them.
     *
     * @default ['async-clipboard']
     *
     * @see [baseline-js/use-baseline: `ignoreFeatures` option](https://github.com/3ru/eslint-plugin-baseline-js#options-rule)
     */
    ignoredFeatures?: RuleOptions<'baseline-js/use-baseline'>['ignoreFeatures'],

    /**
     * ESTree `node.type`s or regex patterns for node types that are allowed to be used regardless of the baseline.
     *
     * New items extend the defaults instead of overriding them.
     *
     * @default []
     *
     * @see [baseline-js/use-baseline: `ignoreNodeTypes` option](https://github.com/3ru/eslint-plugin-baseline-js#options-rule)
     */
    ignoredNodeTypes?: RuleOptions<'baseline-js/use-baseline'>['ignoreNodeTypes'],
  },
}

export type { BaselineOptions };
