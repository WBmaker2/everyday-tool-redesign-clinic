import { parts } from '../data/parts';
import { feedback } from '../data/test-feedback';
import { toolScenarios } from '../data/tool-scenarios';
import type { DesignState } from '../domain/types';

export const currentScenario = (state: DesignState) => toolScenarios.find((scenario) => scenario.id === state.scenarioId);
export const currentPart = (state: DesignState) => parts.find((part) => part.id === state.selectedPartId);
export const currentProblem = (state: DesignState) => currentScenario(state)?.problems.find((problem) => problem.id === state.problemId);
export const completedTestCount = (state: DesignState) => Object.keys(state.currentTestRuns).length;
export const revisionCount = (state: DesignState) => Math.max(0, state.attempts.length - 1);
export const resultFeedback = (id: string) => feedback.find((item) => item.id === id);
export const finalAttempt = (state: DesignState) => state.attempts.at(-1);
