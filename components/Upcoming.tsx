'use client';
import { formatDate, formatTime, type ClubEvent } from '@/lib/events';
import { useToday } from '@/lib/useToday';

export function Upcoming({ events, builtOn }: { events: ClubEvent[]; builtOn: string }) {
  const today = useToday(builtOn);
  const upcoming = events.filter((e) => e.date >= today).slice(0, 3);
  return upcoming.length ? (
    <ol>
      {upcoming.map((e) => (
        <li key={e.id}>
          <time dateTime={e.date}>{formatDate(e.date, { month: 'short', day: 'numeric' })}</time>
          <div>
            <h3>{e.title}{e.example && <small className="tag">Example</small>}</h3>
            <p>{formatDate(e.date, { weekday: 'long' })} at {formatTime(e.start)}, {e.location}</p>
          </div>
        </li>
      ))}
    </ol>
  ) : (
    <p>The next events are being planned. Check back soon.</p>
  );
}
