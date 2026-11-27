import Link from 'next/link';
import { Intro } from '@/components/portfolio';

export default function NotFound() {
  return <Intro label="404" title="Page not found."><p>The address you requested doesn&apos;t lead to a page.</p><Link href="/" className="button">Back to home</Link></Intro>;
}
