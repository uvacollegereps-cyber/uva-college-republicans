import type Stripe from 'stripe';
import { payments, site } from '../content/site.ts';

export type Order = { kind: 'dues' | 'donation'; name: string; cents: number };
type Result = { order: Order } | { error: string };

export const dollars = (cents: number) =>
  `$${(cents / 100).toLocaleString('en-US', { minimumFractionDigits: cents % 100 ? 2 : 0 })}`;

/** Turns "50", "$1,000" or "12.50" into cents. Returns null for anything else. */
export function parseDollars(input: string): number | null {
  const s = input.trim().replace(/^\$/, '');
  if (!/^(\d+|\d{1,3}(,\d{3})+)(\.\d{1,2})?$/.test(s)) return null;
  return Math.round(Number(s.replace(/,/g, '')) * 100);
}

/** Decides what to charge. Dues prices come from the config, never from the browser. */
export function readOrder(body: unknown): Result {
  const b = (body && typeof body === 'object' ? body : {}) as Record<string, unknown>;

  if (b.kind === 'dues') {
    const plan = payments.dues.find((d) => d.id === b.plan);
    if (!plan) return { error: 'Pick a dues option.' };
    return { order: { kind: 'dues', name: `Membership dues: ${plan.name}`, cents: plan.cents } };
  }

  if (b.kind === 'donation') {
    const cents = typeof b.amount === 'string' ? parseDollars(b.amount) : null;
    if (cents === null) return { error: 'Enter an amount in dollars, like 50 or 12.50.' };
    if (cents < payments.donationMin * 100) return { error: `The smallest donation we can take is $${payments.donationMin}.` };
    if (cents > payments.donationMax * 100) {
      return { error: `Online donations stop at ${dollars(payments.donationMax * 100)}. Contact an officer to give more.` };
    }
    return { order: { kind: 'donation', name: 'Donation', cents } };
  }

  return { error: 'Choose dues or a donation.' };
}

export function sessionParams(order: Order, origin: string): Stripe.Checkout.SessionCreateParams {
  const metadata = { kind: order.kind, item: order.name };
  return {
    mode: 'payment',
    submit_type: order.kind === 'donation' ? 'donate' : 'pay',
    line_items: [
      {
        quantity: 1,
        price_data: {
          currency: 'usd',
          unit_amount: order.cents,
          product_data: { name: `${site.name}: ${order.name}` },
        },
      },
    ],
    // Donor and member records: full name and address on every payment.
    billing_address_collection: 'required',
    custom_fields:
      order.kind === 'dues'
        ? [{ key: 'computingid', label: { type: 'custom', custom: 'UVA computing ID' }, type: 'text', text: { maximum_length: 12 } }]
        : [],
    metadata,
    payment_intent_data: { metadata, description: order.name },
    success_url: `${origin}/pay/thanks?session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${origin}/pay${order.kind === 'donation' ? '?type=donate' : ''}`,
  };
}
