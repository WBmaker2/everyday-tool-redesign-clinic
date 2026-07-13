import { compatibilityRules } from '../data/compatibility-rules';
import { parts } from '../data/parts';
import { toolScenarios } from '../data/tool-scenarios';
import type { PartId, ToolId } from './types';

export const getPartsForProblem = (scenarioId: ToolId) => parts.filter((part) => part.toolId === scenarioId);

export function getSafeSolutions(scenarioId: ToolId, problemId: string) {
  const primaryTest = toolScenarios.find((scenario) => scenario.id === scenarioId)?.problems.find((problem) => problem.id === problemId)?.primaryTestId;
  return parts.filter((part) => part.toolId === scenarioId
    && compatibilityRules.some((rule) => rule.scenarioId === scenarioId && rule.problemId === problemId && rule.partId === part.id && rule.testId === primaryTest && rule.outcome === 'solved')
    && !compatibilityRules.some((rule) => rule.scenarioId === scenarioId && rule.problemId === problemId && rule.partId === part.id && rule.outcome === 'new-tradeoff'));
}

export function getRelevanceHint(scenarioId: ToolId, problemId: string, partId: PartId) {
  const primaryTest = toolScenarios.find((scenario) => scenario.id === scenarioId)?.problems.find((problem) => problem.id === problemId)?.primaryTestId;
  const result = compatibilityRules.find((rule) => rule.scenarioId === scenarioId && rule.problemId === problemId && rule.partId === partId && rule.testId === primaryTest);
  return result?.outcome === 'improved' ? '이 부품은 다른 시험에서 더 도움이 될 수 있어요.' : null;
}
