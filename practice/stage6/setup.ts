import { mkdir, mkdtemp, rm } from 'node:fs/promises';
import { resolve, join } from 'node:path';
import type { FullConfig } from '@playwright/test';
import { startBookingLab } from './server.mjs';

export default async function setup(config: FullConfig) {
  // Each command/shard owns its run directory; workers in that command share it.
  await mkdir(resolve('test-results'), { recursive: true });
  const records = await mkdtemp(join(resolve('test-results'), 'stage6-records-'));
  process.env.STAGE6_RECORDS = records;
  let app: Awaited<ReturnType<typeof startBookingLab>> | undefined;
  try {
    if (config.projects.some(project => project.name === 'chromium')) {
      app = await startBookingLab();
      process.env.STAGE6_ORIGIN = app.origin;
    }
  } catch (error) { await rm(records, { recursive: true, force: true }); throw error; }
  return async () => {
    try { await app?.close(); }
    finally { await rm(records, { recursive: true, force: true }); }
  };
}
