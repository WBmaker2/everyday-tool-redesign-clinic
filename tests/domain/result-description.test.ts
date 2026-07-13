import { describe, expect, it } from 'vitest';
import { buildPrescriptionSentence } from '../../src/domain/result-description';
import { evaluateDesign } from '../../src/domain/test-engine';

describe('prescription sentence', () => {
  it.each([
    ['glue-cap', 'cap-rolls', 'hex-cap'],
    ['bag-zipper', 'zip-small', 'large-loop'],
    ['pencil-cup', 'cup-tilts', 'weighted-base'],
  ] as const)('creates a complete Korean sentence for %s', (tool, problem, part) => {
    const sentence = buildPrescriptionSentence(tool, { problemId: problem, partId: part, results: evaluateDesign(tool, problem, part) });
    expect(sentence).toMatch(/바꾸었습니다\. 시험해 보니/);
    expect(sentence.endsWith('습니다.')).toBe(true);
  });
});
