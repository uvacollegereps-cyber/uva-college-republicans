'use client';
import { useState } from 'react';
import { useToday } from '@/lib/useToday';
import { addMonths, formatDate, formatTime, monthGrid, type ClubEvent } from '@/lib/events';

const DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

export function Calendar({ events, builtOn }: { events: ClubEvent[]; builtOn: string }) {
  const today = useToday(builtOn);
  const next = events.find((e) => e.date >= today);
  const [chosen, setMonth] = useState<string | null>(null);
  const month = chosen ?? (next?.date ?? today).slice(0, 7);
  const shown = events.filter((e) => e.date.startsWith(month));

  return (
    <>
      <div className="month-bar">
        <h2 aria-live="polite">{formatDate(`${month}-01`, { month: 'long', year: 'numeric' })}</h2>
        <div className="month-buttons">
          <button onClick={() => setMonth(addMonths(month, -1))} aria-label="Previous month">←</button>
          <button onClick={() => setMonth(today.slice(0, 7))}>Today</button>
          <button onClick={() => setMonth(addMonths(month, 1))} aria-label="Next month">→</button>
        </div>
      </div>

      <table className="grid">
        <thead>
          <tr>{DAYS.map((d) => <th key={d} scope="col"><abbr title={d}>{d.slice(0, 3)}</abbr></th>)}</tr>
        </thead>
        <tbody>
          {monthGrid(month).map((week, i) => (
            <tr key={i}>
              {week.map((day, j) => (
                <td key={j} className={day === null ? 'blank' : day === today ? 'today' : undefined}>
                  {day && <time dateTime={day}>{Number(day.slice(8))}</time>}
                  {shown.filter((e) => e.date === day).map((e) => (
                    <a key={e.id} href={`#${e.id}`}>
                      <b>{e.title}</b>
                      {formatTime(e.start)}
                    </a>
                  ))}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>

      {shown.length === 0 ? (
        <p className="empty">
          Nothing scheduled this month.{' '}
          {next && next.date.slice(0, 7) !== month && (
            <button className="link" onClick={() => setMonth(next.date.slice(0, 7))}>Go to the next event</button>
          )}
        </p>
      ) : (
        <ol className="agenda">
          {shown.map((e) => (
            <li key={e.id} id={e.id} className={e.date < today ? 'past' : undefined}>
              <time dateTime={e.date}>
                <span>{formatDate(e.date, { weekday: 'short' })}</span>
                {Number(e.date.slice(8))}
              </time>
              <div>
                <h3>{e.title}{e.example && <small className="tag">Example</small>}</h3>
                <p className="when">{formatTime(e.start)}{e.end && ` to ${formatTime(e.end)}`}, {e.location}</p>
                <p>{e.description}</p>
              </div>
            </li>
          ))}
        </ol>
      )}
    </>
  );
}
