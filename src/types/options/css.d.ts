import type { PluginRules, RuleOptions } from '#types/eslintRules.d.ts';
import type { ConfigWithOverrides } from '#types/index.d.ts';

type CssBaselineOptions = RuleOptions<'css/use-baseline'>;
type ConfigRules = PluginRules<'css'> & PluginRules<'cssicorn'>;

interface CssOptions extends ConfigWithOverrides<ConfigRules> {
  /**
   * Allowed, unknown (non-standard) pseudo-selectors.
   *
   * New items extend the defaults instead of overriding them.
   *
   * @default []
   *
   * @see [cssicorn/no-unknown-pseudo-selectors: `allow` option](https://github.com/sindresorhus/eslint-cssicorn/blob/main/docs/rules/no-unknown-pseudo-selectors.md#allow)
   */
  allowedUnknownPseudoSelectors?: RuleOptions<'cssicorn/no-unknown-pseudo-selectors'>['allow'],

  /**
   * Allow certain CSS features to be used even if they are not baseline features.
   *
   * @see [css/use-baseline: options](https://github.com/eslint/css/blob/main/docs/rules/use-baseline.md#options)
   */
  baselineFeatures?: {
    /**
     * At-rules that are allowed to be used regardless of the baseline.
     *
     * New items extend the defaults instead of overriding them.
     *
     * @default []
     *
     * @see [css/use-baseline: `allowedAtRules` option](https://github.com/eslint/css/blob/main/docs/rules/use-baseline.md#allowatrules)
    */
    allowedAtRules?: CssBaselineOptions['allowAtRules'],

    /**
     * Functions that are allowed to be used regardless of the baseline.
     *
     * New items extend the defaults instead of overriding them.
     *
     * @default []
     *
     * @see [css/use-baseline: `allowedFunctions` option](https://github.com/eslint/css/blob/main/docs/rules/use-baseline.md#allowfunctions)
     */
    allowedFunctions?: CssBaselineOptions['allowFunctions'],

    /**
     * Media conditions inside `@media` that are allowed to be used regardless of the baseline.
     *
     * New items extend the defaults instead of overriding them.
     *
     * @default []
     *
     * @see [css/use-baseline: `allowedMediaConditions` option](https://github.com/eslint/css/blob/main/docs/rules/use-baseline.md#allowmediaconditions)
     */
    allowedMediaConditions?: CssBaselineOptions['allowMediaConditions'],

    /**
     * Properties that are allowed to be used regardless of the baseline.
     *
     * New items extend the defaults instead of overriding them.
     *
     * @default []
     *
     * @see [css/use-baseline: `allowedProperties` option](https://github.com/eslint/css/blob/main/docs/rules/use-baseline.md#allowproperties)
     */
    allowedProperties?: CssBaselineOptions['allowProperties'],

    /**
     * Properties that are allowed to be used regardless of the baseline, mapped to their allowed identifier values.
     *
     * New items extend the defaults instead of overriding them.
     *
     * @default
     * {
     *   "background-clip": ['text'],
     * }
     *
     * @see [css/use-baseline: `allowedPropertyValues` option](https://github.com/eslint/css/blob/main/docs/rules/use-baseline.md#allowpropertyvalues)
     */
    allowedPropertyValues?: Partial<CssBaselineOptions['allowPropertyValues']>,

    /**
     * Selectors that are allowed to be used regardless of the baseline.
     *
     * New items extend the defaults instead of overriding them.
     *
     * @default ['selection']
     *
     * @see [css/use-baseline: `allowedSelectors` option](https://github.com/eslint/css/blob/main/docs/rules/use-baseline.md#allowselectors)
     */
    allowedSelectors?: CssBaselineOptions['allowSelectors'],

    /**
     * Units that are allowed to be used regardless of the baseline.
     *
     * New items extend the defaults instead of overriding them.
     *
     * @default []
     *
     * @see [css/use-baseline: `allowedUnits` option](https://github.com/eslint/css/blob/main/docs/rules/use-baseline.md#allowunits)
     */
    allowedUnits?: CssBaselineOptions['allowUnits'],
  },
}

export type { CssOptions };
