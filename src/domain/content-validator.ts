import type { CompatibilityRule, Feedback, PartOption, ToolScenario } from './types';

const blamingWords = ['네 잘못', '사용자 잘못', '못해서', '서툴러서'];

export function validateContent(
  scenarios: ToolScenario[],
  parts: PartOption[],
  rules: CompatibilityRule[],
  feedback: Feedback[],
) {
  const errors: string[] = [];
  const ids = scenarios.map((item) => item.id);
  if (scenarios.length !== 3 || new Set(ids).size !== 3) errors.push('도구는 고유한 세 개여야 합니다.');
  for (const scenario of scenarios) {
    if (scenario.problems.length !== 2 || scenario.tests.length !== 2) errors.push(`${scenario.id}: 문제와 시험은 각각 두 개여야 합니다.`);
    if (scenario.constraints.length === 0) errors.push(`${scenario.id}: 제약을 먼저 보여 줘야 합니다.`);
    for (const problem of scenario.problems) {
      if (!problem.whoPhrase || !problem.whenPhrase || !problem.hotspotId || !problem.evidencePhrase) errors.push(`${problem.id}: 관찰 근거가 빠졌습니다.`);
      const problemRules = rules.filter((rule) => rule.scenarioId === scenario.id && rule.problemId === problem.id);
      if (problemRules.length !== 8) errors.push(`${problem.id}: 여덟 개의 시험 규칙이 필요합니다.`);
      const safe = new Set(problemRules.filter((rule) => rule.testId === problem.primaryTestId && rule.outcome === 'solved' && !problemRules.some((other) => other.partId === rule.partId && other.outcome === 'new-tradeoff')).map((rule) => rule.partId));
      if (safe.size < 2) errors.push(`${problem.id}: 안전한 해법이 두 개 이상 필요합니다.`);
    }
    if (scenario.tests.some((test) => !test.baselineObservationId || !test.baselineResult || test.constraintIds.length === 0)) errors.push(`${scenario.id}: 기준 관찰 또는 시험 제약이 빠졌습니다.`);
    if (parts.filter((part) => part.toolId === scenario.id).length !== 4) errors.push(`${scenario.id}: 부품은 네 개여야 합니다.`);
    if (!rules.some((rule) => rule.scenarioId === scenario.id && rule.outcome === 'new-tradeoff')) errors.push(`${scenario.id}: 새 불편 사례가 필요합니다.`);
  }
  const ruleKeys = rules.map((rule) => `${rule.scenarioId}/${rule.problemId}/${rule.partId}/${rule.testId}`);
  if (rules.length !== 48 || new Set(ruleKeys).size !== 48) errors.push('고유한 호환 규칙 48개가 필요합니다.');
  const feedbackIds = new Set(feedback.map((item) => item.id));
  if (rules.some((rule) => !feedbackIds.has(rule.feedbackId))) errors.push('없는 피드백을 가리키는 규칙이 있습니다.');
  if (feedback.some((item) => blamingWords.some((word) => `${item.effect} ${item.remaining}`.includes(word)))) errors.push('사람을 탓하는 문장이 있습니다.');
  if (parts.some((part) => !part.shortLabel || !part.ariaLabel || !part.changePhrase || !part.testIntro)) errors.push('부품 문장 정보가 빠졌습니다.');
  if (errors.length) throw new Error(errors.join('\n'));
  return true;
}
