import type { Metadata } from 'next';
import { BumperSticker, MemberCard } from '@/components/Paper';
import { payments } from '@/content/site';

export const metadata: Metadata = { title: 'Dues and donations' };

export default function PayPage() {
  return (
    <div className="wall gold pay-page">
      <h1 className="paint">Chip in</h1>
      <div className="give">
        <div>
          <MemberCard href={payments.dues.link} action={`Pay ${payments.dues.price} dues`} />
          <p className="note">Have your UVA computing ID ready.</p>
        </div>
        <div>
          <BumperSticker href={payments.donate.link} action="Make a donation" />
          <p className="note">Donations may not be tax-deductible.</p>
        </div>
      </div>
      <p className="note">Both buttons open Stripe’s secure checkout. We never see or store your card number.</p>
    </div>
  );
}
