import { getRelevanceHint } from '../domain/compatibility';
import type { PartOption, PartId, ToolId } from '../domain/types';

const axisLabels = { shape: '모양', function: '기능', 'surface-material': '재료·표면' } as const;

interface Props {
  scenarioId: ToolId;
  problemId: string;
  parts: PartOption[];
  selectedPartId: PartId | null;
  onSelect: (id: PartId) => void;
}

export function PartPalette({ scenarioId, problemId, parts, selectedPartId, onSelect }: Props) {
  return (
    <div className="part-palette">
      <h2>새 부품을 하나 골라요</h2>
      <div className="choice-grid two">{parts.map((part) => {
        const selected = selectedPartId === part.id;
        const hint = getRelevanceHint(scenarioId, problemId, part.id);
        return (
          <button key={part.id} type="button" className={`choice-card part-card ${selected ? 'selected' : ''}`} aria-label={part.ariaLabel} aria-pressed={selected} onClick={() => onSelect(part.id)}>
            <small>{axisLabels[part.axis]}</small><strong>{part.shortLabel}</strong><span>{part.effect}</span>
            {hint && <i>💡 {hint}</i>}{selected && <em>✓ 선택됨</em>}
          </button>
        );
      })}</div>
    </div>
  );
}
