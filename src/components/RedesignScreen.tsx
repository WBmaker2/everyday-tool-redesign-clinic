import { useRef, useState } from 'react';
import { parts } from '../data/parts';
import type { PartId, ToolScenario } from '../domain/types';
import { PartPalette } from './PartPalette';
import { ScreenBackButton } from './ScreenBackButton';
import { ToolPreview } from './ToolPreview';

interface Props {
  scenario: ToolScenario;
  problemId: string;
  selectedPartId: PartId | null;
  promiseChecked: boolean;
  onBack: () => void;
  onCheck: (checked: boolean) => void;
  onPart: (id: PartId) => void;
  onTest: () => void;
}

export function RedesignScreen({ scenario, problemId, selectedPartId, promiseChecked, onBack, onCheck, onPart, onTest }: Props) {
  const toolParts = parts.filter((part) => part.toolId === scenario.id);
  const promiseInputRef = useRef<HTMLInputElement>(null);
  const [gateMessage, setGateMessage] = useState('');
  const handleTest = () => {
    if (!selectedPartId) {
      setGateMessage('먼저 새 부품을 하나 골라요.');
      document.querySelector<HTMLElement>('.part-card')?.focus();
      return;
    }
    if (!promiseChecked) {
      setGateMessage('시험할 때 지킬 점을 읽고 확인해 주세요.');
      promiseInputRef.current?.focus();
      if (typeof promiseInputRef.current?.scrollIntoView === 'function') promiseInputRef.current.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }
    setGateMessage('');
    onTest();
  };
  return (
    <section className="screen" data-od-id="redesign" aria-labelledby="redesign-title">
      <ScreenBackButton onBack={onBack} label="불편한 점 다시 고르기" />
      <div className="screen-heading"><span className="question-number">03</span><div><h1 id="redesign-title">어떻게 바꾸면 좋을까요?</h1><p>시험 조건을 먼저 보고 새 부품을 골라요.</p></div></div>
      <aside className="promise-box" aria-label="시험할 때 지킬 점">
        <div><strong>시험할 때 지킬 점</strong><span>각 시험에서 원래 도구와 바꾼 도구를 같은 조건으로 비교해요.</span></div>
        <ul>{scenario.tests.map((test) => <li key={test.id}>🧪 <b>{test.label}</b><span>{test.instruction}</span></li>)}</ul>
        <p>📏 <b>꼭 확인할 점:</b> {scenario.constraints[0]}</p>
        <label><input ref={promiseInputRef} type="checkbox" checked={promiseChecked} onChange={(event) => { onCheck(event.target.checked); setGateMessage(''); }} /> 시험할 때 지킬 점을 살펴봤어요</label>
      </aside>
      <div className="redesign-layout">
        <PartPalette scenarioId={scenario.id} problemId={problemId} parts={toolParts} selectedPartId={selectedPartId} onSelect={(partId) => { onPart(partId); setGateMessage(''); }} />
        <div className="sticky-preview"><h2>모습 확인</h2><ToolPreview toolId={scenario.id} partId={selectedPartId ?? undefined} compare /><p id="test-readiness" className={`readiness-message ${gateMessage ? 'needs-action' : ''}`} role="status">{gateMessage || (!selectedPartId ? '1. 새 부품을 하나 골라요.' : !promiseChecked ? '2. 시험할 때 지킬 점을 확인해요.' : '준비됐어요. 이제 시험할 수 있어요.')}</p><button type="button" className="primary-button full" aria-describedby="test-readiness" onClick={handleTest}>이 부품으로 시험하기 →</button></div>
      </div>
    </section>
  );
}
