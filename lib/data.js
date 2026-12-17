export const company = {
  phone: '251988494571',            // WhatsApp (no +)
  phoneDisplay: '+251 988 494 571',
  email: 'infomicoresolutions@gmail.com',
  location: { en: 'Jimma, Ethiopia', am: 'ጅማ፣ ኢትዮጵያ' },
};

// Hero pictures: desktop file + tall mobile file (same picture, different size). They fill the whole hero.
// tone: 'dark' = picture is dark (text is white) | 'light' = picture is light (text is dark)
export const heroImages = [1, 2, 3, 4].map((n) => ({ d: `/images/hero-${n}.webp`, m: `/images/hero-${n}-m.webp`, tone: 'dark' }));

export const heroStats = [{ icon: 'folder', value: '50+' }, { icon: 'users', value: '30+' }, { icon: 'clock', value: '3+' }];

// order must match services.items in lib/i18n.js
export const serviceMeta = [
  { theme: 'brand', icon: 'code' },
  { theme: 'sand', icon: 'megaphone', social: true },
  { theme: 'plain', icon: 'database' },
  { theme: 'plain', icon: 'chart' },
];

const telegram = { id: 'telegram', icon: 'telegram', label: '@micore_solutions', url: 'https://t.me/micore_solutions' };
const instagram = { id: 'instagram', icon: 'instagram', label: '@micore_solutions', url: 'https://www.instagram.com/micore_solutions' };
const facebook = { id: 'facebook', icon: 'facebook', label: 'Micore Solutions', url: 'https://web.facebook.com/profile.php?id=61591818935791' };

export const contactTelegram = telegram;
export const footerSocials = [telegram, instagram, facebook, { id: 'tiktok', icon: 'tiktok', label: '@micore_solution', url: 'https://www.tiktok.com/@micore_solutions' }];
export const teamSocials = [telegram, instagram, { id: 'tiktok', icon: 'tiktok', label: '@mintedev', url: 'https://www.tiktok.com/@mintedev' }];

// ---- fallbacks used only when the database is not reachable yet ----
export const fallbackProjects = [
  { id: 1, title_en: 'Coffee Land Hotel – Digital Menu', title_am: 'ኮፊ ላንድ ሆቴል – ዲጂታል ሜኑ', desc_en: 'Digital menu and ordering site for a hotel.', desc_am: 'ለሆቴል የሚሆን ዲጂታል ሜኑ እና ማዘዣ ዌብሳይት።', tags: 'React,Node.js,PostgreSQL', image_url: '/images/proj-1.png', link_url: '' },
  { id: 2, title_en: 'School Management System', title_am: 'የትምህርት ቤት አስተዳደር ሲስተም', desc_en: 'Students, grades, attendance and fees in one system.', desc_am: 'ተማሪዎች፣ ውጤት፣ ተገኝነት እና ክፍያ በአንድ ሲስተም።', tags: 'Next.js,Node.js,PostgreSQL', image_url: '/images/proj-2.png', link_url: '' },
  { id: 3, title_en: 'E-commerce Website', title_am: 'የኢ-ኮሜርስ ዌብሳይት', desc_en: 'Online store with secure payments.', desc_am: 'ደህንነቱ የተጠበቀ ክፍያ ያለው የመስመር ላይ መደብር።', tags: 'Next.js,Stripe,PostgreSQL', image_url: '/images/proj-3.png', link_url: '' },
  { id: 4, title_en: 'Social Media Marketing Campaign', title_am: 'የማኅበራዊ ሚዲያ ማርኬቲንግ ዘመቻ', desc_en: 'Content and ads that grew brand reach.', desc_am: 'የብራንድ ተደራሽነትን ያሳደጉ ይዘት እና ማስታወቂያዎች።', tags: 'Content Creation,Meta Ads', image_url: '/images/proj-4.png', link_url: '' },
];

export const fallbackTestimonials = [
  { id: 1, name: 'Daniel Bekele', role_en: 'Business Owner', role_am: 'የንግድ ባለቤት', quote_en: 'Micore Solutions built our website and it looks amazing! The team was professional, fast and very supportive throughout the process.', quote_am: 'ሚኮር ሶሉሽንስ ዌብሳይታችንን ሠርቷል፤ በጣም ግሩም ነው! ቡድኑ ባለሙያ፣ ፈጣን እና በሂደቱ በሙሉ ደጋፊ ነበር።', rating: 5, image_url: '' },
  { id: 2, name: 'Selam Tadesse', role_en: 'School Director', role_am: 'የትምህርት ቤት ዳይሬክተር', quote_en: "They developed a custom management system for our school. It's exactly what we needed — clean, reliable and easy to use.", quote_am: 'ለትምህርት ቤታችን ብጁ የአስተዳደር ሲስተም ሠሩልን። እኛ የምንፈልገው ልክ ይህንኑ ነበር — ንጹሕ፣ አስተማማኝ እና ለመጠቀም ቀላል።', rating: 5, image_url: '' },
  { id: 3, name: 'Abel Mamo', role_en: 'Startup Founder', role_am: 'የስታርትአፕ መስራች', quote_en: 'Their social media marketing really boosted our brand visibility. We saw real growth in engagement and sales.', quote_am: 'የማኅበራዊ ሚዲያ ማርኬቲንግ ሥራቸው የብራንዳችንን ታይነት በእውነት አሳድጓል። በተሳትፎ እና በሽያጭ እውነተኛ ዕድገት አይተናል።', rating: 5, image_url: '' },
];

export const fallbackFaqs = [
  { id: 1, q_en: 'How much does a website cost?', a_en: 'Pricing depends on pages and features. Simple business websites start from around 7,000 ETB. Send us a message for a free quote.', q_am: 'ዌብሳይት ስንት ያስከፍላል?', a_am: 'ዋጋው እንደ ገጾቹ ብዛት እና እንደ ተፈለጉ ባህሪያት ይለያያል። ቀላል የንግድ ዌብሳይቶች ከ7,000 ብር አካባቢ ይጀምራሉ። ነፃ ግምት ለማግኘት መልእክት ይላኩልን።', keywords: 'cost price pricing website much birr etb quote ዋጋ ስንት ብር' },
  { id: 2, q_en: 'Can you build a school management system?', a_en: 'Yes. We build custom school systems: student records, attendance, grades, fees and parent dashboards.', q_am: 'የትምህርት ቤት አስተዳደር ሲስተም መገንባት ትችላላችሁ?', a_am: 'አዎ። የተማሪ መረጃ፣ ተገኝነት፣ ውጤት፣ ክፍያ እና የወላጅ ዳሽቦርድ ያለው ብጁ ሲስተም እንገነባለን።', keywords: 'school management system student attendance ትምህርት ቤት ሲስተም' },
  { id: 3, q_en: 'Do you offer social media management?', a_en: 'Yes. Content creation, posting schedules, paid ads and brand strategy for Facebook, Instagram, TikTok and Telegram.', q_am: 'የማኅበራዊ ሚዲያ አስተዳደር ትሰጣላችሁ?', a_am: 'አዎ። ኮንቴንት ክሬሽን፣ የልጥፍ መርሐግብር፣ ማስታወቂያዎች እና የብራንድ ስልት እንሰጣለን።', keywords: 'social media management instagram facebook tiktok telegram ማኅበራዊ ሚዲያ' },
];

export const fallbackKnowledge = [
  { title: 'About', content: 'Micore Solutions is a digital agency in Jimma, Ethiopia: websites, custom systems and social media marketing. WhatsApp +251 988 494 571.' },
];
