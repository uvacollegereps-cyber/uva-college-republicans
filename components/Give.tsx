import { payments } from '@/content/site';
import { Mark } from './Mark';

/** Dues on the left, donations on the right. */
export function Give({ dues, donate }: { dues: string; donate: string }) {
  return (
    <div className="give">
      <section id="dues">
        <Mark />
        <h2>Join us</h2>
        <p className="price">{payments.dues.price} a year</p>
        <p>Have your UVA computing ID ready.</p>
        <a className="button" href={dues}>Pay {payments.dues.price} dues</a>
      </section>
      <section id="donate">
        <h2>Back us</h2>
        <p>Alumni, parents, friends: give any amount. Donations may not be tax-deductible.</p>
        <a className="button" href={donate}>Make a donation</a>
      </section>
    </div>
  );
}
