const site = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000';

export default function sitemap() {
  return ['', '/privacy', '/terms'].map((path) => ({ url: `${site}${path}`, lastModified: new Date() }));
}