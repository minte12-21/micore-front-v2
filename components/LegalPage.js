'use client';
import Navbar from './Navbar';
import Footer from './Footer';
import Icon from './Icons';
import { useApp } from './Providers';
import { company } from '@/lib/data';

const content = {
  privacy: {
    en: {
      title: 'Privacy Policy',
      sections: [
        ['What we collect', 'Through the contact form: your name, email, phone number, subject and message. Through the support chat: your messages, the replies and a session ID.'],
        ['How we use it', 'To answer your questions, prepare quotes, provide our services and improve our support. We do not sell your personal information.'],
        ['Service providers', 'Data is stored with our database provider (Supabase). Chat messages may be processed by AI providers (Groq or Anthropic). Please do not share passwords or payment details in the chat.'],
        ['Cookies', 'We use cookies to remember your language and theme.'],
        ['Your choices', 'You can ask us to see, correct or delete your information.'],
      ],
    },
    am: {
      title: 'የግላዊነት ፖሊሲ',
      sections: [
        ['የምንሰበስበው መረጃ', 'በመገናኛ ቅጹ፦ ስምዎ፣ ኢሜይልዎ፣ ስልክ ቁጥርዎ፣ ርዕስ እና መልእክትዎ። በድጋፍ ውይይቱ፦ መልእክቶችዎ፣ ምላሾቹ እና የውይይት መለያ።'],
        ['መረጃውን እንዴት እንጠቀማለን', 'ጥያቄዎችዎን ለመመለስ፣ የዋጋ ግምት ለማዘጋጀት፣ አገልግሎት ለመስጠት እና ድጋፋችንን ለማሻሻል። የግል መረጃዎን አንሸጥም።'],
        ['አገልግሎት ሰጪዎች', 'መረጃ በዳታቤዝ አቅራቢያችን (Supabase) ይቀመጣል። የውይይት መልእክቶች በAI አቅራቢዎች (Groq ወይም Anthropic) ሊስተናገዱ ይችላሉ። እባክዎ የይለፍ ቃል ወይም የክፍያ መረጃ በውይይቱ ውስጥ አያጋሩ።'],
        ['ኩኪዎች', 'የመረጡትን ቋንቋ እና ገጽታ ለማስታወስ ኩኪዎችን እንጠቀማለን።'],
        ['ምርጫዎ', 'መረጃዎን ለማየት፣ ለማስተካከል ወይም ለማስሰረዝ ሊጠይቁን ይችላሉ።'],
      ],
    },
  },
  terms: {
    en: {
      title: 'Terms of Service',
      sections: [
        ['Using this website', 'Use this site lawfully. Do not try to disrupt it, gain unauthorized access or misuse the contact form and chat.'],
        ['Our services', 'We offer website development, system development and social media marketing. Scope, price, timeline, payment and ownership are set in a separate agreement for each project.'],
        ['Prices and AI chat', 'Prices and timelines on this site or from the chat assistant are estimates, not a binding offer. AI replies can be wrong, so confirm important details with our team.'],
        ['Content', 'The content, logo and design of this site may not be copied without permission.'],
        ['Changes', 'We may update these terms. The date above shows the latest version.'],
      ],
    },
    am: {
      title: 'የአገልግሎት ውል',
      sections: [
        ['ድር ጣቢያውን ስለመጠቀም', 'ድር ጣቢያውን በሕጋዊ መንገድ ይጠቀሙ። ለማወክ፣ ያለፈቃድ ለመግባት ወይም ቅጹንና ውይይቱን ያላግባብ ለመጠቀም አይሞክሩ።'],
        ['አገልግሎቶቻችን', 'ዌብሳይት ግንባታ፣ ሲስተም ግንባታ እና ማኅበራዊ ሚዲያ ማርኬቲንግ እንሰጣለን። የሥራው ወሰን፣ ዋጋ፣ ጊዜ፣ ክፍያ እና ባለቤትነት ለእያንዳንዱ ፕሮጀክት በተለየ ስምምነት ይወሰናሉ።'],
        ['ዋጋዎች እና AI ውይይት', 'በድር ጣቢያው ወይም በውይይት ረዳቱ የሚሰጡ ዋጋዎች እና ጊዜዎች ግምቶች እንጂ አስገዳጅ ቅናሽ ወይም ውል አይደሉም። AI ሊሳሳት ስለሚችል አስፈላጊ መረጃዎችን ከቡድናችን ያረጋግጡ።'],
        ['ይዘት', 'የድር ጣቢያው ይዘት፣ አርማ እና ዲዛይን ያለፈቃድ መቅዳት አይቻልም።'],
        ['ለውጦች', 'ይህን ውል ልናሻሽል እንችላለን። ከላይ ያለው ቀን የመጨረሻውን ስሪት ያሳያል።'],
      ],
    },
  },
};

export default function LegalPage({ type }) {
  const { t, lang } = useApp();
  const page = content[type][lang] || content[type].en;
  return (
    <>
      <Navbar />
      <main className="section container" style={{ maxWidth: 800, paddingTop: 140 }}>
        <a href="/" className="btn btn-primary">← {t('team.back')}</a>
        <h1 style={{ margin: '32px 0 8px' }}>{page.title}</h1>
        <p>{lang === 'am' ? 'የመጨረሻ ማሻሻያ፦ ዲሴምበር 2026' : 'Last updated: December 2026'}</p>
        {page.sections.map(([h, p]) => (
          <section key={h} style={{ marginTop: 28 }}><h2>{h}</h2><p>{p}</p></section>
        ))}
        <p style={{ marginTop: 28 }}>{company.email} · {company.phoneDisplay}</p>
      </main>
      <Footer />
    </>
  );
}