export function StartScreen({ onStart }: { onStart: () => void }) {
  return (
    <section className="screen start-screen" data-od-id="start-screen" aria-labelledby="start-title">
      <div className="start-copy">
        <h1 id="start-title">불편한 생활도구를<br />더 편하게 바꿔 볼까요?</h1>
        <p className="lead">도구의 모양과 기능을 살펴보고, 새 부품으로 바꾼 뒤 같은 조건으로 시험해요.</p>
        <div className="guide-note"><strong>선생님이나 읽기 가능한 짝과 함께해요.</strong><span>15~20분 동안 도구 하나를 천천히 살펴봐요.</span></div>
        <button className="primary-button" type="button" onClick={onStart}>도구 접수하기 <span aria-hidden="true">→</span></button>
      </div>
      <div className="workbench-illustration" aria-label="돋보기로 생활도구를 살펴보는 작업대 그림">
        <span className="big-tool">🧴</span><span className="magnifier" aria-hidden="true">⌕</span><span className="small-tool">✏️</span>
      </div>
    </section>
  );
}
