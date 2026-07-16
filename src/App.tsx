import { useCallback, useReducer, useRef, useState } from 'react';
import { currentPart, currentScenario, finalAttempt } from './app/design-selectors';
import { designReducer, initialState } from './app/design-reducer';
import { AppHeader } from './components/AppHeader';
import { ObservationScreen } from './components/ObservationScreen';
import { PrescriptionCard } from './components/PrescriptionCard';
import { RedesignScreen } from './components/RedesignScreen';
import { RevisionScreen } from './components/RevisionScreen';
import { StartScreen } from './components/StartScreen';
import { TestBench } from './components/TestBench';
import { ToolPicker } from './components/ToolPicker';
import { UpdateHistoryDialog } from './components/UpdateHistoryDialog';
import { evaluateTest } from './domain/test-engine';
import type { TestCondition, TestResultRecord } from './domain/types';

export default function App() {
  const [state, dispatch] = useReducer(designReducer, initialState);
  const [historyOpen, setHistoryOpen] = useState(false);
  const historyButton = useRef<HTMLElement | null>(null);
  const scenario = currentScenario(state);
  const part = currentPart(state);
  const attempt = finalAttempt(state);

  const openHistory = useCallback(() => { historyButton.current = document.activeElement as HTMLElement; setHistoryOpen(true); }, []);
  const closeHistory = useCallback(() => { setHistoryOpen(false); requestAnimationFrame(() => historyButton.current?.focus()); }, []);
  const runTest = (test: TestCondition) => {
    if (!state.scenarioId || !state.problemId || !state.selectedPartId) return;
    dispatch({ type: 'RUN_TEST', result: evaluateTest(state.scenarioId, state.problemId, state.selectedPartId, test.id) });
  };
  const completeAttempt = () => {
    if (!state.problemId || !state.selectedPartId || !scenario) return;
    const results = scenario.tests.map((test) => state.currentTestRuns[test.id]);
    if (results.every(Boolean)) dispatch({ type: 'COMPLETE_ATTEMPT', attempt: { problemId: state.problemId, partId: state.selectedPartId, results: results as [TestResultRecord, TestResultRecord] } });
  };

  return (
    <div className="app-shell">
      <AppHeader stage={state.stage} onHistory={openHistory} />
      <main id="main" tabIndex={-1}>
        {state.stage === 'start' && <StartScreen onStart={() => dispatch({ type: 'START' })} />}
        {state.stage === 'tool-pick' && <ToolPicker onBack={() => dispatch({ type: 'GO_BACK' })} onSelect={(scenarioId) => dispatch({ type: 'SELECT_TOOL', scenarioId })} />}
        {state.stage === 'observe' && scenario && <ObservationScreen scenario={scenario} hotspotId={state.selectedHotspotId} onBack={() => dispatch({ type: 'GO_BACK' })} onHotspot={(hotspotId) => dispatch({ type: 'SELECT_HOTSPOT', hotspotId })} onProblem={(problemId) => dispatch({ type: 'SELECT_PROBLEM', problemId })} />}
        {state.stage === 'redesign' && scenario && state.problemId && <RedesignScreen scenario={scenario} problemId={state.problemId} selectedPartId={state.selectedPartId} promiseChecked={state.promiseChecked} onBack={() => dispatch({ type: 'GO_BACK' })} onCheck={(checked) => dispatch({ type: 'CHECK_PROMISE', checked })} onPart={(partId) => dispatch({ type: 'SELECT_PART', partId })} onTest={() => dispatch({ type: 'BEGIN_TESTS' })} />}
        {state.stage === 'test' && scenario && part && <TestBench scenario={scenario} part={part} results={state.currentTestRuns} onBack={() => dispatch({ type: 'GO_BACK' })} onRun={runTest} onComplete={completeAttempt} />}
        {state.stage === 'revise' && scenario && attempt && <RevisionScreen scenario={scenario} attempt={attempt} onBack={() => dispatch({ type: 'GO_BACK' })} onKeep={() => dispatch({ type: 'KEEP_DESIGN' })} onRevise={() => dispatch({ type: 'REVISE' })} />}
        {state.stage === 'prescription' && scenario && attempt && <PrescriptionCard scenario={scenario} attempt={attempt} onReset={() => dispatch({ type: 'RESET' })} />}
      </main>
      <footer className="app-footer">이 활동은 실제 제작 안내가 아닌 화면 속 생각 실험이에요.</footer>
      <UpdateHistoryDialog open={historyOpen} onClose={closeHistory} />
    </div>
  );
}
