'use client';
import { useState } from 'react';
import { formatDate, formatTime, type ClubEvent } from '@/lib/events';
import { useToday } from '@/lib/useToday';

/** The next events as tear-off tabs. Each one is a calendar file. */
export function TearOff({ events, builtOn }: { events: ClubEvent[]; builtOn: string }) {
  const today = useToday(builtOn);
  const [torn, setTorn] = useState<string[]>([]);
  const next = events.filter((e) => e.date >= today).slice(0, 6);
  const day = (e: ClubEvent) => formatDate(e.date, { month: 'short', day: 'numeric' });
  const last = next.find((e) => e.id === torn.at(-1));

  if (!next.length) return <p className="tabs-note">New dates are on the way. Check back soon.</p>;
  return (
    <>
      <p className="tabs-note" aria-live="polite">
        {last ? `Open the file to add ${day(last)} to your calendar.` : 'Tear one off to add it to your calendar.'}
      </p>
      <ul className="tabs">
        {next.map((e) => (
          <li key={e.id}>
            <a
              href={`/ics/${e.id}.ics`}
              className={torn.includes(e.id) ? 'torn' : undefined}
              aria-label={`Add ${e.title}, ${day(e)} at ${formatTime(e.start)}, to your calendar`}
              onClick={() => setTorn((t) => [...t, e.id])}
            >
              <span><b>{day(e)}</b> {e.title}</span>
            </a>
          </li>
        ))}
      </ul>
    </>
  );
}
