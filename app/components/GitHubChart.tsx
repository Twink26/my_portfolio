// Server component: renders a GitHub-style contribution grid from public data.
// Data refreshes at most once an hour.

type Day = { date: string; count: number; level: 0 | 1 | 2 | 3 | 4 };

const PAPER_COLORS = ['color-mix(in srgb, var(--color-pine) 9%, transparent)', '#b9cdea', '#82a3d6', '#4c72b8', '#2a4884'];
const LEVEL_COLORS = [
  'rgb(245 239 230 / 0.06)',
  'rgb(255 106 61 / 0.30)',
  'rgb(255 106 61 / 0.55)',
  'rgb(255 106 61 / 0.80)',
  'rgb(255 106 61 / 1)',
];

async function getContributions(user: string) {
  try {
    const res = await fetch(`https://github-contributions-api.jogruber.de/v4/${user}?y=last`, {
      next: { revalidate: 3600 },
    });
    if (!res.ok) return null;
    const data = (await res.json()) as { total: { lastYear: number }; contributions: Day[] };
    return data;
  } catch {
    return null;
  }
}

export default async function GitHubChart({ user, tone = 'dark' }: { user: string; tone?: 'dark' | 'paper' }) {
  const colors = tone === 'paper' ? PAPER_COLORS : LEVEL_COLORS;
  const data = await getContributions(user);

  if (!data) {
    return (
      <a
        href={`https://github.com/${user}`}
        target="_blank"
        rel="noopener noreferrer"
        className="text-sm text-mute underline-offset-4 hover:underline"
      >
        View contributions on GitHub →
      </a>
    );
  }

  // Group days into week columns (Sunday-start), padding the first week.
  const days = data.contributions;
  const firstDow = new Date(days[0].date + 'T00:00:00Z').getUTCDay();
  const padded: (Day | null)[] = [...Array(firstDow).fill(null), ...days];
  const weeks: (Day | null)[][] = [];
  for (let i = 0; i < padded.length; i += 7) weeks.push(padded.slice(i, i + 7));

  const cell = 11;
  const gap = 3;
  const width = weeks.length * (cell + gap) - gap;
  const height = 7 * (cell + gap) - gap;

  return (
    <div>
      <p className={`mb-3 text-sm ${tone === 'paper' ? 'text-stone' : 'text-mute'}`}>
        <span className={tone === 'paper' ? 'text-pine' : 'text-bone'}>{data.total.lastYear}</span> contributions in the last year
      </p>
      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="h-auto w-full"
        role="img"
        aria-label={`${data.total.lastYear} GitHub contributions in the last year`}
      >
        {weeks.map((week, w) =>
          week.map((d, i) =>
            d ? (
              <rect
                key={d.date}
                x={w * (cell + gap)}
                y={i * (cell + gap)}
                width={cell}
                height={cell}
                rx={2.5}
                style={{ fill: colors[d.level] }}
              >
                <title>{`${d.count} contribution${d.count === 1 ? '' : 's'} on ${d.date}`}</title>
              </rect>
            ) : null
          )
        )}
      </svg>
    </div>
  );
}
