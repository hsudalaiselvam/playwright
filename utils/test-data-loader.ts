import fs from 'fs';
import path from 'path';

/**
 * Loads JSON test data files from the test-data directory.
 */
export class TestDataLoader {
  private static readonly dataDir = path.join(__dirname, '../test-data');

  static load<T>(fileName: string): T {
    const filePath = path.join(this.dataDir, fileName);
    const raw = fs.readFileSync(filePath, 'utf-8');
    return JSON.parse(raw) as T;
  }
}
