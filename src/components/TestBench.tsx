import { feedback } from '../data/test-feedback';
import type { PartOption, TestCondition, TestResultRecord, ToolScenario } from '../domain/types';
import { ToolPreview } from './ToolPreview';

const outcomeCopy = {
  solved: { icon: '✓', title: '바꾼 후 불편이 줄었어요' },
  improved: { icon: '◐', title: '바꾼 후 조금 나아졌어요' },
  'new-tradeoff': { icon: '!', title: '바꾼 후 새 불편이 생겼어요' },
};

interface Props {
  scenario: ToolScenario;
  part: PartOption;
  results: Partial<Record<TestCondition['id'], TestResultRecord>>;
  onRun: (test: TestCondition) => void;
  onComplete: () => void;
}

export function TestBench({ scenario, part, results, onRun, onComplete }: Props) {
  const done = Object.keys(results).length === 2;
  return (
    <section className="screen" data-od-id="test-bench" aria-labelledby="test-title">
      <div className="screen-heading"><span className="question-number">04</span><div><h1 id="test-title">같은 조건으로 시험해요</h1><p>{part.testIntro} 원래 도구와 나란히 비교해요.</p></div></div>
      <ToolPreview toolId={scenario.id} partId={part.id} compare />
      <div className="test-grid">{scenario.tests.map((test) => {
        const result = results[test.id];
        const copy = result ? outcomeCopy[result.outcome] : null;
        const detail = result ? feedback.find((item) => item.id === result.feedbackId) : null;
        return (
          <article className="test-card" key={test.id}>
            <div className="test-heading"><span>시험 {scenario.tests.indexOf(test) + 1}</span><h2>{test.label}</h2></div>
            <p><b>시험 조건:</b> {test.instruction}</p>
            <p><b>바꾸기 전 결과:</b> {test.baselineResult}</p>
            {!result ? <button type="button" className="secondary-button full" onClick={() => onRun(test)}>바꾼 후 예상 결과 확인하기</button> : (
              <div className={`result ${result.outcome}`} aria-live="polite"><strong><span>{copy?.icon}</span>{copy?.title}</strong><p>{detail?.effect}</p><p><b>남은 점:</b> {detail?.remaining}</p></div>
            )}
          </article>
        );
      })}</div>
      {done && <div className="center-action"><button className="primary-button" type="button" onClick={onComplete}>두 시험 결과 살펴보기 →</button></div>}
    </section>
  );
}
