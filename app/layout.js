import { cookies } from 'next/headers';
import { Plus_Jakarta_Sans, Noto_Sans_Ethiopic } from 'next/font/google';
import Providers from '@/components/Providers';
import ButtonFx from '@/components/ButtonFx';
import './globals.css';

const main = Plus_Jakarta_Sans({ subsets: ['latin'], variable: '--font-main', display: 'swap' });
const am = Noto_Sans_Ethiopic({ subsets: ['ethiopic'], variable: '--font-am', display: 'swap' });

export const metadata = {
  title: 'Micore Solutions – Transforming Ideas into Digital Reality',
  description: 'Website development, system development and social media marketing in Jimma, Ethiopia. / ዌብሳይት፣ ሲስተም እና ማኅበራዊ ሚዲያ ማርኬቲንግ።',
};
export const viewport = { width: 'device-width', initialScale: 1 };

const themeScript = `(function(){try{var d=document.documentElement;if(!d.dataset.theme){d.dataset.theme=matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'}}catch(e){}})()`;

export default function RootLayout({ children }) {
  const c = cookies();
  const lang = c.get('lang')?.value === 'en' ? 'en' : 'am';
  const theme = ['light', 'dark'].includes(c.get('theme')?.value) ? c.get('theme').value : undefined;
  return (
    <html lang={lang} data-theme={theme} suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: themeScript }} /></head>
      <body className={`${main.variable} ${am.variable}`}>
        <Providers initialLang={lang}>
          <ButtonFx />
          {children}
        </Providers>
      </body>
    </html>
  );
}
