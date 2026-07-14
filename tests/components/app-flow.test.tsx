import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import App from '../../src/App';

describe('student app flow', () => {
  it('shows the title and thought-experiment guidance', () => { render(<App />); expect(screen.getByRole('heading', { name: /불편한 생활도구/ })).toBeVisible(); expect(screen.getByText(/15~20분/)).toBeVisible(); });
  it('opens and closes update history', async () => { const user = userEvent.setup(); render(<App />); await user.click(screen.getByRole('button', { name: '업데이트 내역' })); expect(screen.getByRole('dialog')).toBeVisible(); await user.keyboard('{Escape}'); expect(screen.queryByRole('dialog')).not.toBeInTheDocument(); });
  it('offers three tools after intake', async () => { const user = userEvent.setup(); render(<App />); await user.click(screen.getByRole('button', { name: /도구 접수하기/ })); expect(screen.getAllByRole('button', { name: /이 도구 살펴보기/ })).toHaveLength(3); });
  it('connects observation evidence', async () => { const user = userEvent.setup(); render(<App />); await user.click(screen.getByRole('button', { name: /도구 접수하기/ })); await user.click(screen.getByRole('button', { name: /굴러가는 풀뚜껑/ })); await user.click(screen.getByRole('button', { name: /뚜껑이 굴러가요/ })); expect(screen.getByText(/종이를 한 손으로 잡고 있는 사람/)).toBeVisible(); });
  it('keeps the test button disabled until promise and part are chosen', async () => { const user = userEvent.setup(); render(<App />); await user.click(screen.getByRole('button', { name: /도구 접수하기/ })); await user.click(screen.getByRole('button', { name: /굴러가는 풀뚜껑/ })); await user.click(screen.getByRole('button', { name: /뚜껑이 굴러가요/ })); await user.click(screen.getByRole('button', { name: /이 불편을 바꿔 보기/ })); expect(screen.getByRole('button', { name: /이 부품으로 시험하기/ })).toBeDisabled(); });
});
