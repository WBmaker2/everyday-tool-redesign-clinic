import { useState } from 'react';
import { feedback } from '../data/test-feedback';
import type { PartOption, TestCondition, TestOutcome, TestResultRecord, ToolScenario } from '../domain/types';
import { ScreenBackButton } from './ScreenBackButton';
import { ToolPreview } from './ToolPreview';

const outcomeCopy = {
  solved: { icon: '✓', title: '바꾼 후 불편이 줄었어요' },
  improved: { icon: '◐', title: '바꾼 후 조금 나아졌어요' },
  'new-tradeoff': { icon: '!', title: '바꾼 후 새 불편이 생겼어요' },
};

const predictionOptions: { outcome: TestOutcome; label: string }[] = [
  { outcome: 'solved', label: '불편이 줄어요' },
  { outcome: 'improved', label: '조금 나아져요' },
  { outcome: 'new-tradeoff', label: '새 불편이 생겨요' },
];

interface Props {
  scenario: ToolScenario;
  part: PartOption;
  results: Partial<Record<TestCondition['id'], TestResultRecord>>;
  onBack: () => void;
  onRun: (test: TestCondition) => void;
  onComplete: () => void;
}

export function TestBench({ scenario, part, results, onBack, onRun, onComplete }: Props) {
  const [predictions, setPredictions] = useState<Partial<Record<TestCondition['id'], TestOutcome>>>({});
  const done = scenario.tests.every((test) => Boolean(results[test.id]));
  return (
    <section className="screen" data-od-id="test-bench" aria-labelledby="test-title">
      <ScreenBackButton onBack={onBack} label="부품 다시 고르기" />
      <div className="screen-heading"><span className="question-number">04</span><div><h1 id="test-title">같은 조건으로 시험해요</h1><p>{part.testIntro} 원래 도구와 나란히 비교해요.</p></div></div>
      <ToolPreview toolId={scenario.id} partId={part.id} compare />
      <div className="test-grid">{scenario.tests.map((test, testIndex) => {
        const result = results[test.id];
        const prediction = predictions[test.id];
        const copy = result ? outcomeCopy[result.outcome] : null;
        const detail = result ? feedback.find((item) => item.id === result.feedbackId) : null;
        const followUpTest = detail?.followUpTestId ? scenario.tests.find((item) => item.id === detail.followUpTestId) : null;
        const followUpDone = Boolean(detail?.followUpTestId && results[detail.followUpTestId]);
        return (
          <article className="test-card" key={test.id}>
            <div className="test-heading"><span>시험 {testIndex + 1}</span><h2>{test.label}</h2></div>
            <p><b>시험 조건:</b> {test.instruction}</p>
            <p><b>바꾸기 전 결과:</b> {test.baselineResult}</p>
            {!result ? <>
              <fieldset className="prediction-panel">
                <legend>바꾼 후에는 어떻게 될까요?</legend>
                <div className="prediction-options">{predictionOptions.map((option) => <button key={option.outcome} type="button" className={prediction === option.outcome ? 'selected' : ''} aria-pressed={prediction === option.outcome} onClick={() => setPredictions((current) => ({ ...current, [test.id]: option.outcome }))}>{option.label}</button>)}</div>
              </fieldset>
              <p className="prediction-help">먼저 내 예상을 하나 골라요.</p>
              <button type="button" className="secondary-button full" disabled={!prediction} onClick={() => onRun(test)}>화면 속 결과 확인하기</button>
            </> : (
              <div className={`result ${result.outcome}`} aria-live="polite">
                <strong><span>{copy?.icon}</span>{copy?.title}</strong>
                <p className="prediction-feedback">{prediction === result.outcome ? '내 예상과 같아요!' : '예상과 달라도 괜찮아요. 새로 알게 된 점을 살펴봐요.'}</p>
                <p>{detail?.effect}</p>
                {detail?.remaining && <p><b>{followUpDone ? '이어서 확인했어요:' : followUpTest ? '다음 시험에서 확인할 점:' : '더 확인할 점:'}</b> {followUpDone ? followUpTest?.label : detail.remaining}</p>}
              </div>
            )}
          </article>
        );
      })}</div>
      {done && <div className="center-action"><button className="primary-button" type="button" onClick={onComplete}>두 시험 결과 살펴보기 →</button></div>}
    </section>
  );
}
