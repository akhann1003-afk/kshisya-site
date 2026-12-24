import '@fontsource-variable/montserrat/index.css';
import './site.css';
import Script from 'next/script';
import type { ReactNode } from 'react';
export default function SiteLayout({ children }: { children: ReactNode }) {
  return <>{children}<Script src="/site.js" strategy="afterInteractive" /></>;
}
