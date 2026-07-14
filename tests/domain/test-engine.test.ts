import { describe, expect, it } from 'vitest';
import { evaluateDesign, evaluateTest } from '../../src/domain/test-engine';

describe('deterministic test engine', () => {
  it.each([
    ['glue-cap', 'cap-rolls', 'hex-cap', 'tilted-desk', 'solved'],
    ['glue-cap', 'cap-rolls', 'small-wing', 'tilted-desk', 'solved'],
    ['glue-cap', 'cap-slips', 'grip-ridges', 'one-hand-open', 'solved'],
    ['glue-cap', 'cap-slips', 'large-wing', 'one-hand-open', 'new-tradeoff'],
    ['bag-zipper', 'zip-slips', 'large-loop', 'glove-grip', 'solved'],
    ['bag-zipper', 'zip-slips', 'textured-tab', 'glove-grip', 'solved'],
    ['bag-zipper', 'zip-small', 'extra-long-ribbon', 'glove-grip', 'new-tradeoff'],
    ['pencil-cup', 'cup-tilts', 'wide-base', 'long-pencil-removal', 'solved'],
    ['pencil-cup', 'cup-tilts', 'weighted-base', 'long-pencil-removal', 'solved'],
    ['pencil-cup', 'cup-tilts', 'non-slip-pad', 'long-pencil-removal', 'improved'],
    ['pencil-cup', 'cup-slides', 'non-slip-pad', 'desk-bump', 'solved'],
    ['pencil-cup', 'cup-slides', 'extra-wide-base', 'desk-bump', 'new-tradeoff'],
  ] as const)('%s %s %s %s => %s', (tool, problem, part, test, outcome) => expect(evaluateTest(tool, problem, part, test).outcome).toBe(outcome));
  it('includes the same baseline observation', () => expect(evaluateTest('glue-cap', 'cap-rolls', 'hex-cap', 'tilted-desk').baselineObservationId).toBe('base-cap-roll'));
  it('connects the exact test condition to its feedback', () => expect(evaluateTest('bag-zipper', 'zip-small', 'textured-tab', 'glove-grip').feedbackId).toBe('zipper-glove-solved'));
  it('returns the same result for repeated input', () => expect(evaluateDesign('bag-zipper', 'zip-small', 'large-loop')).toEqual(evaluateDesign('bag-zipper', 'zip-small', 'large-loop')));
  it('throws when a rule is missing', () => expect(() => evaluateTest('glue-cap', 'cap-rolls', 'hex-cap', 'tilted-desk', [])).toThrow());
});
