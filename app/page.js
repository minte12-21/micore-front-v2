import Loader from '@/components/Loader';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Services from '@/components/Services';
import Portfolio from '@/components/Portfolio';
import About from '@/components/About';
import Testimonials from '@/components/Testimonials';
import Faq from '@/components/Faq';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import ChatWidget from '@/components/ChatWidget';
import WhatsAppButton from '@/components/WhatsAppButton';
import { getContent } from '@/lib/content';

export const dynamic = 'force-dynamic';

export default async function Home() {
  const { projects, testimonials, faqs } = await getContent();
  return (
    <>
      <Loader />
      <Navbar />
      <main>
        <Hero />
        <Services />
        <Portfolio projects={projects} />
        <About />
        <section className="section--tint">
          <div className="container home-split">
            <Testimonials items={testimonials} />
            <Faq items={faqs} />
          </div>
        </section>
        <Contact />
      </main>
      <Footer />
      <WhatsAppButton />
      <ChatWidget />
    </>
  );
}
