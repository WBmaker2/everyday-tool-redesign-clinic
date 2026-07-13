import { toolScenarios } from '../data/tool-scenarios';
import type { ToolId } from '../domain/types';
import { ToolPreview } from './ToolPreview';

export function ToolPicker({ onSelect }: { onSelect: (id: ToolId) => void }) {
  return (
    <section className="screen" data-od-id="tool-picker" aria-labelledby="tool-title">
      <div className="screen-heading"><span className="question-number">01</span><div><h1 id="tool-title">어떤 도구를 접수할까요?</h1><p>불편한 사용 장면을 하나 골라 살펴봐요.</p></div></div>
      <div className="choice-grid three">{toolScenarios.map((scenario) => (
        <button key={scenario.id} className="choice-card tool-card" type="button" onClick={() => onSelect(scenario.id)}>
          <ToolPreview toolId={scenario.id} /><strong>{scenario.title}</strong><span>{scenario.useScene}</span><em>이 도구 살펴보기 →</em>
        </button>
      ))}</div>
    </section>
  );
}
