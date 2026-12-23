import type { NextConfig } from 'next';

// GitHub Pages serves plain files, so the site is exported as static HTML.
const config: NextConfig = { output: 'export', trailingSlash: true };

export default config;
