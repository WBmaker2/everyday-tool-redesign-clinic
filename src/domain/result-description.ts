import { parts } from '../data/parts';
import { feedback } from '../data/test-feedback';
import { toolScenarios } from '../data/tool-scenarios';
import type { DesignAttempt, ToolId } from './types';

export function buildPrescriptionSentence(scenarioId: ToolId, attempt: DesignAttempt) {
  const scenario = toolScenarios.find((item) => item.id === scenarioId);
  const problem = scenario?.problems.find((item) => item.id === attempt.problemId);
  const part = parts.find((item) => item.id === attempt.partId);
  if (!scenario || !problem || !part) throw new Error('처방전 문장 정보가 없습니다.');
  const outcomeText = { solved: '불편이 줄었습니다', improved: '조금 나아졌습니다', 'new-tradeoff': '새 불편이 생겼습니다' };
  const resultSummary = attempt.results.map((result) => {
    const test = scenario.tests.find((item) => item.id === result.testId);
    if (!test) throw new Error('처방전 시험 정보가 없습니다.');
    return `${test.label}에서는 ${outcomeText[result.outcome]}.`;
  }).join(' ');
  const details = attempt.results.map((result) => feedback.find((item) => item.id === result.feedbackId));
  if (details.some((detail) => !detail)) throw new Error('처방전 결과 설명이 없습니다.');
  const remaining = [...new Set(details.map((detail) => detail?.remaining).filter((item): item is string => Boolean(item)))];
  return `${problem.whenPhrase} ${problem.prescriptionProblemPhrase}, ${part.changePhrase} 바꾸었습니다. 화면 속 시험 결과, ${resultSummary} 아직 확인할 점: ${remaining.join(' ')}`;
}
