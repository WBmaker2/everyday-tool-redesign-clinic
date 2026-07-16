import type { DesignAttempt, DesignState, HotspotId, PartId, TestResultRecord, ToolId } from '../domain/types';

export const initialState: DesignState = {
  stage: 'start', scenarioId: null, selectedHotspotId: null, problemId: null,
  selectedPartId: null, currentTestRuns: {}, attempts: [], promiseChecked: false,
};

export type DesignAction =
  | { type: 'START' }
  | { type: 'SELECT_TOOL'; scenarioId: ToolId }
  | { type: 'SELECT_HOTSPOT'; hotspotId: HotspotId }
  | { type: 'SELECT_PROBLEM'; problemId: string }
  | { type: 'CHECK_PROMISE'; checked: boolean }
  | { type: 'SELECT_PART'; partId: PartId }
  | { type: 'BEGIN_TESTS' }
  | { type: 'RUN_TEST'; result: TestResultRecord }
  | { type: 'COMPLETE_ATTEMPT'; attempt: DesignAttempt }
  | { type: 'KEEP_DESIGN' }
  | { type: 'REVISE' }
  | { type: 'GO_BACK' }
  | { type: 'RESET' };

export function designReducer(state: DesignState, action: DesignAction): DesignState {
  switch (action.type) {
    case 'START': return state.stage === 'start' ? { ...state, stage: 'tool-pick' } : state;
    case 'SELECT_TOOL': return { ...initialState, stage: 'observe', scenarioId: action.scenarioId };
    case 'SELECT_HOTSPOT': return state.scenarioId ? { ...state, selectedHotspotId: action.hotspotId, problemId: null, selectedPartId: null, currentTestRuns: {}, attempts: [] } : state;
    case 'SELECT_PROBLEM': return state.selectedHotspotId ? { ...state, problemId: action.problemId, stage: 'redesign', selectedPartId: null, currentTestRuns: {}, attempts: [] } : state;
    case 'CHECK_PROMISE': return state.stage === 'redesign' ? { ...state, promiseChecked: action.checked } : state;
    case 'SELECT_PART': return state.problemId ? { ...state, selectedPartId: action.partId, currentTestRuns: {} } : state;
    case 'BEGIN_TESTS': return state.selectedPartId && state.promiseChecked ? { ...state, stage: 'test' } : state;
    case 'RUN_TEST': return state.stage === 'test' && !state.currentTestRuns[action.result.testId]
      ? { ...state, currentTestRuns: { ...state.currentTestRuns, [action.result.testId]: action.result } } : state;
    case 'COMPLETE_ATTEMPT': {
      if (Object.keys(state.currentTestRuns).length !== 2 || state.attempts.length >= 2) return state;
      const attempts = [...state.attempts, Object.freeze(action.attempt)] as readonly DesignAttempt[];
      return { ...state, attempts, stage: attempts.length === 2 ? 'prescription' : 'revise' };
    }
    case 'KEEP_DESIGN': return state.stage === 'revise' ? { ...state, stage: 'prescription' } : state;
    case 'REVISE': return state.stage === 'revise' && state.attempts.length === 1 ? { ...state, stage: 'redesign', selectedPartId: null, currentTestRuns: {}, promiseChecked: true } : state;
    case 'GO_BACK': {
      if (state.stage === 'tool-pick') return initialState;
      if (state.stage === 'observe') return { ...initialState, stage: 'tool-pick' };
      if (state.stage === 'redesign') return { ...state, stage: 'observe', selectedPartId: null, currentTestRuns: {}, attempts: [] };
      if (state.stage === 'test') return { ...state, stage: 'redesign', currentTestRuns: {} };
      if (state.stage === 'revise' && state.attempts.length) {
        const latest = state.attempts[state.attempts.length - 1];
        return {
          ...state,
          stage: 'test',
          selectedPartId: latest.partId,
          currentTestRuns: Object.fromEntries(latest.results.map((result) => [result.testId, result])),
          attempts: state.attempts.slice(0, -1),
        };
      }
      return state;
    }
    case 'RESET': return initialState;
  }
}
