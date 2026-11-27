import { ContactContent } from '@/components/portfolio';
import { pageMetadata } from '@/lib/site';

export const metadata = pageMetadata('Contact', 'Get in touch about software engineering opportunities and collaborations.', '/contact/');
export default function Contact() {
  return <div className="contact-page"><ContactContent page /></div>;
}
