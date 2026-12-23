export type EventEntry = {
  id: string;
  title: string;
  date: string;
  start: string;
  end?: string;
  location: string;
  description: string;
  repeatUntil?: string;
  skip?: string[];
  example?: boolean;
};

/** One dated occurrence of an entry. */
export type ClubEvent = Omit<EventEntry, 'repeatUntil' | 'skip'>;

const ZONE = 'America/New_York';
const DAY = 86_400_000;

const toMs = (date: string) => Date.parse(`${date}T00:00:00Z`);
const toDate = (ms: number) => new Date(ms).toISOString().slice(0, 10);

/** Expands weekly repeats and sorts by date and time. */
export function expandEvents(entries: EventEntry[]): ClubEvent[] {
  return entries
    .flatMap(({ repeatUntil, skip = [], ...event }) => {
      if (!repeatUntil) return [event];
      const out: ClubEvent[] = [];
      for (let ms = toMs(event.date); ms <= toMs(repeatUntil); ms += 7 * DAY) {
        const date = toDate(ms);
        if (!skip.includes(date)) out.push({ ...event, date, id: `${event.id}-${date}` });
      }
      return out;
    })
    .sort((a, b) => `${a.date}${a.start}`.localeCompare(`${b.date}${b.start}`));
}

/** Today's date in Charlottesville, whatever timezone the server is in. */
export function today(now = new Date()): string {
  return new Intl.DateTimeFormat('en-CA', { timeZone: ZONE }).format(now);
}

/** Converts Charlottesville wall-clock time to a UTC instant, across daylight saving. */
export function toUtc(date: string, time: string): Date {
  const wall = Date.parse(`${date}T${time}:00Z`);
  const offsetAt = (ms: number) => {
    const p = Object.fromEntries(
      new Intl.DateTimeFormat('en-US', {
        timeZone: ZONE, hourCycle: 'h23',
        year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit',
      }).formatToParts(ms).map((x) => [x.type, x.value]),
    );
    return Date.parse(`${p.year}-${p.month}-${p.day}T${p.hour}:${p.minute}:00Z`) - ms;
  };
  const guess = wall - offsetAt(wall);
  return new Date(wall - offsetAt(guess));
}

export function formatDate(date: string, options: Intl.DateTimeFormatOptions): string {
  return new Intl.DateTimeFormat('en-US', { ...options, timeZone: 'UTC' }).format(toMs(date));
}

export function formatTime(time: string): string {
  const [h, m] = time.split(':').map(Number);
  return `${h % 12 || 12}${m ? `:${String(m).padStart(2, '0')}` : ''} ${h < 12 ? 'AM' : 'PM'}`;
}

/** Weeks (Sunday first) covering a YYYY-MM month. Days outside the month are null. */
export function monthGrid(month: string): (string | null)[][] {
  const first = toMs(`${month}-01`);
  const cells: (string | null)[] = Array(new Date(first).getUTCDay()).fill(null);
  for (let ms = first; toDate(ms).startsWith(month); ms += DAY) cells.push(toDate(ms));
  while (cells.length % 7) cells.push(null);
  return Array.from({ length: cells.length / 7 }, (_, i) => cells.slice(i * 7, i * 7 + 7));
}

export function addMonths(month: string, n: number): string {
  const [y, m] = month.split('-').map(Number);
  return new Date(Date.UTC(y, m - 1 + n, 1)).toISOString().slice(0, 7);
}

const icsText = (s: string) => s.replace(/[\\;,]/g, '\\$&').replace(/\r?\n/g, '\\n');
const icsTime = (d: Date) => d.toISOString().replace(/[-:]|\.\d{3}/g, '');

/** iCalendar lines may be at most 75 bytes, so longer ones are folded. */
function fold(line: string): string {
  const out: string[] = [];
  let current = '';
  for (const ch of line) {
    if (Buffer.byteLength(current + ch) > 74) {
      out.push(current);
      current = ' ';
    }
    current += ch;
  }
  return [...out, current].join('\r\n');
}

export function toIcs(events: ClubEvent[], name: string, now = new Date()): string {
  return [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//UVA College Republicans//Website//EN',
    `X-WR-CALNAME:${icsText(name)}`,
    ...events.flatMap((e) => [
      'BEGIN:VEVENT',
      `UID:${e.id}@uva-college-republicans`,
      `DTSTAMP:${icsTime(now)}`,
      `DTSTART:${icsTime(toUtc(e.date, e.start))}`,
      ...(e.end ? [`DTEND:${icsTime(toUtc(e.date, e.end))}`] : []),
      `SUMMARY:${icsText(e.example ? `[Example] ${e.title}` : e.title)}`,
      `LOCATION:${icsText(e.location)}`,
      `DESCRIPTION:${icsText(e.description)}`,
      'END:VEVENT',
    ]),
    'END:VCALENDAR',
    '',
  ].map(fold).join('\r\n');
}
