import type { PartId } from '../../domain/types';

export function BagZipperSvg({ partId }: { partId?: PartId }) {
  const accent = '#2F6FEB';
  return (
    <svg viewBox="0 0 320 220" role="img" aria-label={partId ? '새 손잡이를 단 가방 지퍼' : '작고 매끈한 원래 가방 지퍼'}>
      <path d="M45 180V80c0-28 23-50 50-50h130c28 0 50 22 50 50v100" fill="#7FA58A" stroke="#34443A" strokeWidth="5" />
      <path d="M70 86h180" stroke="#F4E7C2" strokeWidth="12" />
      <path d="M160 78v28" stroke="#5A5145" strokeWidth="8" strokeLinecap="round" />
      {!partId && <rect x="151" y="103" width="18" height="28" rx="7" fill="#BEC3C8" stroke="#5A5145" strokeWidth="3" />}
      {partId === 'large-loop' && <ellipse cx="160" cy="133" rx="28" ry="35" fill="none" stroke={accent} strokeWidth="10" />}
      {partId === 'textured-tab' && <path d="M138 105h44v54c0 9-7 16-16 16h-12c-9 0-16-7-16-16z" fill={accent} />}
      {partId === 'textured-tab' && [119,133,147].map((y) => <path key={y} d={`M146 ${y}h28`} stroke="#fff" strokeWidth="3" />)}
      {partId === 'short-ribbon' && <path d="M160 105q-30 38 0 66q30-28 0-66" fill="none" stroke={accent} strokeWidth="10" />}
      {partId === 'extra-long-ribbon' && <path d="M160 105q-70 50-20 104q38-22 70-4" fill="none" stroke={accent} strokeWidth="10" strokeLinecap="round" />}
    </svg>
  );
}
