import assert from 'node:assert/strict';
import { test } from 'node:test';
import { events } from '../content/events.ts';
import { payments } from '../content/site.ts';
import { addMonths, expandEvents, monthGrid, today, toIcs, toUtc } from '../lib/events.ts';

test('payment buttons use live Stripe links', () => {
  assert.match(payments.dues.link, /^https:\/\/buy\.stripe\.com\/(?!test_)\w+$/);
  assert.match(payments.donate.link, /^https:\/\/(buy|donate)\.stripe\.com\/(?!test_)\w+$/);
});

test('Charlottesville time follows daylight saving', () => {
  assert.equal(toUtc('2027-01-20', '19:00').toISOString(), '2027-01-21T00:00:00.000Z');
  assert.equal(toUtc('2027-04-21', '19:00').toISOString(), '2027-04-21T23:00:00.000Z');
  assert.equal(toUtc('2027-03-14', '08:00').toISOString(), '2027-03-14T12:00:00.000Z');
  assert.equal(today(new Date('2027-01-21T03:00:00Z')), '2027-01-20');
});

test('weekly repeats, skips and month maths', () => {
  const base = { id: 'a', title: '', start: '19:00', end: '20:00', location: '', description: '' };
  const out = expandEvents([{ ...base, date: '2027-03-03', repeatUntil: '2027-03-24', skip: ['2027-03-10'] }]);
  assert.deepEqual(out.map((e) => e.date), ['2027-03-03', '2027-03-17', '2027-03-24']);
  assert.equal(addMonths('2026-12', 1), '2027-01');
  assert.deepEqual(monthGrid('2027-01')[0].slice(4), [null, '2027-01-01', '2027-01-02']);
});

test('published events are valid and the feed is well formed', () => {
  const all = expandEvents(events);
  assert.equal(new Set(all.map((e) => e.id)).size, all.length, 'event ids must be unique');
  for (const e of all) if (e.end) assert.ok(toUtc(e.date, e.end) > toUtc(e.date, e.start), `${e.id} ends before it starts`);
  const ics = toIcs(all, 'Test');
  assert.ok(ics.split('\r\n').every((l) => Buffer.byteLength(l) <= 75));
  assert.equal(ics.match(/BEGIN:VEVENT/g)?.length ?? 0, all.length);
});
