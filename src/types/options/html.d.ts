import type { PluginRules, RuleOptions } from '#types/eslintRules.d.ts';
import type { ConfigWithOverrides } from '#types/index.d.ts';

type HtmlUnicornRules = Pick<
  PluginRules<'unicorn'>,
  | 'unicorn/relative-url-style'
  | 'unicorn/no-invalid-integrity'
  | 'unicorn/consistent-compound-words'
  | 'unicorn/no-invalid-file-input-accept'
  | 'unicorn/no-ineffective-csp-directives'
>;
type HtmlAndReactRuleNames = keyof PluginRules<'@html-eslint'>;
type HtmlRuleNames = Exclude<HtmlAndReactRuleNames, `@html-eslint/react/${string}`>;
type HtmlSpecificRules = Pick<PluginRules<'@html-eslint'>, HtmlRuleNames>;
type ConfigRules = HtmlUnicornRules & HtmlSpecificRules;

interface HtmlOptions extends ConfigWithOverrides<ConfigRules> {
  /**
   * Enforce consistent naming convention for `id` attribute values.
   *
   * @default 'snake_case'
   *
   * @see [@html-eslint/id-naming-convention](https://html-eslint.org/docs/rules/id-naming-convention)
   */
  idNamingConvention?: Exclude<RuleOptions<'@html-eslint/id-naming-convention'>, 'regex'>,
}

export type { HtmlOptions, HtmlUnicornRules, HtmlSpecificRules };
