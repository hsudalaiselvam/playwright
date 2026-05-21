import fs from 'fs';
import path from 'path';
import { FullConfig } from '@playwright/test';
import { Logger } from '../utils/logger';
import { Config } from '../utils/config';

/**
 * Global setup — ensures report/output directories exist before any test runs.
 */
async function globalSetup(_config: FullConfig): Promise<void> {
  const directories = [
    'reports',
    Config.screenshotsDir,
    Config.allureResultsDir,
    'test-results',
  ];

  for (const dir of directories) {
    const fullPath = path.resolve(process.cwd(), dir);
    if (!fs.existsSync(fullPath)) {
      fs.mkdirSync(fullPath, { recursive: true });
      Logger.info(`Created directory: ${dir}`);
    }
  }

  Logger.info('Global setup completed', {
    baseUrl: Config.baseUrl,
    apiBaseUrl: Config.apiBaseUrl,
    headless: Config.headless,
    workers: Config.workers,
  });
}

export default globalSetup;
