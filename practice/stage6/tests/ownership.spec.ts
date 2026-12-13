import { test as base, expect } from '@playwright/test';
import { randomUUID } from 'node:crypto';
import { readFile, rm, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

type BookingRecord = { id: string; file: string };

const test = base.extend<{ bookingRecord: BookingRecord }>({
  bookingRecord: async ({}, use, testInfo) => {
    const id = `booking-${randomUUID()}`;
    const directory = process.env.STAGE6_RECORDS;
    if (!directory) throw new Error('Missing run-owned record directory');
    const file = join(directory, `${id}.json`);

    // Never remove a record if exclusive creation failed.
    await writeFile(file, JSON.stringify({ id, owner: testInfo.title }), { flag: 'wx' });
    try {
      await use({ id, file });
    } finally {
      await rm(file, { force: true });
    }
  },
});

test.describe.configure({ mode: 'parallel' });

for (const journey of ['guest checkout', 'member checkout', 'gift checkout']) {
  test(journey, async ({ bookingRecord }, testInfo) => {
    const saved = JSON.parse(await readFile(bookingRecord.file, 'utf8'));
    expect(saved).toEqual({ id: bookingRecord.id, owner: journey });
    console.log(`${journey}: ${bookingRecord.id} worker=${testInfo.workerIndex}`);
  });
}
