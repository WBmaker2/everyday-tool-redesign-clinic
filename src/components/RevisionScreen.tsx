import { parts } from '../data/parts';
import type { DesignAttempt, ToolScenario } from '../domain/types';
import { ScreenBackButton } from './ScreenBackButton';

interface Props {
  scenario: ToolScenario;
  attempt: DesignAttempt;
  onBack: () => void;
  onKeep: () => void;
  onRevise: () => void;
}

export function RevisionScreen({ scenario, attempt, onBack, onKeep, onRevise }: Props) {
  const part = parts.find((item) => item.id === attempt.partId);
  const hasTradeoff = attempt.results.some((result) => result.outcome === 'new-tradeoff');
  const resultCopy = { solved: '✓ 불편이 줄었어요', improved: '◐ 조금 나아졌어요', 'new-tradeoff': '! 새 불편이 생겼어요' };
  return (
    <section className="screen narrow" data-od-id="revision" aria-labelledby="revision-title">
      <ScreenBackButton onBack={onBack} label="시험 결과 다시 보기" />
      <div className="screen-heading"><span className="question-number">05</span><div><h1 id="revision-title">{hasTradeoff ? '새 불편을 다시 고쳐 볼까요?' : '좋은 결과예요. 다른 방법도 비교할까요?'}</h1><p>{hasTradeoff ? '새로 생긴 불편을 줄이는 부품을 다시 골라 볼 수 있어요.' : '지금 결과를 정리하거나 다른 부품과 한 번 더 비교할 수 있어요.'}</p></div></div>
      <div className="summary-board"><span className="summary-icon">🔎</span><h2>{scenario.title} · {part?.shortLabel}</h2><ul>{attempt.results.map((result) => { const test = scenario.tests.find((item) => item.id === result.testId); return <li key={result.testId}><strong>{test?.label}</strong><span>{resultCopy[result.outcome]}</span></li>; })}</ul></div>
      <div className="button-row">
        <button type="button" className={hasTradeoff ? 'primary-button' : 'secondary-button'} onClick={onRevise}>다른 부품으로 고치기</button>
        <button type="button" className={hasTradeoff ? 'secondary-button' : 'primary-button'} onClick={onKeep}>이 결과 정리하기</button>
      </div>
    </section>
  );
}
