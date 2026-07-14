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
    expect(sentence).toMatch(/바꾸었습니다\. 화면 속 시험 결과,/);
    expect(sentence).toMatch(/시험에서는/);
    expect(sentence).toContain('아직 확인할 점:');
    expect(sentence).not.toContain('사용하기가 더 편해졌습니다');
    expect(sentence.endsWith('.')).toBe(true);
  });

  it('keeps each zipper condition in the conclusion', () => {
    const sentence = buildPrescriptionSentence('bag-zipper', { problemId: 'zip-small', partId: 'textured-tab', results: evaluateDesign('bag-zipper', 'zip-small', 'textured-tab') });
    expect(sentence).toContain('맨손 잡기 시험에서는 불편이 줄었습니다.');
    expect(sentence).toContain('장갑 잡기 시험에서는 불편이 줄었습니다.');
    expect(sentence).toContain('주변 물건에 걸리지 않는지 확인해 보세요.');
  });
});
