import type { PartId } from '../../domain/types';

export function GlueCapSvg({ partId }: { partId?: PartId }) {
  const accent = '#2F6FEB';
  return (
    <svg viewBox="0 0 320 220" role="img" aria-label={partId ? '새 부품을 붙인 풀뚜껑' : '둥글고 매끈한 원래 풀뚜껑'}>
      <path d="M32 186h256" stroke="#C8CDD3" strokeWidth="4" strokeLinecap="round" />
      <rect x="126" y="90" width="68" height="96" rx="12" fill="#F6C85F" stroke="#5A5145" strokeWidth="4" />
      <rect x="118" y="72" width="84" height="32" rx="16" fill="#E6E9ED" stroke="#5A5145" strokeWidth="4" />
      {partId === 'hex-cap' && <path d="M122 77l12-14h52l12 14-8 28h-60z" fill={accent} stroke="#174EA6" strokeWidth="4" />}
      {partId === 'small-wing' && <path d="M118 80h-20l-10 14 10 10h20m84-24h20l10 14-10 10h-20" fill={accent} stroke="#174EA6" strokeWidth="4" />}
      {partId === 'large-wing' && <path d="M118 72H62L34 94l28 20h56m84-42h56l28 22-28 20h-56" fill={accent} stroke="#174EA6" strokeWidth="4" />}
      {partId === 'grip-ridges' && [128,140,152,164,176,188].map((x) => <path key={x} d={`M${x} 78v20`} stroke={accent} strokeWidth="5" strokeLinecap="round" />)}
    </svg>
  );
}
