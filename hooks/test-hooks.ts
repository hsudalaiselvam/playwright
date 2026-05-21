import { TestInfo } from '@playwright/test';
import fs from 'fs';
import path from 'path';
import { Logger } from '../utils/logger';
import { Config } from '../utils/config';

/**
 * Per-test hooks invoked from extended fixtures.
 */
export class TestHooks {
  static onTestStart(title: string): void {
    Logger.info(`Starting: ${title}`);
  }

  static async onTestEnd(testInfo: TestInfo): Promise<void> {
    const status = testInfo.status ?? 'unknown';
    Logger.info(`Finished: ${testInfo.title} [${status}]`);

    if (testInfo.status !== testInfo.expectedStatus) {
      await this.captureFailureScreenshot(testInfo);
    }
  }

  private static async captureFailureScreenshot(testInfo: TestInfo): Promise<void> {
    const page = testInfo.project.name === 'api' ? null : testInfo.page;
    if (!page) {
      return;
    }

    const safeName = testInfo.title.replace(/[^a-z0-9-_]/gi, '_').slice(0, 80);
    const fileName = `${safeName}_${Date.now()}.png`;
    const screenshotPath = path.join(Config.screenshotsDir, fileName);

    await fs.promises.mkdir(Config.screenshotsDir, { recursive: true });
    await page.screenshot({ path: screenshotPath, fullPage: true });
    await testInfo.attach('failure-screenshot', {
      path: screenshotPath,
      contentType: 'image/png',
    });
    Logger.warn(`Failure screenshot saved: ${screenshotPath}`);
  }
}
