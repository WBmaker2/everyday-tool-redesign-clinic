import { compatibilityRules } from '../data/compatibility-rules';
import { toolScenarios } from '../data/tool-scenarios';
import type { CompatibilityRule, PartId, TestId, TestResultRecord, ToolId } from './types';

export function evaluateTest(
  scenarioId: ToolId,
  problemId: string,
  partId: PartId,
  testId: TestId,
  rules: CompatibilityRule[] = compatibilityRules,
): TestResultRecord {
  const matches = rules.filter((rule) => rule.scenarioId === scenarioId && rule.problemId === problemId && rule.partId === partId && rule.testId === testId);
  if (matches.length !== 1) throw new Error(`시험 규칙은 정확히 하나여야 합니다: ${scenarioId}/${problemId}/${partId}/${testId}`);
  const test = toolScenarios.find((scenario) => scenario.id === scenarioId)?.tests.find((item) => item.id === testId);
  if (!test) throw new Error('시험 조건이 없습니다.');
  const rule = matches[0];
  return { testId, baselineObservationId: test.baselineObservationId, outcome: rule.outcome, feedbackId: rule.feedbackId, ...(rule.tradeoffId ? { tradeoffId: rule.tradeoffId } : {}) };
}

export function evaluateDesign(scenarioId: ToolId, problemId: string, partId: PartId): readonly [TestResultRecord, TestResultRecord] {
  const scenario = toolScenarios.find((item) => item.id === scenarioId);
  if (!scenario) throw new Error('도구가 없습니다.');
  return scenario.tests.map((test) => evaluateTest(scenarioId, problemId, partId, test.id)) as [TestResultRecord, TestResultRecord];
}
