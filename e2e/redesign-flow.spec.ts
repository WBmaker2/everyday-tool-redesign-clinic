import { expect, test, type Page } from '@playwright/test';

const tools = {
  glue: { tool: /굴러가는 풀뚜껑/, problem: /뚜껑이 굴러가요/, part: /평평한 면이 있는 육각 뚜껑/ },
  zipper: { tool: /잡기 힘든 가방 지퍼/, problem: /손잡이가 너무 작아요/, part: /손가락을 넣는 넓은 고리/ },
  cup: { tool: /넘어지는 연필꽂이/, problem: /연필을 빼면 기울어요/, part: /무게 중심을 낮추는 아래쪽 무게추/ },
};

async function reachRedesign(page: Page, entry = tools.glue) {
  await page.goto('./');
  await page.getByRole('button', { name: /도구 고르기/ }).click();
  await page.getByRole('button', { name: entry.tool }).click();
  await page.getByRole('button', { name: entry.problem }).click();
  await page.getByRole('button', { name: /이 불편을 바꿔 보기/ }).click();
}

async function finishAttempt(page: Page, part: RegExp) {
  await page.getByRole('checkbox', { name: /시험할 때 지킬 점/ }).check();
  await page.getByRole('button', { name: part }).click();
  await page.getByRole('button', { name: /이 부품으로 시험하기/ }).click();
  await page.getByRole('button', { name: '불편이 줄어요' }).first().click();
  await page.getByRole('button', { name: /화면 속 결과 확인하기/ }).first().click();
  await page.getByRole('button', { name: '불편이 줄어요' }).first().click();
  await page.getByRole('button', { name: /화면 속 결과 확인하기/ }).first().click();
  await page.getByRole('button', { name: /두 시험 결과 살펴보기/ }).click();
}

test('풀뚜껑의 근거와 제약을 보고 처방전을 완성한다', async ({ page }) => {
  await reachRedesign(page);
  await expect(page.getByText(/필통에 들어가기 어려워요/)).toBeVisible();
  await finishAttempt(page, tools.glue.part);
  await page.getByRole('button', { name: /이 결과 정리하기/ }).click();
  await expect(page.getByRole('heading', { name: '바꾼 내용 정리' })).toBeVisible();
});

test('아주 긴 끈의 새 불편을 확인하고 넓은 고리로 수정한다', async ({ page }) => {
  await reachRedesign(page, tools.zipper);
  await finishAttempt(page, /주변에 걸릴 수 있는 아주 긴 천 끈/);
  await expect(page.getByText(/새 불편이 생겼어요/).first()).toBeVisible();
  await page.getByRole('button', { name: /다른 부품으로 고치기/ }).click();
  await page.getByRole('button', { name: tools.zipper.part }).click();
  await page.getByRole('button', { name: /이 부품으로 시험하기/ }).click();
  await page.getByRole('button', { name: '불편이 줄어요' }).first().click();
  await page.getByRole('button', { name: /화면 속 결과/ }).first().click();
  await page.getByRole('button', { name: '불편이 줄어요' }).first().click();
  await page.getByRole('button', { name: /화면 속 결과/ }).first().click();
  await page.getByRole('button', { name: /두 시험 결과/ }).click();
  await expect(page.getByRole('heading', { name: '바꾼 내용 정리' })).toBeVisible();
});

test('연필꽂이의 부분 개선과 무게추를 비교한다', async ({ page }) => {
  await reachRedesign(page, tools.cup);
  await finishAttempt(page, /바닥의 미끄럼 방지 깔개/);
  await expect(page.getByText(/조금 나아졌어요/).first()).toBeVisible();
  await page.getByRole('button', { name: /다른 부품/ }).click();
  await expect(page.getByRole('button', { name: tools.cup.part })).toBeVisible();
});

for (const [name, entry] of Object.entries(tools)) {
  test(`${name} 도구에서 안전한 해법으로 두 시험을 완료한다`, async ({ page }) => {
    await reachRedesign(page, entry);
    await finishAttempt(page, entry.part);
    await expect(page.getByRole('heading', { name: /좋은 결과예요|새 불편을 다시/ })).toBeVisible();
  });
}

test('키보드로 시작하고 첫 도구를 선택할 수 있다', async ({ page }) => {
  await page.goto('./');
  await page.keyboard.press('Tab');
  while (!(await page.getByRole('button', { name: /도구 고르기/ }).evaluate((node) => node === document.activeElement))) await page.keyboard.press('Tab');
  await page.keyboard.press('Enter');
  await expect(page.getByRole('heading', { name: /어떤 도구/ })).toBeVisible();
});

test('업데이트 내역은 Escape 뒤 호출 버튼으로 초점이 돌아온다', async ({ page }) => {
  await page.goto('./');
  const button = page.getByRole('button', { name: '업데이트 내역' });
  await button.click();
  await expect(page.getByRole('dialog')).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(button).toBeFocused();
});

test('320px와 200% 확대에서 가로 스크롤이 없다', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 568 });
  await page.goto('./');
  await page.evaluate(() => { document.documentElement.style.zoom = '2'; });
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
  expect(overflow).toBeLessThanOrEqual(1);
});

test('외부 출처 요청과 API 요청을 만들지 않는다', async ({ page }) => {
  const foreign: string[] = [];
  const expectedOrigin = `http://127.0.0.1:${process.env.PLAYWRIGHT_PORT ?? 4173}`;
  page.on('request', (request) => { const url = new URL(request.url()); if (url.origin !== expectedOrigin) foreign.push(request.url()); });
  await page.goto('./');
  await page.getByRole('button', { name: /도구 고르기/ }).click();
  expect(foreign).toEqual([]);
});

test('시작 화면에 활동 시간과 생각 실험 안내가 보인다', async ({ page }) => {
  await page.goto('./');
  await expect(page.getByText(/15~20분/)).toBeVisible();
  await expect(page.getByText(/화면 속 생각 실험/)).toBeVisible();
});

test('시험 카드가 바꾸기 전과 바꾼 후를 분리해 보여 준다', async ({ page }) => {
  await reachRedesign(page, tools.zipper);
  await page.getByRole('checkbox', { name: /시험할 때 지킬 점/ }).check();
  await page.getByRole('button', { name: /말랑하고 오돌토돌한 손잡이/ }).click();
  await page.getByRole('button', { name: /이 부품으로 시험하기/ }).click();
  await expect(page.getByText(/가방 지퍼에 말랑한 미끄럼 방지 손잡이를 달았어요/)).toBeVisible();
  await expect(page.getByText('바꾸기 전 결과:')).toHaveCount(2);
  await page.getByRole('button', { name: '불편이 줄어요' }).first().click();
  await page.getByRole('button', { name: /화면 속 결과/ }).first().click();
  await expect(page.getByText('바꾼 후 불편이 줄었어요')).toBeVisible();
});

test('시험 준비가 덜 되면 빠진 항목을 알려 주고 이전 단계로 돌아갈 수 있다', async ({ page }) => {
  await reachRedesign(page, tools.zipper);
  await page.getByRole('button', { name: /말랑하고 오돌토돌한 손잡이/ }).click();
  await page.getByRole('button', { name: /이 부품으로 시험하기/ }).click();
  await expect(page.getByText(/시험할 때 지킬 점을 읽고 확인/)).toBeVisible();
  await expect(page.getByRole('checkbox', { name: /시험할 때 지킬 점/ })).toBeFocused();
  await page.getByRole('button', { name: /불편한 점 다시 고르기/ }).click();
  await expect(page.getByRole('heading', { name: /어느 부분이 불편/ })).toBeVisible();
});

test('375px 모바일에서 예상하기부터 네 문장 정리까지 완주한다', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await reachRedesign(page, tools.zipper);
  await finishAttempt(page, tools.zipper.part);
  await expect(page.getByRole('heading', { name: /좋은 결과예요/ })).toBeVisible();
  await page.getByRole('button', { name: /이 결과 정리하기/ }).click();

  await expect(page.getByRole('heading', { name: '바꾼 내용 정리' })).toBeVisible();
  await expect(page.getByLabel('친구에게 설명할 네 문장').locator('p')).toHaveCount(4);

  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
  );
  expect(overflow).toBeLessThanOrEqual(1);

  const undersizedButtons = await page.locator('button:visible').evaluateAll((buttons) =>
    buttons
      .filter((button) => {
        const rect = button.getBoundingClientRect();
        return rect.width < 44 || rect.height < 44;
      })
      .map((button) => {
        const rect = button.getBoundingClientRect();
        return { text: button.textContent, width: rect.width, height: rect.height };
      }),
  );
  expect(undersizedButtons).toEqual([]);
});
