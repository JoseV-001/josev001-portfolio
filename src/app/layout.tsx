import type { Metadata } from 'next';
import { Inter, JetBrains_Mono, Plus_Jakarta_Sans } from 'next/font/google';
import { LanguageProvider } from '@/context/LanguageContext';
import { assetPath } from '@/lib/assets';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-jakarta',
  weight: ['600', '700', '800'],
  display: 'swap',
});

const jetbrains = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  weight: ['400', '500', '600'],
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'José Victor | Backend Developer — Java, Spring Boot & Cloud',
  description:
    'Portfólio de José Victor — Backend Developer focado em Java e Spring Boot, APIs REST resilientes, microsserviços de IA em Python/FastAPI, PostgreSQL, Redis, Docker, Linux e AWS.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="pt-BR"
      className={`${inter.variable} ${jakarta.variable} ${jetbrains.variable}`}
    >
      <head>
        <link rel="icon" type="image/png" href={assetPath('/img/logo.png')} />
      </head>
      <body className="font-sans antialiased selection:bg-purple-500/30 selection:text-purple-200">
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
