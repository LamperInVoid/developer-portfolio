import { ArrowUpRight, CodeXml } from 'lucide-react';
import Link from 'next/link';
import { leetcodeProfileUrl, leetcodeSnapshot, leetcodeUsername } from '@/data/leetcode';
import { activityGrid, fraction, milestoneProgress, type Snapshot } from '@/lib/leetcode';

function Activity({ snapshot }: { snapshot: Snapshot }) {
  const days = activityGrid(snapshot.activity, snapshot.capturedOn);
  const weeks = Array.from({ length: Math.ceil(days.length / 7) }, (_, index) => days.slice(index * 7, index * 7 + 7));
  const month = new Intl.DateTimeFormat('en', { month: 'short', timeZone: 'UTC' });
  return <section className="lc-panel" aria-labelledby="lc-activity">
    <h3 id="lc-activity">Submission activity</h3>
    <p className="lc-note">Daily submissions in UTC for the year ending {snapshot.capturedOn}. Blank cells indicate missing records.</p>
    <div className="lc-scroll" tabIndex={0} role="region" aria-label="Scrollable submission calendar">
      <div className="lc-calendar" data-reveal="leetcode-calendar">{weeks.map((week, index) => {
        const monthStart = week.find(({ date }) => date.endsWith('-01'));
        return <div className="lc-week" key={week[0].date}>
          <span className="lc-month">{monthStart && index < weeks.length - 1 ? month.format(new Date(monthStart.date)) : ''}</span>
          {week.map(({ date, total }) => {
            const text = total === undefined ? '' : `${date} · ${total} ${total === 1 ? 'submission' : 'submissions'}`;
            return total === undefined ? <span key={date} className="lc-day" aria-hidden="true" />
              : <span key={date} className="lc-day" role="group" tabIndex={0} data-intensity={Math.min(total, 4)} aria-label={text}><span role="tooltip">{text}</span></span>;
          })}
        </div>;
      })}</div>
    </div>
    <p className="lc-legend">Fewer <span data-intensity="0" /><span data-intensity="1" /><span data-intensity="2" /><span data-intensity="3" /><span data-intensity="4" /> More</p>
  </section>;
}

function Overview({ snapshot }: { snapshot: Snapshot }) {
  const available = snapshot.breakdown.length === 3 && snapshot.breakdown.every(item => item.available !== undefined)
    ? snapshot.breakdown.reduce((sum, item) => sum + (item.available ?? 0), 0) : undefined;
  const progress = fraction(snapshot.solved, available);
  return <div className="lc-overview" data-reveal="leetcode-overview">
    <div className="lc-panel lc-total" data-count>
      {progress !== undefined && <svg className="lc-ring" viewBox="0 0 44 44" aria-hidden="true">
        <circle cx="22" cy="22" r="19" /><circle cx="22" cy="22" r="19" pathLength="100" strokeDasharray={`${100 * progress} 100`} />
      </svg>}
      <div><strong><span className="sr-only">{snapshot.solved}</span><span data-count-display aria-hidden="true">{snapshot.solved}</span></strong><p>Unique problems solved{progress !== undefined ? ` out of ${available}` : ''}</p></div>
    </div>
    {snapshot.breakdown.length > 0 && <section className="lc-panel" aria-label="Difficulty breakdown">
      {snapshot.breakdown.map(({ difficulty, solved, available }) => {
        const progress = fraction(solved, available);
        return <div key={difficulty} className="lc-difficulty" data-level={difficulty}>
          <span>{difficulty}</span><span>{solved}{available !== undefined ? ` / ${available}` : ' solved'}</span>
          {progress !== undefined && <progress aria-label={`${difficulty} problems solved`} value={solved} max={available} />}
        </div>;
      })}
    </section>}
  </div>;
}

function Details({ snapshot }: { snapshot: Snapshot }) {
  const milestone = milestoneProgress(snapshot.solved);
  const metrics = [
    ['Global rank', snapshot.ranking], ['Active days', snapshot.activeDays], ['Longest streak (days)', snapshot.longestStreak],
    ['Contest rating', snapshot.contest.rating], ['Contest rank', snapshot.contest.ranking], ['Contests attended', snapshot.contest.attended],
  ] as const;
  return <>
    {metrics.some(([, value]) => value !== undefined) && <dl className="lc-metrics">
      {metrics.map(([name, value]) => value === undefined ? null : <div key={name} className="lc-panel"><dt>{name}</dt><dd>{value.toLocaleString('en')}</dd></div>)}
    </dl>}
    <section className="lc-panel"><h3>Milestones</h3>
      {milestone.completed.length > 0 && <p>Reached {milestone.completed.join(', ')} solved problems.</p>}
      {milestone.next && <p>{snapshot.solved} / {milestone.next} toward the next milestone.</p>}
    </section>
    {snapshot.topics.length > 0 && <section className="lc-panel"><h3>Algorithms and data structures</h3><p className="lc-note">A problem can belong to more than one topic.</p>
      <ul className="lc-list">{snapshot.topics.map(({ topic, total }) => <li key={topic}><span>{topic}</span><span>{total} solved</span></li>)}</ul>
    </section>}
    {snapshot.recent.length > 0 && <section className="lc-panel"><h3>Recent accepted submissions</h3><p className="lc-note">Selected public submissions from the snapshot.</p>
      <ul className="lc-list">{snapshot.recent.map((row, index) => <li key={`${row.slug}-${index}`}><a className="text-link" href={`https://leetcode.com/problems/${row.slug}/`}>{row.title}</a>
        <span>{[row.difficulty, row.language, row.date].filter(Boolean).join(' · ')}</span></li>)}</ul>
    </section>}
    {snapshot.badges.length > 0 && <section className="lc-panel"><h3>Earned badges</h3>
      <ul className="lc-list">{snapshot.badges.map(({ name, date }, index) => <li key={`${name}-${index}`}><span>{name}</span>{date && <time dateTime={date}>{date}</time>}</li>)}</ul>
    </section>}
  </>;
}

export function LeetCodeDashboard({ detailed = false }: { detailed?: boolean }) {
  const Heading = detailed ? 'h1' : 'h2';
  return <div className="lc-dashboard">
    <div className="section-heading" data-reveal="heading">
      <div><p className="eyebrow lc-label"><CodeXml aria-hidden="true" /> LeetCode</p><Heading>Problem Solving.</Heading></div>
      {leetcodeProfileUrl && <a className="text-link" href={leetcodeProfileUrl}>@{leetcodeUsername} <ArrowUpRight /></a>}
    </div>
    <p>Continuously strengthening my understanding of data structures, algorithms and computational problem-solving through consistent LeetCode practice.</p>
    {leetcodeSnapshot ? <>
      <Overview snapshot={leetcodeSnapshot} />
      {leetcodeSnapshot.activity.length > 0 && <Activity snapshot={leetcodeSnapshot} />}
      {detailed && <Details snapshot={leetcodeSnapshot} />}
      <p className="lc-note">Manual snapshot · Updated <time dateTime={leetcodeSnapshot.capturedOn}>{leetcodeSnapshot.capturedOn}</time></p>
    </> : <div className="lc-panel"><p>LeetCode statistics are currently unavailable.</p></div>}
    {!detailed && <Link className="text-link" href="/leetcode/">Explore LeetCode progress <ArrowUpRight /></Link>}
  </div>;
}