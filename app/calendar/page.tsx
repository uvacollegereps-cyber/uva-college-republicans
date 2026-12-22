import type { Metadata } from 'next';
import { Calendar } from '@/components/Calendar';
import { events } from '@/content/events';
import { expandEvents, today } from '@/lib/events';

export const metadata: Metadata = { title: 'Calendar' };
export const revalidate = 3600;

export default function CalendarPage() {
  return (
    <div className="section page">
      <div className="page-head">
        <h1>Calendar</h1>
        <p>All times are Charlottesville time. <a href="/calendar.ics" download="uva-crs.ics">Add every event to your calendar</a></p>
      </div>
      <Calendar events={expandEvents(events)} today={today()} />
    </div>
  );
}
