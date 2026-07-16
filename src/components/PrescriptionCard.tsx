import { parts } from '../data/parts';
import { feedback } from '../data/test-feedback';
import { buildPrescriptionSections, getRemainingChecks } from '../domain/result-description';
import type { DesignAttempt, ToolScenario } from '../domain/types';
import { ToolPreview } from './ToolPreview';

export function PrescriptionCard({ scenario, attempt, onReset }: { scenario: ToolScenario; attempt: DesignAttempt; onReset: () => void }) {
  const part = parts.find((item) => item.id === attempt.partId);
  const problem = scenario.problems.find((item) => item.id === attempt.problemId);
  const sections = buildPrescriptionSections(scenario.id, attempt);
  const remainingChecks = getRemainingChecks(scenario.id, attempt);
  return (
    <section className="screen prescription-screen" data-od-id="prescription" aria-labelledby="prescription-title">
      <div className="prescription-heading"><span>리디자인 처방전 · 화면 속 생각 실험</span><h1 id="prescription-title">바꾼 내용 정리</h1><p>{scenario.title}</p></div>
      <div className="prescription-sheet">
        <ToolPreview toolId={scenario.id} partId={part?.id} compare />
        <div className="prescription-facts"><p><b>발견한 불편</b><span>{problem?.evidencePhrase}</span></p><p><b>바꾼 부분</b><span>{part?.shortLabel} — {part?.effect}</span></p></div>
        <div className="result-list">{attempt.results.map((result) => { const test = scenario.tests.find((item) => item.id === result.testId); const detail = feedback.find((item) => item.id === result.feedbackId); return <div key={result.testId}><strong>{test?.label}</strong><span>{result.outcome === 'solved' ? '✓ 바꾼 후 불편이 줄었어요' : result.outcome === 'improved' ? '◐ 바꾼 후 조금 나아졌어요' : '! 바꾼 후 새 불편이 생겼어요'}</span><p>{detail?.effect}</p></div>; })}</div>
        <div className="remaining-checks"><h2>더 확인할 점</h2>{remainingChecks.length ? <ul>{remainingChecks.map((item) => <li key={item}>{item}</li>)}</ul> : <p>두 시험에서 필요한 조건을 모두 확인했어요.</p>}</div>
        <div className="presentation-script" aria-label="친구에게 설명할 네 문장">
          <p><b>1. 불편했던 점</b><span>{sections.problem}.</span></p>
          <p><b>2. 바꾼 점</b><span>{sections.change}</span></p>
          <p><b>3. 시험 결과</b><span>{sections.results}</span></p>
          <p><b>4. 더 확인할 점</b><span>{sections.remaining}</span></p>
        </div>
        <p className="presentation-guide">위 네 문장을 보며 친구에게 설명해 보세요.</p>
      </div>
      <button type="button" className="primary-button" onClick={onReset}>다른 도구 고르기</button>
    </section>
  );
}
