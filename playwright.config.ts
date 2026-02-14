import { defineConfig, devices } from '@playwright/test';

/**
 * Playwright 설정
 * @see https://playwright.dev/docs/test-configuration
 */
export default defineConfig({
  testDir: './tests',

  // 테스트 타임아웃 (각 테스트당 30초)
  timeout: 30 * 1000,

  // 전역 설정
  fullyParallel: false, // 순차 실행으로 오류 추적 용이
  forbidOnly: !!process.env.CI,
  retries: 0, // 재시도 없음 (오류 정확히 파악)
  workers: 1, // 단일 워커 (순차 실행)

  // 리포터 설정
  reporter: [
    ['html', { outputFolder: 'test-results/html' }],
    ['list'],
  ],

  // 브라우저 설정
  use: {
    // 베이스 URL
    baseURL: 'http://localhost:3000',

    // 스크린샷 및 트레이스
    screenshot: 'on', // 모든 테스트에서 스크린샷 촬영
    trace: 'on-first-retry',

    // 브라우저 옵션
    headless: true, // 헤드리스 모드
    viewport: { width: 1920, height: 1080 },

    // 타임아웃
    actionTimeout: 10 * 1000,
    navigationTimeout: 30 * 1000,
  },

  // 프로젝트별 설정
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
  ],

  // 스크린샷 디렉토리
  outputDir: 'test-results/screenshots',
});
