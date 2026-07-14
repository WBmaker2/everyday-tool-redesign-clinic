import { parts } from '../data/parts';
import { feedback } from '../data/test-feedback';
import { buildPrescriptionSentence } from '../domain/result-description';
import type { DesignAttempt, ToolScenario } from '../domain/types';
import { ToolPreview } from './ToolPreview';

export function PrescriptionCard({ scenario, attempt, onReset }: { scenario: ToolScenario; attempt: DesignAttempt; onReset: () => void }) {
  const part = parts.find((item) => item.id === attempt.partId);
  const problem = scenario.problems.find((item) => item.id === attempt.problemId);
  return (
    <section className="screen prescription-screen" data-od-id="prescription" aria-labelledby="prescription-title">
      <div className="prescription-heading"><span>REDESIGN NOTE · 화면 속 생각 실험</span><h1 id="prescription-title">리디자인 처방전</h1><p>{scenario.title}</p></div>
      <div className="prescription-sheet">
        <ToolPreview toolId={scenario.id} partId={part?.id} compare />
        <div className="prescription-facts"><p><b>발견한 불편</b><span>{problem?.evidencePhrase}</span></p><p><b>바꾼 부분</b><span>{part?.shortLabel} — {part?.effect}</span></p></div>
        <div className="result-list">{attempt.results.map((result) => { const test = scenario.tests.find((item) => item.id === result.testId); const detail = feedback.find((item) => item.id === result.feedbackId); return <div key={result.testId}><strong>{test?.label}</strong><span>{result.outcome === 'solved' ? '✓ 바꾼 후 불편이 줄었어요' : result.outcome === 'improved' ? '◐ 바꾼 후 조금 나아졌어요' : '! 바꾼 후 새 불편이 생겼어요'}</span><p>{detail?.effect} {detail?.remaining}</p></div>; })}</div>
        <blockquote>{buildPrescriptionSentence(scenario.id, attempt)}</blockquote>
        <p className="presentation-guide">그림을 보며 친구에게 설명해 보세요.</p>
      </div>
      <button type="button" className="primary-button" onClick={onReset}>다른 도구 접수하기</button>
    </section>
  );
}
