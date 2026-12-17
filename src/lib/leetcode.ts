export const difficulties = ['easy', 'medium', 'hard'] as const;
export const milestones = [25, 50, 100, 150, 200, 300, 500, 1000];

export function usernameOf(value?: string) {
  return value && /^[a-z0-9_-]{1,50}$/i.test(value) ? value : undefined;
}

function record(value: unknown): Record<string, unknown> {
  return value && typeof value === 'object' && !Array.isArray(value)
    ? value as Record<string, unknown> : {};
}

function count(value: unknown) {
  return typeof value === 'number' && Number.isSafeInteger(value) && value >= 0 ? value : undefined;
}

function day(value: unknown) {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return undefined;
  const time = Date.parse(value);
  return Number.isFinite(time) && new Date(time).toISOString().slice(0, 10) === value ? value : undefined;
}

function label(value: unknown) {
  return typeof value === 'string' && value.trim() ? value.trim().slice(0, 120) : undefined;
}

export function fraction(solved: number, available?: number) {
  return available && available >= solved ? solved / available : undefined;
}

export function milestoneProgress(solved: number) {
  return { completed: milestones.filter(target => target <= solved), next: milestones.find(target => target > solved) };
}

export function parseSnapshot(input: unknown, username: string) {
  const raw = record(input);
  const capturedOn = day(raw.capturedOn);
  const solved = count(raw.solved);
  if (!capturedOn || solved === undefined || capturedOn > new Date().toISOString().slice(0, 10) ||
      typeof raw.username !== 'string' || raw.username.toLowerCase() !== username.toLowerCase()) return undefined;

  const breakdown = difficulties.flatMap(difficulty => {
    const row = record(record(raw.difficulty)[difficulty]);
    const solvedCount = count(row.solved);
    const available = count(row.available);
    return solvedCount === undefined || solvedCount > solved ? [] : [{
      difficulty, solved: solvedCount, available: fraction(solvedCount, available) === undefined ? undefined : available,
    }];
  });

  const activity = Object.entries(record(raw.activity)).flatMap(([date, submissions]) => {
    const valid = day(date);
    const total = count(submissions);
    return valid && valid <= capturedOn && total !== undefined ? [{ date: valid, total }] : [];
  }).sort((a, b) => a.date.localeCompare(b.date)).slice(-366);

  const topics = Object.entries(record(raw.topics)).flatMap(([topic, total]) =>
    label(topic) && count(total) !== undefined && Number(total) <= solved ? [{ topic, total: Number(total) }] : []
  ).sort((a, b) => b.total - a.total).slice(0, 30);

  const recent = (Array.isArray(raw.recent) ? raw.recent : []).flatMap(value => {
    const row = record(value);
    const title = label(row.title);
    const date = day(row.date);
    return title && date && date <= capturedOn && typeof row.slug === 'string' && /^[a-z0-9-]{1,120}$/.test(row.slug)
      ? [{ title, date, slug: row.slug, language: label(row.language), difficulty: difficulties.find(level => level === row.difficulty) }] : [];
  }).sort((a, b) => b.date.localeCompare(a.date)).slice(0, 10);

  const contest = record(raw.contest);
  const badges = (Array.isArray(raw.badges) ? raw.badges : []).flatMap(value => {
    const row = record(value);
    const name = label(row.name);
    const date = day(row.date);
    return name ? [{ name, date: date && date <= capturedOn ? date : undefined }] : [];
  }).slice(0, 20);

  return {
    capturedOn, solved, breakdown, activity, topics, recent, badges,
    ranking: count(raw.ranking), activeDays: count(raw.activeDays), longestStreak: count(raw.longestStreak),
    contest: { attended: count(contest.attended), ranking: count(contest.ranking), rating: count(contest.rating) },
  };
}

export type Snapshot = NonNullable<ReturnType<typeof parseSnapshot>>;
export interface LeetCodeProvider {
  read(username: string): Snapshot | undefined;
}

export function manualProvider(json?: string): LeetCodeProvider {
  return { read(username) {
    if (!usernameOf(username) || !json || json.length > 65536) return undefined;
    try {
      return parseSnapshot(JSON.parse(json), username);
    } catch {
      return undefined;
    }
  } };
}

export function activityGrid(activity: Snapshot['activity'], capturedOn: string) {
  const end = Date.parse(capturedOn);
  const startDate = new Date(end - 364 * 86400000);
  const start = startDate.getTime() - startDate.getUTCDay() * 86400000;
  const totals = new Map(activity.map(({ date, total }) => [date, total]));
  return Array.from({ length: (end - start) / 86400000 + 1 }, (_, offset) => {
    const date = new Date(start + offset * 86400000).toISOString().slice(0, 10);
    return { date, total: totals.get(date) };
  });
}