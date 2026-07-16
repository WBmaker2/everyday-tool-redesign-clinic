import { parts } from '../data/parts';
import { feedback } from '../data/test-feedback';
import { toolScenarios } from '../data/tool-scenarios';
import type { DesignAttempt, ToolId } from './types';

export interface PrescriptionSections {
  problem: string;
  change: string;
  results: string;
  remaining: string;
}

function getPrescriptionContext(scenarioId: ToolId, attempt: DesignAttempt) {
  const scenario = toolScenarios.find((item) => item.id === scenarioId);
  const problem = scenario?.problems.find((item) => item.id === attempt.problemId);
  const part = parts.find((item) => item.id === attempt.partId);
  if (!scenario || !problem || !part) throw new Error('처방전 문장 정보가 없습니다.');
  const details = attempt.results.map((result) => feedback.find((item) => item.id === result.feedbackId));
  if (details.some((detail) => !detail)) throw new Error('처방전 결과 설명이 없습니다.');
  return { scenario, problem, part, details };
}

export function getRemainingChecks(scenarioId: ToolId, attempt: DesignAttempt) {
  const { details } = getPrescriptionContext(scenarioId, attempt);
  const completedTests = new Set(attempt.results.map((result) => result.testId));
  return [...new Set(details
    .filter((detail) => detail && (!detail.followUpTestId || !completedTests.has(detail.followUpTestId)))
    .map((detail) => detail?.remaining)
    .filter((item): item is string => Boolean(item)))];
}

export function buildPrescriptionSections(scenarioId: ToolId, attempt: DesignAttempt): PrescriptionSections {
  const { scenario, problem, part } = getPrescriptionContext(scenarioId, attempt);
  const outcomeText = { solved: '불편이 줄었어요', improved: '조금 나아졌어요', 'new-tradeoff': '새 불편이 생겼어요' };
  const resultSummary = attempt.results.map((result) => {
    const test = scenario.tests.find((item) => item.id === result.testId);
    if (!test) throw new Error('처방전 시험 정보가 없습니다.');
    return `${test.label}에서는 ${outcomeText[result.outcome]}.`;
  }).join(' ');
  const remaining = getRemainingChecks(scenarioId, attempt);
  return {
    problem: `${problem.whenPhrase} ${problem.prescriptionProblemPhrase}`,
    change: `${part.changePhrase} 바꿨어요.`,
    results: resultSummary,
    remaining: remaining.length ? remaining.join(' ') : '두 시험에서 필요한 조건을 모두 확인했어요.',
  };
}

export function buildPrescriptionSentence(scenarioId: ToolId, attempt: DesignAttempt) {
  const sections = buildPrescriptionSections(scenarioId, attempt);
  return `${sections.problem}. ${sections.change} 화면 속 시험 결과, ${sections.results} 더 확인할 점: ${sections.remaining}`;
}
