import { parts } from '../data/parts';
import { toolScenarios } from '../data/tool-scenarios';
import type { DesignAttempt, ToolId } from './types';

export function buildPrescriptionSentence(scenarioId: ToolId, attempt: DesignAttempt) {
  const scenario = toolScenarios.find((item) => item.id === scenarioId);
  const problem = scenario?.problems.find((item) => item.id === attempt.problemId);
  const part = parts.find((item) => item.id === attempt.partId);
  if (!scenario || !problem || !part) throw new Error('처방전 문장 정보가 없습니다.');
  const best = attempt.results.some((result) => result.outcome === 'solved') ? '사용하기가 더 편해졌습니다' : '한 가지 불편이 조금 줄었습니다';
  return `${problem.whenPhrase} ${problem.prescriptionProblemPhrase}, ${part.changePhrase} 바꾸었습니다. 시험해 보니 ${best}.`;
}
