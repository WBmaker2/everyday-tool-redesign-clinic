import type { PartId } from '../../domain/types';

export function PencilCupSvg({ partId }: { partId?: PartId }) {
  const accent = '#2F6FEB';
  return (
    <svg viewBox="0 0 320 220" role="img" aria-label={partId ? '새 받침을 붙인 연필꽂이' : '바닥이 좁은 원래 연필꽂이'}>
      <path d="M30 192h260" stroke="#C8CDD3" strokeWidth="4" strokeLinecap="round" />
      <path d="M125 65h70l-8 120h-54z" fill="#E89A78" stroke="#5A5145" strokeWidth="4" />
      <path d="M140 70l-8-58m28 58V8m22 64l18-54" stroke="#E2B94B" strokeWidth="8" strokeLinecap="round" />
      {partId === 'wide-base' && <path d="M102 178h116l12 14H90z" fill={accent} stroke="#174EA6" strokeWidth="4" />}
      {partId === 'extra-wide-base' && <path d="M55 176h210l24 16H31z" fill={accent} stroke="#174EA6" strokeWidth="4" />}
      {partId === 'weighted-base' && <path d="M115 165h90v27h-90z" fill={accent} stroke="#174EA6" strokeWidth="4" />}
      {partId === 'non-slip-pad' && <path d="M116 185h88" stroke={accent} strokeWidth="12" strokeLinecap="round" strokeDasharray="8 6" />}
    </svg>
  );
}
