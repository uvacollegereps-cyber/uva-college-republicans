import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import '@fontsource-variable/familjen-grotesk';
import '@fontsource-variable/big-shoulders';
import './globals.css';
import { Nav } from '@/components/Nav';
import { site } from '@/content/site';

export const metadata: Metadata = {
  title: { default: site.name, template: `%s | ${site.name}` },
  description: site.description,
};
export const viewport: Viewport = { themeColor: '#0b0c0f' };

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <Nav />
        <main id="main">{children}</main>
        <footer>
          <img className="seal" src="/logo/seal.svg" width={1000} height={1000} alt="" />
          <p className="footer-name">{site.name}</p>
          {(site.email || site.instagram) && (
            <p>
              {site.email && <a href={`mailto:${site.email}`}>{site.email}</a>}
              {site.instagram && <a href={site.instagram}>Instagram</a>}
            </p>
          )}
          <p className="fine">An independent student organization. Not operated or endorsed by the University of Virginia.</p>
        </footer>
      </body>
    </html>
  );
}
