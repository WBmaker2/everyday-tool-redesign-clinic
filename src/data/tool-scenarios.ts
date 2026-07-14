import type { ToolScenario } from '../domain/types';

export const toolScenarios: ToolScenario[] = [
  {
    id: 'glue-cap', title: '굴러가는 풀뚜껑', emoji: '🧴',
    useScene: '약간 기울어진 책상에서 한 손으로 종이를 잡고 풀을 써요.',
    fictionalUserNeed: '한 손으로도 뚜껑을 놓치지 않고 열고 싶어요.',
    constraints: ['너무 큰 부품은 필통에 들어가기 어려워요.'],
    problems: [
      { id: 'cap-rolls', hotspotId: 'cap-shape', primaryTestId: 'tilted-desk', title: '뚜껑이 굴러가요', whoPhrase: '종이를 한 손으로 잡고 있는 사람', whenPhrase: '기울어진 책상에서 풀을 쓸 때', evidencePhrase: '둥근 뚜껑이 굴러가 책상 아래로 떨어져요.', prescriptionProblemPhrase: '뚜껑이 굴러가서' },
      { id: 'cap-slips', hotspotId: 'cap-surface', primaryTestId: 'one-hand-open', title: '뚜껑을 잡기 어려워요', whoPhrase: '한 손으로 종이를 잡고 있는 사람', whenPhrase: '풀뚜껑을 열 때', evidencePhrase: '작고 매끈한 표면이 손에서 미끄러져요.', prescriptionProblemPhrase: '매끈한 뚜껑을 잡기 어려워서' },
    ],
    tests: [
      { id: 'tilted-desk', label: '기울어진 책상 시험', instruction: '뚜껑을 놓았을 때 멈추는지 봐요.', baselineObservationId: 'base-cap-roll', baselineResult: '원래 뚜껑은 기울어진 책상에서 굴러가요.', constraintIds: ['필통 공간'] },
      { id: 'one-hand-open', label: '한 손 열기 시험', instruction: '종이를 잡은 채 쉽게 열 수 있는지 봐요.', baselineObservationId: 'base-cap-open', baselineResult: '원래 뚜껑은 종이를 잡은 채 한 손으로 열기 어려워요.', constraintIds: ['필통 공간'] },
    ],
  },
  {
    id: 'bag-zipper', title: '잡기 힘든 가방 지퍼', emoji: '🎒',
    useScene: '작은 손을 가진 사람이나 장갑을 낀 사람이 운동장에서 가방을 열려고 해요.',
    fictionalUserNeed: '맨손이나 장갑을 낀 손으로 쉽게 잡고 싶어요.',
    constraints: ['너무 긴 손잡이는 주변 물건에 걸릴 수 있어요.'],
    problems: [
      { id: 'zip-small', hotspotId: 'zipper-pull-size', primaryTestId: 'bare-hand-grip', title: '손잡이가 너무 작아요', whoPhrase: '작은 손으로 가방을 여는 사람', whenPhrase: '지퍼 손잡이를 잡을 때', evidencePhrase: '손잡이가 작아 손가락으로 잡기 어려워요.', prescriptionProblemPhrase: '지퍼 손잡이가 너무 작아서' },
      { id: 'zip-slips', hotspotId: 'zipper-pull-surface', primaryTestId: 'glove-grip', title: '장갑에서 미끄러져요', whoPhrase: '장갑을 낀 사람', whenPhrase: '운동장에서 가방을 열 때', evidencePhrase: '매끈한 금속 손잡이가 장갑에서 미끄러져요.', prescriptionProblemPhrase: '지퍼 손잡이가 장갑에서 미끄러져서' },
    ],
    tests: [
      { id: 'bare-hand-grip', label: '맨손 잡기 시험', instruction: '작은 손으로 쉽게 잡는지 봐요.', baselineObservationId: 'base-zip-bare', baselineResult: '원래 손잡이는 작은 손으로 잡기 어려워요.', constraintIds: ['걸림'] },
      { id: 'glove-grip', label: '장갑 잡기 시험', instruction: '장갑을 끼고도 당길 수 있는지 봐요.', baselineObservationId: 'base-zip-glove', baselineResult: '원래 손잡이는 장갑에서 미끄러져 당기기 어려워요.', constraintIds: ['걸림'] },
    ],
  },
  {
    id: 'pencil-cup', title: '넘어지는 연필꽂이', emoji: '✏️',
    useScene: '좁은 책상에서 긴 연필을 꺼내거나 옆의 책을 움직일 때 연필꽂이가 흔들려요.',
    fictionalUserNeed: '연필을 꺼내거나 책상이 흔들려도 서 있으면 좋겠어요.',
    constraints: ['바닥이 너무 넓으면 책 놓을 자리가 줄어요.'],
    problems: [
      { id: 'cup-tilts', hotspotId: 'cup-base-balance', primaryTestId: 'long-pencil-removal', title: '연필을 빼면 기울어요', whoPhrase: '좁은 책상에서 공부하는 사람', whenPhrase: '긴 연필 하나를 꺼낼 때', evidencePhrase: '연필꽂이가 한쪽으로 기울다가 넘어져요.', prescriptionProblemPhrase: '긴 연필을 빼면 연필꽂이가 기울어서' },
      { id: 'cup-slides', hotspotId: 'cup-base-grip', primaryTestId: 'desk-bump', title: '흔들리면 미끄러져요', whoPhrase: '책상에서 공부하는 사람', whenPhrase: '옆의 책을 움직여 책상이 흔들릴 때', evidencePhrase: '연필꽂이가 미끄러지거나 넘어져요.', prescriptionProblemPhrase: '책상이 흔들리면 연필꽂이가 미끄러져서' },
    ],
    tests: [
      { id: 'long-pencil-removal', label: '긴 연필 꺼내기 시험', instruction: '한쪽 연필을 빼도 서 있는지 봐요.', baselineObservationId: 'base-cup-pencil', baselineResult: '원래 연필꽂이는 긴 연필을 빼면 한쪽으로 기울어요.', constraintIds: ['책상 공간'] },
      { id: 'desk-bump', label: '책상 살짝 흔들기 시험', instruction: '작은 흔들림에도 자리를 지키는지 봐요.', baselineObservationId: 'base-cup-bump', baselineResult: '원래 연필꽂이는 책상이 흔들리면 미끄러지거나 넘어져요.', constraintIds: ['책상 공간'] },
    ],
  },
];
