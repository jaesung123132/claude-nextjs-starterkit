import { test, Page, ConsoleMessage } from '@playwright/test';
import * as fs from 'fs';

// 오류 수집을 위한 타입 정의
interface PageError {
  url: string;
  consoleErrors: string[];
  consoleWarnings: string[];
  networkErrors: string[];
  screenshotPath: string;
}

// 전역 오류 컬렉터
const allErrors: PageError[] = [];

/**
 * 페이지 방문 및 오류 수집 헬퍼 함수
 */
async function scanPage(
  page: Page,
  url: string,
  pageName: string,
  interactionFn?: (page: Page) => Promise<void>
): Promise<PageError> {
  const consoleErrors: string[] = [];
  const consoleWarnings: string[] = [];
  const networkErrors: string[] = [];

  // 콘솔 메시지 리스너
  page.on('console', (msg: ConsoleMessage) => {
    const type = msg.type();
    const text = msg.text();

    if (type === 'error') {
      consoleErrors.push(`[ERROR] ${text}`);
    } else if (type === 'warning') {
      consoleWarnings.push(`[WARNING] ${text}`);
    }
  });

  // 네트워크 에러 리스너
  page.on('response', async (response) => {
    const status = response.status();
    if (status >= 400) {
      networkErrors.push(
        `[${status}] ${response.request().method()} ${response.url()}`
      );
    }
  });

  // 페이지 크래시 리스너
  page.on('pageerror', (error) => {
    consoleErrors.push(`[PAGE ERROR] ${error.message}`);
  });

  // 페이지 방문
  console.log(`\n🔍 스캔 중: ${pageName} (${url})`);
  await page.goto(url, { waitUntil: 'networkidle' });

  // 페이지 로드 대기
  await page.waitForTimeout(2000);

  // 사용자 정의 인터랙션 실행
  if (interactionFn) {
    try {
      await interactionFn(page);
    } catch (error) {
      consoleErrors.push(`[INTERACTION ERROR] ${error}`);
    }
  }

  // 스크린샷 촬영
  const screenshotPath = `screenshots/${pageName}.png`;
  await page.screenshot({
    path: screenshotPath,
    fullPage: true
  });

  // 결과 출력
  console.log(`  콘솔 오류: ${consoleErrors.length}개`);
  console.log(`  콘솔 경고: ${consoleWarnings.length}개`);
  console.log(`  네트워크 오류: ${networkErrors.length}개`);
  console.log(`  스크린샷: ${screenshotPath}`);

  return {
    url,
    consoleErrors,
    consoleWarnings,
    networkErrors,
    screenshotPath,
  };
}

test.describe('전체 페이지 오류 스캔', () => {
  test.beforeEach(async ({ page }) => {
    // 각 테스트 전에 페이지 설정
    await page.setViewportSize({ width: 1920, height: 1080 });
  });

  test('1. 홈 페이지 (/) 스캔', async ({ page }) => {
    const errors = await scanPage(page, 'http://localhost:3000/', 'home');
    allErrors.push(errors);
  });

  test('2. 소개 페이지 (/about) 스캔', async ({ page }) => {
    const errors = await scanPage(
      page,
      'http://localhost:3000/about',
      'about'
    );
    allErrors.push(errors);
  });

  test('3. 로그인 페이지 (/login) 스캔', async ({ page }) => {
    const errors = await scanPage(
      page,
      'http://localhost:3000/login',
      'login',
      async (p) => {
        // 폼 검증 테스트 - 잘못된 입력
        await p.fill('input[type="email"]', 'invalid-email');
        await p.fill('input[type="password"]', '123');
        await p.click('button[type="submit"]');
        await p.waitForTimeout(1000);

        // 정상 입력
        await p.fill('input[type="email"]', 'test@example.com');
        await p.fill('input[type="password"]', 'Test1234!@#');
        // 실제 제출은 하지 않음 (백엔드 없음)
      }
    );
    allErrors.push(errors);
  });

  test('4. 회원가입 페이지 (/signup) 스캔', async ({ page }) => {
    const errors = await scanPage(
      page,
      'http://localhost:3000/signup',
      'signup',
      async (p) => {
        // 폼 검증 테스트
        await p.fill('input[type="email"]', 'test@example.com');
        await p.fill('input[type="password"]', 'Test1234!@#');
        await p.fill('input[name="confirmPassword"]', 'Test1234!@#');
      }
    );
    allErrors.push(errors);
  });

  test('5. 예제 목록 (/examples) 스캔', async ({ page }) => {
    const errors = await scanPage(
      page,
      'http://localhost:3000/examples',
      'examples-index'
    );
    allErrors.push(errors);
  });

  test('6. UI 컴포넌트 쇼케이스 (/examples/ui) 스캔', async ({ page }) => {
    const errors = await scanPage(
      page,
      'http://localhost:3000/examples/ui',
      'examples-ui',
      async (p) => {
        // 탭 전환 테스트
        const tabs = ['Buttons', 'Cards', 'Dialogs', 'Forms', 'Typography'];
        for (const tab of tabs) {
          const tabButton = p.locator(`button:has-text("${tab}")`);
          if (await tabButton.count() > 0) {
            await tabButton.click();
            await p.waitForTimeout(500);
          }
        }

        // 버튼 클릭 테스트
        const buttons = p.locator('button').filter({ hasText: /^(Default|Secondary|Outline)$/i });
        const count = await buttons.count();
        if (count > 0) {
          await buttons.first().click();
          await p.waitForTimeout(300);
        }
      }
    );
    allErrors.push(errors);
  });

  test('7. 폼 예제 (/examples/forms) 스캔', async ({ page }) => {
    const errors = await scanPage(
      page,
      'http://localhost:3000/examples/forms',
      'examples-forms',
      async (p) => {
        // 입력 필드 테스트
        const inputs = p.locator('input[type="text"], input[type="email"]');
        const count = await inputs.count();
        if (count > 0) {
          await inputs.first().fill('테스트 입력');
          await p.waitForTimeout(300);
        }
      }
    );
    allErrors.push(errors);
  });

  test('8. 테마 데모 (/examples/theme) 스캔', async ({ page }) => {
    const errors = await scanPage(
      page,
      'http://localhost:3000/examples/theme',
      'examples-theme',
      async (p) => {
        // 테마 전환 버튼 찾기 및 클릭
        const themeButton = p.locator('button').filter({
          hasText: /다크|라이트|Dark|Light|테마/i
        });
        const count = await themeButton.count();
        if (count > 0) {
          await themeButton.first().click();
          await p.waitForTimeout(1000);

          // 다시 클릭하여 원래대로
          await themeButton.first().click();
          await p.waitForTimeout(1000);
        }
      }
    );
    allErrors.push(errors);
  });

  test('9. 데이터 테이블 (/examples/data-table) 스캔', async ({ page }) => {
    const errors = await scanPage(
      page,
      'http://localhost:3000/examples/data-table',
      'examples-data-table',
      async (p) => {
        // 검색 기능 테스트
        const searchInput = p.locator('input[type="search"], input[placeholder*="검색"], input[placeholder*="Search"]');
        const count = await searchInput.count();
        if (count > 0) {
          await searchInput.first().fill('테스트');
          await p.waitForTimeout(1000);
          await searchInput.first().clear();
        }

        // 정렬 버튼 클릭
        const sortButtons = p.locator('button').filter({ hasText: /Name|Email|Status/i });
        const sortCount = await sortButtons.count();
        if (sortCount > 0) {
          await sortButtons.first().click();
          await p.waitForTimeout(500);
        }
      }
    );
    allErrors.push(errors);
  });

  test.afterAll(async () => {
    // 모든 테스트 완료 후 종합 리포트 생성
    console.log('\n' + '='.repeat(80));
    console.log('📊 전체 오류 스캔 결과 요약');
    console.log('='.repeat(80));

    let totalConsoleErrors = 0;
    let totalConsoleWarnings = 0;
    let totalNetworkErrors = 0;

    allErrors.forEach((error, index) => {
      console.log(`\n[${index + 1}] ${error.url}`);
      console.log(`  ❌ 콘솔 오류: ${error.consoleErrors.length}개`);
      console.log(`  ⚠️  콘솔 경고: ${error.consoleWarnings.length}개`);
      console.log(`  🌐 네트워크 오류: ${error.networkErrors.length}개`);

      if (error.consoleErrors.length > 0) {
        error.consoleErrors.forEach((err) => console.log(`    - ${err}`));
      }
      if (error.consoleWarnings.length > 0) {
        error.consoleWarnings.forEach((warn) => console.log(`    - ${warn}`));
      }
      if (error.networkErrors.length > 0) {
        error.networkErrors.forEach((netErr) => console.log(`    - ${netErr}`));
      }

      totalConsoleErrors += error.consoleErrors.length;
      totalConsoleWarnings += error.consoleWarnings.length;
      totalNetworkErrors += error.networkErrors.length;
    });

    console.log('\n' + '='.repeat(80));
    console.log('📈 전체 통계');
    console.log('='.repeat(80));
    console.log(`총 페이지 수: ${allErrors.length}개`);
    console.log(`총 콘솔 오류: ${totalConsoleErrors}개`);
    console.log(`총 콘솔 경고: ${totalConsoleWarnings}개`);
    console.log(`총 네트워크 오류: ${totalNetworkErrors}개`);
    console.log('='.repeat(80) + '\n');

    // 결과를 JSON 파일로 저장
    const reportPath = 'test-results/error-scan-report.json';
    fs.mkdirSync('test-results', { recursive: true });
    fs.writeFileSync(
      reportPath,
      JSON.stringify(
        {
          timestamp: new Date().toISOString(),
          totalPages: allErrors.length,
          totalConsoleErrors,
          totalConsoleWarnings,
          totalNetworkErrors,
          details: allErrors,
        },
        null,
        2
      )
    );
    console.log(`📄 상세 리포트 저장: ${reportPath}\n`);
  });
});
