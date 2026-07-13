import type { AppStage } from '../domain/types';
import { StepProgress } from './StepProgress';

export function AppHeader({ stage, onHistory }: { stage: AppStage; onHistory: () => void }) {
  return (
    <header className="app-header">
      <div className="header-row">
        <a className="brand" href="#main">생활도구 리디자인 클리닉</a>
        <button className="history-button" type="button" onClick={onHistory}>업데이트 내역</button>
      </div>
      <StepProgress stage={stage} />
    </header>
  );
}
