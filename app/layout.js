import { cookies } from 'next/headers';
import { Plus_Jakarta_Sans, Noto_Sans_Ethiopic } from 'next/font/google';
import { Analytics } from '@vercel/analytics/next';
import Providers from '@/components/Providers';
import ButtonFx from '@/components/ButtonFx';
import './globals.css';

const main = Plus_Jakarta_Sans({ subsets: ['latin'], variable: '--font-main', display: 'swap' });
const am = Noto_Sans_Ethiopic({ subsets: ['ethiopic'], variable: '--font-am', display: 'swap' });

const site = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000';
const title = 'Micore Solutions – Websites, Systems & Marketing in Jimma';
const description = 'Website development, system development and social media marketing in Jimma, Ethiopia. / ዌብሳይት፣ ሲስተም እና ማኅበራዊ ሚዲያ ማርኬቲንግ።';

export const metadata = {
  metadataBase: new URL(site),
  title,
  description,
  keywords: ['Micore Solutions', 'website development Ethiopia', 'web design Jimma', 'system development', 'social media marketing', 'ዌብሳይት'],
  openGraph: { title, description, url: '/', siteName: 'Micore Solutions', type: 'website', locale: 'am_ET', alternateLocale: 'en_US' },
  twitter: { card: 'summary_large_image', title, description },
};
export const viewport = { width: 'device-width', initialScale: 1 };

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  name: 'Micore Solutions',
  url: site,
  description,
  telephone: '+251988494571',
  address: { '@type': 'PostalAddress', addressLocality: 'Jimma', addressCountry: 'ET' },
};

const themeScript = `(function(){try{var d=document.documentElement;if(!d.dataset.theme){d.dataset.theme=matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'}}catch(e){}})()`;

export default function RootLayout({ children }) {
  const c = cookies();
  const lang = c.get('lang')?.value === 'en' ? 'en' : 'am';
  const theme = ['light', 'dark'].includes(c.get('theme')?.value) ? c.get('theme').value : undefined;
  return (
    <html lang={lang} data-theme={theme} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      <body className={`${main.variable} ${am.variable}`}>
        <Providers initialLang={lang}>
          <ButtonFx />
          {children}
        </Providers>
        <Analytics />
      </body>
    </html>
  );
}