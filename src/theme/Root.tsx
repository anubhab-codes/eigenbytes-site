import React from 'react';
import Head from '@docusaurus/Head';

import '@fontsource/inter/400.css';
import '@fontsource/inter/500.css';
import '@fontsource/inter/600.css';
import '@fontsource/inter/700.css';
import '@fontsource/space-grotesk/500.css';
import '@fontsource/space-grotesk/600.css';
import '@fontsource/space-grotesk/700.css';
import '@fontsource/jetbrains-mono/400.css';
import '@fontsource/jetbrains-mono/500.css';

export default function Root({children}: {children: React.ReactNode}) {
  return (
    <>
      <Head>
        <link
          rel="icon"
          href="/img/eigenbytes-favicon.svg"
          media="(prefers-color-scheme: light)"
        />
        <link
          rel="icon"
          href="/img/eigenbytes-favicon-dark.svg"
          media="(prefers-color-scheme: dark)"
        />
      </Head>
      <noscript>
        <style>{`.eb-reveal{opacity:1 !important;transform:none !important;}`}</style>
      </noscript>
      {children}
    </>
  );
}
