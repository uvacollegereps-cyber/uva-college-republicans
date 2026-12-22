import type { Metadata } from 'next';
import Link from 'next/link';
import Stripe from 'stripe';
import { dollars } from '@/lib/checkout';

export const metadata: Metadata = { title: 'Payment status', robots: { index: false } };

async function findPayment(id?: string) {
  const key = process.env.STRIPE_SECRET_KEY;
  if (!key || !id?.startsWith('cs_')) return null;
  try {
    const session = await new Stripe(key).checkout.sessions.retrieve(id);
    return session.payment_status === 'paid' ? session : null;
  } catch {
    return null;
  }
}

export default async function Thanks({ searchParams }: { searchParams: Promise<{ session_id?: string }> }) {
  const paid = await findPayment((await searchParams).session_id);
  return (
    <div className="section page status">
      {paid ? (
        <>
          <h1>{paid.metadata?.kind === 'dues' ? 'You’re in.' : 'Thank you.'}</h1>
          <p>We received your {paid.metadata?.kind === 'dues' ? 'dues' : 'donation'} of {dollars(paid.amount_total ?? 0)}.</p>
          <Link className="button" href="/calendar">See what’s coming up</Link>
        </>
      ) : (
        <>
          <h1>We can’t confirm that payment yet.</h1>
          <p>Check your email for a Stripe receipt before you try again, so you don’t pay twice.</p>
          <Link className="button" href="/pay">Back to payments</Link>
        </>
      )}
    </div>
  );
}
