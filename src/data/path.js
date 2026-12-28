// Turns the list of roles into points on the path.

const TOP = 60; // px above the first dot
const STEP = 200; // px between dots; raise it if long entries start to touch
const TAIL = 130; // px below the last dot

// Horizontal dot positions in %, alternating left and right.
const LEFT = [41, 37, 42];
const RIGHT = [60, 63, 58];

const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

const parse = (s) => {
  const [year, month] = s.split('-').map(Number);
  return { year, month };
};

export function formatDates(start, end) {
  const a = parse(start);
  const from = `${MONTHS[a.month - 1]} ${a.year}`;
  if (!end) return `${from} to present`;
  const b = parse(end);
  const to = `${MONTHS[b.month - 1]} ${b.year}`;
  return a.year === b.year ? `${MONTHS[a.month - 1]} to ${to}` : `${from} to ${to}`;
}

export function monthsBetween(start, end, now = new Date()) {
  const a = parse(start);
  const b = end ? parse(end) : { year: now.getFullYear(), month: now.getMonth() + 1 };
  return Math.max(1, (b.year - a.year) * 12 + b.month - a.month + 1);
}

export function buildPath(roles) {
  const points = roles.map((role, i) => {
    const side = i % 2 === 0 ? 'left' : 'right';
    const xs = side === 'left' ? LEFT : RIGHT;
    return {
      ...role,
      side,
      dates: formatDates(role.start, role.end),
      x: xs[Math.floor(i / 2) % xs.length],
      y: TOP + i * STEP,
      // Dot area grows with time spent.
      size: Math.min(34, Math.round(4.2 * Math.sqrt(monthsBetween(role.start, role.end)))),
    };
  });
  return { points, height: TOP + (roles.length - 1) * STEP + TAIL };
}
