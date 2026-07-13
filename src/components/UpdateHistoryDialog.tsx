import { useEffect, useRef } from 'react';
import { changelog } from '../data/changelog';

export function UpdateHistoryDialog({ open, onClose }: { open: boolean; onClose: () => void }) {
  const closeRef = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!open) return;
    closeRef.current?.focus();
    const closeOnEscape = (event: KeyboardEvent) => { if (event.key === 'Escape') onClose(); };
    window.addEventListener('keydown', closeOnEscape);
    return () => window.removeEventListener('keydown', closeOnEscape);
  }, [open, onClose]);
  if (!open) return null;
  return (
    <div className="dialog-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}>
      <section className="dialog" role="dialog" aria-modal="true" aria-labelledby="history-title" onKeyDown={(event) => { if (event.key === 'Tab') { event.preventDefault(); closeRef.current?.focus(); } }}>
        <div className="dialog-heading"><h2 id="history-title">업데이트 내역</h2><button ref={closeRef} type="button" className="icon-button" onClick={onClose} aria-label="업데이트 내역 닫기">×</button></div>
        <ul className="change-list">{changelog.map((item) => <li key={item.date}><time>{item.date}</time><strong>{item.title}</strong><p>{item.detail}</p></li>)}</ul>
      </section>
    </div>
  );
}
