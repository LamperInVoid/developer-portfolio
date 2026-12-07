import { ContactContent } from '@/components/portfolio';
import { pageMetadata } from '@/lib/site';

export const metadata = pageMetadata('/contact/');
export default function Contact() {
  return <div className="contact-page"><ContactContent page /></div>;
}
