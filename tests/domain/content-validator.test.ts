import { describe, expect, it } from 'vitest';
import { compatibilityRules } from '../../src/data/compatibility-rules';
import { parts } from '../../src/data/parts';
import { feedback } from '../../src/data/test-feedback';
import { toolScenarios } from '../../src/data/tool-scenarios';
import { validateContent } from '../../src/domain/content-validator';

describe('content contract', () => {
  it('contains exactly three unique tool scenarios', () => expect(new Set(toolScenarios.map((item) => item.id))).toHaveLength(3));
  it('contains two problems and two tests for every tool', () => toolScenarios.forEach((item) => expect([item.problems.length, item.tests.length]).toEqual([2, 2])));
  it('contains four complete part options for every tool', () => toolScenarios.forEach((item) => expect(parts.filter((part) => part.toolId === item.id)).toHaveLength(4)));
  it('connects who when hotspot and evidence for every problem', () => toolScenarios.flatMap((item) => item.problems).forEach((problem) => expect([problem.whoPhrase, problem.whenPhrase, problem.hotspotId, problem.evidencePhrase].every(Boolean)).toBe(true)));
  it('provides a baseline result and visible constraints for every test', () => toolScenarios.flatMap((item) => item.tests).forEach((test) => expect(test.baselineObservationId && test.baselineResult && test.constraintIds.length).toBeTruthy()));
  it('provides a complete test introduction for every part', () => parts.forEach((part) => expect(part.testIntro).toMatch(/요\.$/)));
  it('contains exactly 48 unique compatibility rules', () => expect(new Set(compatibilityRules.map((rule) => `${rule.scenarioId}/${rule.problemId}/${rule.partId}/${rule.testId}`))).toHaveLength(48));
  it('provides at least two safe solutions for every problem', () => expect(() => validateContent(toolScenarios, parts, compatibilityRules, feedback)).not.toThrow());
  it('provides a tradeoff case for every tool', () => toolScenarios.forEach((item) => expect(compatibilityRules.some((rule) => rule.scenarioId === item.id && rule.outcome === 'new-tradeoff')).toBe(true)));
  it('rejects duplicate ids missing references and person-blaming feedback', () => expect(() => validateContent(toolScenarios, parts, [...compatibilityRules, compatibilityRules[0]], [...feedback, { id: 'bad', effect: '사용자 잘못이에요.', remaining: '' }])).toThrow());
});
