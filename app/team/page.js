import Navbar from '@/components/Navbar';
import TeamPage from '@/components/TeamPage';
import Footer from '@/components/Footer';
import ChatWidget from '@/components/ChatWidget';
import WhatsAppButton from '@/components/WhatsAppButton';

export const metadata = { title: 'Our Team – Micore Solutions' };

export default function Team() {
  return (
    <>
      <Navbar />
      <main><TeamPage /></main>
      <Footer />
      <WhatsAppButton />
      <ChatWidget />
    </>
  );
}
