import type { Feedback } from '../domain/types';

export const feedback: Feedback[] = [
  { id: 'solved-stable', effect: '바꾼 부분이 도구를 더 안정되게 했어요.', remaining: '다른 조건에서도 살펴보세요.' },
  { id: 'solved-grip', effect: '바꾼 부분을 손으로 더 쉽게 잡을 수 있어요.', remaining: '크기와 주변 공간도 살펴보세요.' },
  { id: 'improved-shape', effect: '한 가지 불편은 조금 줄었어요.', remaining: '도구의 모양 때문에 남은 불편이 있어요.' },
  { id: 'improved-grip', effect: '잡기는 조금 쉬워졌어요.', remaining: '다른 시험에서는 도움이 더 필요해요.' },
  { id: 'tradeoff-space', effect: '도구가 더 안정되거나 잡기 쉬워졌어요.', remaining: '부품이 너무 커서 주변 공간을 많이 써요.' },
  { id: 'tradeoff-snag', effect: '손잡이를 잡기는 쉬워졌어요.', remaining: '끈이 너무 길어 다른 물건에 걸릴 수 있어요.' },
];
