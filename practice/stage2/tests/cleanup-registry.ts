import type { APIRequestContext, TestInfo } from '@playwright/test';

export const TEST_OWNER = 'playwright-course' as const;

type RecordKind = 'booking' | 'booking-note';

export type OwnedRecord = {
  kind: RecordKind;
  id: string;
  owner: typeof TEST_OWNER;
  runId: string;
};

type CleanupFailure = {
  kind: RecordKind;
  id: string;
  runId: string;
  message: string;
};

function recordPath(record: OwnedRecord): string {
  const encodedId = encodeURIComponent(record.id);

  if (record.kind === 'booking-note') {
    return `/api/test-support/booking-notes/${encodedId}`;
  }

  return `/api/test-support/bookings/${encodedId}`;
}

export class CleanupRegistry {
  readonly #records: OwnedRecord[] = [];

  register(record: OwnedRecord): void {
    if (!record.id.trim()) {
      throw new Error('Refusing to register a record without an id.');
    }

    if (record.owner !== TEST_OWNER) {
      throw new Error(`Refusing unexpected cleanup owner: ${record.owner}`);
    }

    if (!record.runId.startsWith('pw-')) {
      throw new Error(`Refusing unexpected cleanup runId: ${record.runId}`);
    }

    this.#records.push(record);
  }

  async cleanup(
    request: APIRequestContext,
    testInfo: TestInfo,
  ): Promise<void> {
    const failures: CleanupFailure[] = [];

    // Reverse registration order so dependents are removed before parents.
    for (const record of [...this.#records].reverse()) {
      try {
        const path = recordPath(record);
        const lookup = await request.get(path);

        // Under this test-support contract, 404 means already absent.
        if (lookup.status() === 404) continue;

        if (!lookup.ok()) {
          throw new Error(`Lookup failed with status ${lookup.status()}.`);
        }

        const live = (await lookup.json()) as {
          owner?: string;
          runId?: string;
        };

        if (live.owner !== record.owner || live.runId !== record.runId) {
          throw new Error(
            `Ownership mismatch. Expected ${record.owner}/${record.runId}; ` +
              `received ${String(live.owner)}/${String(live.runId)}.`,
          );
        }

        const deletion = await request.delete(path);

        if (![204, 404].includes(deletion.status())) {
          throw new Error(`Delete failed with status ${deletion.status()}.`);
        }

        if (deletion.status() !== 404) {
          const verification = await request.get(path);

          if (verification.status() !== 404) {
            throw new Error(
              `Record remained visible after deletion; verification returned ${verification.status()}.`,
            );
          }
        }
      } catch (error) {
        failures.push({
          kind: record.kind,
          id: record.id,
          runId: record.runId,
          message: error instanceof Error ? error.message : String(error),
        });
      }
    }

    if (failures.length > 0) {
      await testInfo.attach('cleanup-failures', {
        body: JSON.stringify(failures, null, 2),
        contentType: 'application/json',
      });

      throw new Error(
        `Cleanup failed for ${failures.length} owned record(s).`,
      );
    }
  }
}
