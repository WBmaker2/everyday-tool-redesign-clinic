import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import App from '../../src/App';
import { StepProgress } from '../../src/components/StepProgress';

async function reachZipperTests() {
  const user = userEvent.setup();
  render(<App />);
  await user.click(screen.getByRole('button', { name: /도구 고르기/ }));
  await user.click(screen.getByRole('button', { name: /잡기 힘든 가방 지퍼/ }));
  await user.click(screen.getByRole('button', { name: /손잡이가 너무 작아요/ }));
  await user.click(screen.getByRole('button', { name: /이 불편을 바꿔 보기/ }));
  await user.click(screen.getByRole('checkbox', { name: /시험할 때 지킬 점/ }));
  await user.click(screen.getByRole('button', { name: /말랑하고 오돌토돌한 손잡이/ }));
  await user.click(screen.getByRole('button', { name: /이 부품으로 시험하기/ }));
  return user;
}

describe('context copy', () => {
  it('separates the original result from the redesigned prediction', async () => {
    const user = await reachZipperTests();
    expect(screen.getByText(/가방 지퍼에 말랑한 미끄럼 방지 손잡이를 달았어요/)).toBeVisible();
    expect(screen.getAllByText('바꾸기 전 결과:')).toHaveLength(2);
    expect(screen.getAllByRole('button', { name: '화면 속 결과 확인하기' })).toHaveLength(2);

    await user.click(screen.getAllByRole('button', { name: '불편이 줄어요' })[0]);
    await user.click(screen.getAllByRole('button', { name: '화면 속 결과 확인하기' })[0]);
    expect(screen.getByText('바꾼 후 불편이 줄었어요')).toBeVisible();
    expect(screen.getByText('맨손으로 작은 손잡이를 더 쉽게 잡을 수 있어요.')).toBeVisible();
  });

  it('states what same conditions means before testing', async () => {
    const user = userEvent.setup();
    render(<App />);
    await user.click(screen.getByRole('button', { name: /도구 고르기/ }));
    await user.click(screen.getByRole('button', { name: /굴러가는 풀뚜껑/ }));
    await user.click(screen.getByRole('button', { name: /뚜껑이 굴러가요/ }));
    await user.click(screen.getByRole('button', { name: /이 불편을 바꿔 보기/ }));
    expect(screen.getByText('각 시험에서 원래 도구와 바꾼 도구를 같은 조건으로 비교해요.')).toBeVisible();
    expect(screen.getByText(/꼭 확인할 점:/)).toBeVisible();
  });

  it('moves to the explanation step while reviewing completed tests', () => {
    render(<StepProgress stage="revise" />);
    expect(screen.getByText('설명하기').closest('li')).toHaveAttribute('aria-current', 'step');
  });
});
