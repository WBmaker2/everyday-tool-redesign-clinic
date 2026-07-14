import { parts } from '../data/parts';
import type { PartId, ToolScenario } from '../domain/types';
import { PartPalette } from './PartPalette';
import { ToolPreview } from './ToolPreview';

interface Props {
  scenario: ToolScenario;
  problemId: string;
  selectedPartId: PartId | null;
  promiseChecked: boolean;
  onCheck: (checked: boolean) => void;
  onPart: (id: PartId) => void;
  onTest: () => void;
}

export function RedesignScreen({ scenario, problemId, selectedPartId, promiseChecked, onCheck, onPart, onTest }: Props) {
  const toolParts = parts.filter((part) => part.toolId === scenario.id);
  return (
    <section className="screen" data-od-id="redesign" aria-labelledby="redesign-title">
      <div className="screen-heading"><span className="question-number">03</span><div><h1 id="redesign-title">어떻게 바꾸면 좋을까요?</h1><p>시험 조건을 먼저 보고 새 부품을 골라요.</p></div></div>
      <aside className="promise-box" aria-label="시험 약속">
        <div><strong>시험 약속</strong><span>각 시험에서 원래 도구와 바꾼 도구를 같은 조건으로 비교해요.</span></div>
        <ul>{scenario.tests.map((test) => <li key={test.id}>🧪 <b>{test.label}</b><span>{test.instruction}</span></li>)}</ul>
        <p>📏 <b>장소 제약:</b> {scenario.constraints[0]}</p>
        <label><input type="checkbox" checked={promiseChecked} onChange={(event) => onCheck(event.target.checked)} /> 시험 약속을 살펴봤어요</label>
      </aside>
      <div className="redesign-layout">
        <PartPalette scenarioId={scenario.id} problemId={problemId} parts={toolParts} selectedPartId={selectedPartId} onSelect={onPart} />
        <div className="sticky-preview"><h2>모습 확인</h2><ToolPreview toolId={scenario.id} partId={selectedPartId ?? undefined} compare /><button type="button" className="primary-button full" disabled={!selectedPartId || !promiseChecked} onClick={onTest}>이 부품으로 시험하기 →</button></div>
      </div>
    </section>
  );
}
