import ErrorBoundary from '../components/ErrorBoundary';
import Script from 'next/script';
import './globals.css';

export const metadata = {
  title: 'Екомоніторинг',
  description: 'Лабораторна робота',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="uk">
      <head>
        <Script src="https://www.googletagmanager.com/gtag/js?id=G-V0EECB7LYD" strategy="afterInteractive" />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-V0EECB7LYD');
          `}
        </Script>
      </head>
      <body>
        <header className="header">
          <h1>Екомоніторинг станцій</h1>
        </header>
        <main>
          <ErrorBoundary>
            {children}
          </ErrorBoundary>
        </main>
      </body>
    </html>
  );
}