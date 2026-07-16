import type { Feedback } from '../domain/types';

export const feedback: Feedback[] = [
  { id: 'glue-tilted-solved', effect: '바꾼 뚜껑은 기울어진 책상에서도 굴러가지 않고 멈춰요.', remaining: '필통 안에 들어가는 크기인지 확인해 보세요.' },
  { id: 'glue-tilted-improved', effect: '바꾼 표면 덕분에 뚜껑이 굴러가는 속도는 조금 줄었어요.', remaining: '둥근 모양이라 완전히 멈추지는 않아요.' },
  { id: 'glue-one-hand-solved', effect: '종이를 잡은 채로도 뚜껑을 한 손으로 더 쉽게 열 수 있어요.', remaining: '필통 안에 들어가는 크기인지 확인해 보세요.' },
  { id: 'glue-one-hand-tradeoff', effect: '손가락을 걸어 한 손으로 열기는 쉬워졌어요.', remaining: '날개가 너무 커서 필통에 들어가기 어려워요.' },
  { id: 'zipper-bare-solved', effect: '맨손으로 작은 손잡이를 더 쉽게 잡을 수 있어요.', remaining: '장갑을 낀 조건에서도 확인해 보세요.', followUpTestId: 'glove-grip' },
  { id: 'zipper-glove-solved', effect: '장갑을 낀 상태에서도 손잡이가 덜 미끄러워요.', remaining: '손잡이가 주변 물건에 걸리지 않는지 확인해 보세요.' },
  { id: 'zipper-glove-improved', effect: '장갑을 낀 손으로 손잡이를 잡기는 조금 쉬워졌어요.', remaining: '손 전체로 당길 때 끈이 접히지 않는지 확인해 보세요.' },
  { id: 'zipper-glove-tradeoff', effect: '장갑을 낀 손으로 긴 끈을 잡기는 쉬워졌어요.', remaining: '끈이 너무 길어 다른 물건에 걸릴 수 있어요.' },
  { id: 'cup-pencil-solved', effect: '긴 연필 하나를 빼도 연필꽂이가 기울지 않고 서 있어요.', remaining: '책상 공간을 너무 많이 차지하지 않는지 확인해 보세요.' },
  { id: 'cup-pencil-improved', effect: '긴 연필을 빼도 연필꽂이가 전보다 덜 기울어요.', remaining: '바닥 폭은 그대로라 넘어질 가능성이 남아 있어요.' },
  { id: 'cup-bump-solved', effect: '책상을 살짝 흔들어도 연필꽂이가 자리를 지켜요.', remaining: '책 놓을 공간이 충분한지 확인해 보세요.' },
  { id: 'cup-bump-tradeoff', effect: '책상을 흔들어도 연필꽂이가 잘 넘어지지 않아요.', remaining: '받침이 너무 넓어 책 놓을 자리가 줄어요.' },
];
