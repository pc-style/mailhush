// tests/website-engine.test.js keeps the playground's engine in sync with the extension.
import { createMasker } from './engine/engine';
import { detectors } from './engine/detectors';

export { detectors };
export type Style = 'label' | 'dots' | 'partial';
export interface Rule {
  pattern: string;
  replacement: string;
  regex?: boolean;
}

export const makeMasker = ({
  enabled = true,
  style = 'label' as Style,
  on = detectors.filter((d) => d.defaultEnabled).map((d) => d.id) as Iterable<string>,
  rules = [] as Rule[],
  labels = {} as Record<string, string>,
} = {}) => {
  const active = new Set(on);
  return createMasker({
    enabled,
    maskStyle: style,
    maskInputs: true,
    maskAttributes: true,
    maskTitle: true,
    excludedSites: [],
    detectors: Object.fromEntries(
      detectors.map((d) => [d.id, { enabled: active.has(d.id), style: 'default', label: labels[d.id] ?? d.label }]),
    ),
    rules: rules
      .filter((r) => r.pattern.trim())
      .map((r, i) => ({
        id: `rule-${i}`,
        pattern: r.pattern,
        replacement: r.replacement,
        regex: Boolean(r.regex),
        caseSensitive: false,
        enabled: true,
      })),
  } as Parameters<typeof createMasker>[0]);
};
