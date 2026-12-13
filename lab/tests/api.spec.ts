import { test, expect } from './fixtures';

const input = { customerName: 'Synthetic guest', slot: 'morning' };

test('API creates and reads the exact saved booking', async ({ request }) => {
  const created = await request.post('/api/bookings', { data: input });
  expect(created.status()).toBe(201);
  const booking = await created.json();
  expect(booking).toEqual({ ...input, id: expect.any(String), status: 'confirmed' });
  expect(booking.id).toMatch(/^[a-f0-9-]{36}$/);
  const saved = await request.get(`/api/bookings/${booking.id}`);
  expect(saved.status()).toBe(200);
  expect(await saved.json()).toEqual(booking);
});

test('API rejects duplicate without modifying the original', async ({ request }) => {
  const created = await request.post('/api/bookings', { data: input });
  expect(created.status()).toBe(201);
  const original = await created.json();
  const duplicate = await request.post('/api/bookings', { data: input });
  expect(duplicate.status()).toBe(409);
  expect(await duplicate.json()).toEqual({ code: 'BOOKING_EXISTS' });
  const saved = await request.get(`/api/bookings/${original.id}`);
  expect(await saved.json()).toEqual(original);
});

for (const value of [null, {}, { ...input, customerName: ' ' }, { ...input, slot: 'midnight' }, { ...input, customerName: 'a'.repeat(81) }]) {
  test(`API rejects invalid booking ${JSON.stringify(value)}`, async ({ request }) => {
    const response = await request.post('/api/bookings', {
      data: JSON.stringify(value), headers: { 'content-type': 'application/json' },
    });
    expect(response.status()).toBe(422);
    expect(await response.json()).toEqual({ code: 'INVALID_BOOKING' });
    // Rejection does not poison subsequent valid creation.
    expect((await request.post('/api/bookings', { data: input })).status()).toBe(201);
  });
}

test('API rejects malformed and oversized JSON and remains healthy', async ({ request }) => {
  const malformed = await request.post('/api/bookings', { data: '{' });
  expect(malformed.status()).toBe(400);
  expect(await malformed.json()).toEqual({ code: 'INVALID_JSON' });
  const oversized = await request.post('/api/bookings', { data: 'x'.repeat(5000) });
  expect(oversized.status()).toBe(413);
  expect(await oversized.json()).toEqual({ code: 'BODY_TOO_LARGE' });
  expect((await request.get('/health')).status()).toBe(200);
});

test('API reports a missing reference', async ({ request }) => {
  const response = await request.get('/api/bookings/not-a-booking');
  expect(response.status()).toBe(404);
  expect(await response.json()).toEqual({ code: 'NOT_FOUND' });
});
