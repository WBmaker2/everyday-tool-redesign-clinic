import { parts } from '../data/parts';
import type { DesignAttempt, ToolScenario } from '../domain/types';

export function RevisionScreen({ scenario, attempt, onKeep, onRevise }: { scenario: ToolScenario; attempt: DesignAttempt; onKeep: () => void; onRevise: () => void }) {
  const part = parts.find((item) => item.id === attempt.partId);
  return (
    <section className="screen narrow" data-od-id="revision" aria-labelledby="revision-title">
      <div className="screen-heading"><span className="question-number">05</span><div><h1 id="revision-title">한 번 더 고쳐 볼까요?</h1><p>좋은 결과가 나와도 다른 방법과 비교할 수 있어요.</p></div></div>
      <div className="summary-board"><span className="summary-icon">🔎</span><h2>{scenario.title} · {part?.shortLabel}</h2><ul>{attempt.results.map((result) => <li key={result.testId}>{result.outcome === 'solved' ? '✓ 불편이 줄었어요' : result.outcome === 'improved' ? '◐ 조금 나아졌어요' : '! 새 불편이 생겼어요'}</li>)}</ul></div>
      <div className="button-row"><button type="button" className="secondary-button" onClick={onRevise}>다른 부품으로 고치기</button><button type="button" className="primary-button" onClick={onKeep}>그대로 처방전 만들기</button></div>
    </section>
  );
}
