import type { HotspotId, ToolScenario } from '../domain/types';
import { ScreenBackButton } from './ScreenBackButton';
import { ToolPreview } from './ToolPreview';

interface Props {
  scenario: ToolScenario;
  hotspotId: HotspotId | null;
  onBack: () => void;
  onHotspot: (id: HotspotId) => void;
  onProblem: (id: string) => void;
}

export function ObservationScreen({ scenario, hotspotId, onBack, onHotspot, onProblem }: Props) {
  return (
    <section className="screen" data-od-id="observation" aria-labelledby="observe-title">
      <ScreenBackButton onBack={onBack} label="도구 목록으로" />
      <div className="screen-heading"><span className="question-number">02</span><div><h1 id="observe-title">어느 부분이 불편한가요?</h1><p>{scenario.useScene}</p></div></div>
      <div className="observe-layout">
        <div className="scene-board"><ToolPreview toolId={scenario.id} /><p>🔍 도구의 어느 부분이 불편한지 자세히 살펴보세요.</p></div>
        <div className="evidence-panel">
          <h2>아래에서 불편한 점을 하나 골라요</h2>
          <p className="choice-instruction">두 가지 중 1개를 선택해요.</p>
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
