import { events } from '@/content/events';
import { site } from '@/content/site';
import { expandEvents, toIcs } from '@/lib/events';

export const dynamic = 'force-static';

export function GET() {
  return new Response(toIcs(expandEvents(events), site.name), {
    headers: { 'Content-Type': 'text/calendar; charset=utf-8' },
  });
}
