import type { HotspotId, ToolScenario } from '../domain/types';
import { ToolPreview } from './ToolPreview';

interface Props {
  scenario: ToolScenario;
  hotspotId: HotspotId | null;
  onHotspot: (id: HotspotId) => void;
  onProblem: (id: string) => void;
}

export function ObservationScreen({ scenario, hotspotId, onHotspot, onProblem }: Props) {
  return (
    <section className="screen" data-od-id="observation" aria-labelledby="observe-title">
      <div className="screen-heading"><span className="question-number">02</span><div><h1 id="observe-title">어느 부분이 불편한가요?</h1><p>{scenario.useScene}</p></div></div>
      <div className="observe-layout">
        <div className="scene-board"><ToolPreview toolId={scenario.id} /><p>🔍 도구의 어느 부분이 불편한지 자세히 살펴보세요.</p></div>
        <div className="evidence-panel">
          <h2>불편한 부분을 눌러 보세요</h2>
          <div className="choice-stack">{scenario.problems.map((problem) => (
            <button key={problem.hotspotId} type="button" className={`choice-card compact ${hotspotId === problem.hotspotId ? 'selected' : ''}`} aria-pressed={hotspotId === problem.hotspotId} onClick={() => onHotspot(problem.hotspotId)}>
              <strong>{problem.title}</strong><span>{problem.evidencePhrase}</span>{hotspotId === problem.hotspotId && <em>✓ 선택됨</em>}
            </button>
          ))}</div>
          {hotspotId && <div className="evidence-sentence">{scenario.problems.filter((problem) => problem.hotspotId === hotspotId).map((problem) => <div key={problem.id}><p><b>누가:</b> {problem.whoPhrase}</p><p><b>언제:</b> {problem.whenPhrase}</p><p><b>무슨 일이:</b> {problem.evidencePhrase}</p><button type="button" className="primary-button" onClick={() => onProblem(problem.id)}>이 불편을 바꿔 보기 →</button></div>)}</div>}
        </div>
      </div>
    </section>
  );
}
