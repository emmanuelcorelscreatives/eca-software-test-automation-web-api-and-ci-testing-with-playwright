import { test, expect } from '@playwright/test';

test('control: first-attempt pass', () => {
  expect(25).toBe(25);
});

test('simulation: first-attempt-only failure', () => {
  expect(test.info().retry).toBe(1);
});

test('control: persistent failure', () => {
  expect(25).toBe(26);
});
