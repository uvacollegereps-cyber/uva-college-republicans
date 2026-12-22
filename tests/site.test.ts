import assert from 'node:assert/strict';
import { test } from 'node:test';
import { events } from '../content/events.ts';
import { payments } from '../content/site.ts';
import { parseDollars, readOrder, sessionParams } from '../lib/checkout.ts';
import { addMonths, expandEvents, monthGrid, today, toIcs, toUtc } from '../lib/events.ts';

test('dues price comes from config, not the request', () => {
  const plan = payments.dues[0];
  const r = readOrder({ kind: 'dues', plan: plan.id, amount: '1', cents: 1 });
  assert.ok('order' in r);
  assert.equal(r.order.cents, plan.cents);
});

test('bad orders are refused', () => {
  for (const body of [null, 'x', {}, { kind: 'dues', plan: 'nope' }, { kind: 'donation' }, { kind: 'donation', amount: 50 },
    ...['', '-5', '0', '4.99', '1e3', 'NaN', '10.999', '1,00', '2500.01'].map((amount) => ({ kind: 'donation', amount }))]) {
    assert.ok('error' in readOrder(body), JSON.stringify(body));
  }
});

test('dollar parsing is exact', () => {
  assert.equal(parseDollars('$1,000'), 100_000);
  assert.equal(parseDollars('19.99'), 1999);
  assert.equal(parseDollars(' 50 '), 5000);
});

test('Stripe session charges the right amount and returns to the site', () => {
  const p = sessionParams({ kind: 'donation', name: 'Donation', cents: 1250 }, 'https://example.org');
  assert.equal(p.line_items![0].price_data!.unit_amount, 1250);
  assert.equal(p.submit_type, 'donate');
  assert.match(p.success_url!, /^https:\/\/example\.org\/pay\/thanks\?session_id=\{CHECKOUT_SESSION_ID\}$/);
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
  for (const e of all) assert.ok(toUtc(e.date, e.end) > toUtc(e.date, e.start), `${e.id} ends before it starts`);
  const ics = toIcs(all, 'Test');
  assert.ok(ics.split('\r\n').every((l) => Buffer.byteLength(l) <= 75));
  assert.equal(ics.match(/BEGIN:VEVENT/g)?.length ?? 0, all.length);
});
