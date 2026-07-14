import type { PartOption } from '../domain/types';

export const parts: PartOption[] = [
  { id: 'hex-cap', toolId: 'glue-cap', axis: 'shape', shortLabel: '육각 뚜껑', ariaLabel: '평평한 면이 있는 육각 뚜껑', effect: '평평한 면이 굴러감을 막고 모서리를 잡기 쉽게 해요.', changePhrase: '둥근 뚜껑을 육각 뚜껑으로', testIntro: '풀뚜껑을 육각 뚜껑으로 바꿨어요.' },
  { id: 'small-wing', toolId: 'glue-cap', axis: 'function', shortLabel: '작은 잡기 날개', ariaLabel: '손가락을 거는 작은 날개', effect: '손가락을 걸어 열고 굴러가는 것도 막아요.', changePhrase: '뚜껑을 작은 잡기 날개가 있는 모양으로', testIntro: '풀뚜껑을 작은 잡기 날개가 있는 모양으로 바꿨어요.' },
  { id: 'grip-ridges', toolId: 'glue-cap', axis: 'surface-material', shortLabel: '오돌토돌 미끄럼 방지', ariaLabel: '오돌토돌한 미끄럼 방지 표면', effect: '손에서 덜 미끄러워 한 손으로 잡기 쉬워요.', changePhrase: '매끈한 표면을 오돌토돌한 표면으로', testIntro: '풀뚜껑의 매끈한 표면을 오돌토돌하게 바꿨어요.' },
  { id: 'large-wing', toolId: 'glue-cap', axis: 'function', shortLabel: '아주 큰 잡기 날개', ariaLabel: '필통보다 클 수 있는 아주 큰 날개', effect: '잡기는 쉽지만 필통에 걸릴 수 있어요.', changePhrase: '뚜껑을 아주 큰 잡기 날개가 있는 모양으로', testIntro: '풀뚜껑을 아주 큰 잡기 날개가 있는 모양으로 바꿨어요.' },
  { id: 'large-loop', toolId: 'bag-zipper', axis: 'shape', shortLabel: '넓은 고리', ariaLabel: '손가락을 넣는 넓은 고리', effect: '맨손과 장갑으로 고리를 잡기 쉬워요.', changePhrase: '작은 손잡이를 넓은 고리로', testIntro: '가방 지퍼에 넓은 고리를 달았어요.' },
  { id: 'textured-tab', toolId: 'bag-zipper', axis: 'surface-material', shortLabel: '말랑한 미끄럼 방지 손잡이', ariaLabel: '말랑하고 오돌토돌한 손잡이', effect: '눌러 잡기 쉽고 장갑에서도 덜 미끄러워요.', changePhrase: '금속 손잡이를 말랑한 미끄럼 방지 손잡이로', testIntro: '가방 지퍼에 말랑한 미끄럼 방지 손잡이를 달았어요.' },
  { id: 'short-ribbon', toolId: 'bag-zipper', axis: 'function', shortLabel: '짧은 천 끈', ariaLabel: '손 전체로 잡는 짧은 천 끈', effect: '손 전체로 잡아당길 수 있어요.', changePhrase: '작은 손잡이를 짧은 천 끈으로', testIntro: '가방 지퍼에 짧은 천 끈을 달았어요.' },
  { id: 'extra-long-ribbon', toolId: 'bag-zipper', axis: 'function', shortLabel: '아주 긴 천 끈', ariaLabel: '주변에 걸릴 수 있는 아주 긴 천 끈', effect: '잡기는 쉽지만 다른 물건에 걸릴 수 있어요.', changePhrase: '작은 손잡이를 아주 긴 천 끈으로', testIntro: '가방 지퍼에 아주 긴 천 끈을 달았어요.' },
  { id: 'wide-base', toolId: 'pencil-cup', axis: 'shape', shortLabel: '넓은 받침', ariaLabel: '조금 더 넓은 받침', effect: '버틸 수 있는 바닥 면을 넓혀요.', changePhrase: '좁은 바닥을 넓은 받침으로', testIntro: '연필꽂이 바닥에 넓은 받침을 더했어요.' },
  { id: 'weighted-base', toolId: 'pencil-cup', axis: 'function', shortLabel: '아래쪽 무게추', ariaLabel: '무게 중심을 낮추는 아래쪽 무게추', effect: '무게 중심을 낮춰 안정적으로 서게 해요.', changePhrase: '가벼운 바닥을 아래쪽 무게추가 있는 바닥으로', testIntro: '연필꽂이 아래쪽에 무게추를 더했어요.' },
  { id: 'non-slip-pad', toolId: 'pencil-cup', axis: 'surface-material', shortLabel: '미끄럼 방지 깔개', ariaLabel: '바닥의 미끄럼 방지 깔개', effect: '작은 흔들림에서 밀리지 않게 해요.', changePhrase: '매끈한 바닥을 미끄럼 방지 깔개로', testIntro: '연필꽂이 바닥에 미끄럼 방지 깔개를 붙였어요.' },
  { id: 'extra-wide-base', toolId: 'pencil-cup', axis: 'shape', shortLabel: '아주 넓은 받침', ariaLabel: '책 놓을 자리를 줄일 수 있는 아주 넓은 받침', effect: '잘 넘어지지 않지만 책상 자리를 많이 써요.', changePhrase: '좁은 바닥을 아주 넓은 받침으로', testIntro: '연필꽂이 바닥에 아주 넓은 받침을 더했어요.' },
];
