import Link from 'next/link';
import { payments } from '@/content/site';
import { Mark } from './Mark';

type Props = { href: string; action: string };

/** Dues, drawn as the membership card you'd carry. */
export function MemberCard({ href, action }: Props) {
  return (
    <section className="card" id="dues">
      <div className="card-top">
        <Mark />
        <p>UVA College Republicans</p>
      </div>
      <h2>Member</h2>
      <p className="sign">Your name here</p>
      <div className="card-foot">
        <p><b>{payments.dues.price}</b> a year</p>
        <Link className="button" href={href}>{action}</Link>
      </div>
    </section>
  );
}

/** Donations, drawn as a bumper sticker. */
export function BumperSticker({ href, action }: Props) {
  return (
    <section className="sticker" id="donate">
      <h2>I’m with the Hoos</h2>
      <div>
        <p>Alumni, parents, friends: give any amount.</p>
        <Link className="button" href={href}>{action}</Link>
      </div>
    </section>
  );
}
