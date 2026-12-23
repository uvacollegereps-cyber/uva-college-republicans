import type { Metadata } from 'next';
import { Serpentine } from '@/components/Serpentine';
import { payments } from '@/content/site';

export const metadata: Metadata = { title: 'Dues and donations' };

export default function PayPage() {
  return (
    <div className="pay-page">
      <div className="pay-copy">
        <h1>Chip in.</h1>
        <p>Members pay dues. Alumni, parents and friends can give any amount.</p>
        <Serpentine stripes={5} />
      </div>
      <div className="pay">
        <section id="dues">
          <h2>Dues</h2>
          <p className="price">{payments.dues.price} per year</p>
          <p>Have your UVA computing ID ready.</p>
          <a className="button wide" href={payments.dues.link}>Pay {payments.dues.price} dues</a>
        </section>
        <section id="donate">
          <h2>Donate</h2>
          <p>Give what you like. Donations may not be tax-deductible.</p>
          <a className="button wide" href={payments.donate.link}>Make a donation</a>
        </section>
        <p className="fine">Both buttons open Stripe’s secure checkout. We never see or store your card number.</p>
      </div>
    </div>
  );
}
