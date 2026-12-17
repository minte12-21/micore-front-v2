import { API } from '@/lib/api';
import { fallbackProjects, fallbackTestimonials, fallbackFaqs } from '@/lib/data';

// Loads site content from the Node server; uses built-in sample content if the server/database is not ready.
export async function getContent() {
  try {
    const r = await fetch(`${API}/api/content`, { cache: 'no-store' });
    if (!r.ok) throw new Error('bad status');
    const d = await r.json();
    return {
      projects: d.projects?.length ? d.projects : fallbackProjects,
      testimonials: d.testimonials?.length ? d.testimonials : fallbackTestimonials,
      faqs: d.faqs?.length ? d.faqs : fallbackFaqs,
    };
  } catch {
    return { projects: fallbackProjects, testimonials: fallbackTestimonials, faqs: fallbackFaqs };
  }
}
