import type { Metadata } from 'next';
import { Calendar } from '@/components/Calendar';
import { events } from '@/content/events';
import { expandEvents, today } from '@/lib/events';

export const metadata: Metadata = { title: 'Calendar' };

export default function CalendarPage() {
  return (
    <div className="wall page">
      <div className="page-head">
        <h1 className="paint">Calendar</h1>
        <p>All times are Charlottesville time. <a href="/calendar.ics" download="uva-crs.ics">Add every event to your calendar</a></p>
      </div>
      <div className="sheet">
        <Calendar events={expandEvents(events)} builtOn={today()} />
      </div>
    </div>
  );
}
