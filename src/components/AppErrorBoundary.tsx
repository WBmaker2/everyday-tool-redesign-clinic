import { Component, type ErrorInfo, type ReactNode } from 'react';

export class AppErrorBoundary extends Component<{ children: ReactNode }, { error: boolean }> {
  state = { error: false };
  static getDerivedStateFromError() { return { error: true }; }
  componentDidCatch(error: Error, info: ErrorInfo) { console.error(error, info); }
  render() {
    if (this.state.error) return <main className="error-screen"><h1>도구 기록판을 다시 열어 주세요.</h1><p>새로고침하면 처음부터 다시 시작할 수 있어요.</p></main>;
    return this.props.children;
  }
}
