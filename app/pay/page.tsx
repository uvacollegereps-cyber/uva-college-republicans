import type { Metadata } from 'next';
import { PayForm } from '@/components/PayForm';
import { Serpentine } from '@/components/Serpentine';

export const metadata: Metadata = { title: 'Dues and donations' };

export default async function PayPage({ searchParams }: { searchParams: Promise<{ type?: string }> }) {
  const donate = (await searchParams).type === 'donate';
  return (
    <div className="pay-page">
      <div className="pay-copy">
        <h1>Chip in.</h1>
        <p>Members pay dues. Alumni, parents and friends can give any amount.</p>
        <p>Stripe emails your receipt. Donations may not be tax-deductible.</p>
        <Serpentine stripes={5} />
      </div>
      <PayForm key={donate ? 'donate' : 'dues'} initial={donate ? 'donation' : 'dues'} />
    </div>
  );
}
