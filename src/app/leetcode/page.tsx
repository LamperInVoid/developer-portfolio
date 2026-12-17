import { LeetCodeDashboard } from '@/components/leetcode';
import { pageMetadata } from '@/lib/site';

export const metadata = pageMetadata('/leetcode/');

export default function LeetCodePage() {
  return <section className="shell section">
    <LeetCodeDashboard detailed />
  </section>;
}