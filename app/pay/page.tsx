import type { Metadata } from 'next';
import { Give } from '@/components/Give';
import { payments } from '@/content/site';

export const metadata: Metadata = { title: 'Dues and donations' };

export default function PayPage() {
  return (
    <>
      <h1 className="sr">Dues and donations</h1>
      <Give dues={payments.dues.link} donate={payments.donate.link} />
      <p className="stripe-note">Both buttons open Stripe’s secure checkout. We never see or store your card number.</p>
    </>
  );
}
