import type { AppProps } from 'next/app';
import Head from 'next/head';
import Script from 'next/script';

import '../styles/global.css';

// TODO: substitua pelas fontes do Google Fonts do projeto
// Exemplo: import { Cormorant_Garamond, Inter } from 'next/font/google';
// const serifFont = Cormorant_Garamond({ subsets: ['latin'], variable: '--font-serif', ... });
// const sansFont = Inter({ subsets: ['latin'], variable: '--font-sans' });

const MyApp = ({ Component, pageProps }: AppProps) => {
  const gtmId = process.env.NEXT_PUBLIC_GTM_ID;

  return (
    // TODO: adicione as className das fontes quando configuradas
    // <div className={`${serifFont.variable} ${sansFont.variable}`}>
    <div>
      <Head>
        <meta charSet="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>

      {gtmId && (
        <Script id="gtm-init" strategy="afterInteractive">
          {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
          new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
          j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
          'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
          })(window,document,'script','dataLayer','${gtmId}');`}
        </Script>
      )}

      <Component {...pageProps} />
    </div>
  );
};

export default MyApp;
