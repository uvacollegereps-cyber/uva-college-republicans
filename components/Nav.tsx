'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Mark } from './Mark';

const links = [
  { href: '/calendar', label: 'Calendar' },
  { href: '/pay', label: 'Dues & donate' },
];

export function Nav() {
  const path = usePathname();
  return (
    <header className={path.startsWith('/pay') ? 'wall nav gold' : 'wall nav'}>
      <Link href="/" className="wordmark" aria-label="UVA College Republicans, home">
        <Mark />
        <span>UVA College<br />Republicans</span>
      </Link>
      <nav aria-label="Main">
        {links.map((l) => (
          <Link key={l.href} href={l.href} aria-current={path.startsWith(l.href) ? 'page' : undefined}>
            {l.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
