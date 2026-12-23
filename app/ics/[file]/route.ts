import { events } from '@/content/events';
import { site } from '@/content/site';
import { expandEvents, toIcs } from '@/lib/events';

// One calendar file per event, for the tear-off tabs.
export const dynamic = 'force-static';
export const dynamicParams = false;

export function generateStaticParams() {
  return expandEvents(events).map((e) => ({ file: `${e.id}.ics` }));
}

export async function GET(_: Request, { params }: { params: Promise<{ file: string }> }) {
  const { file } = await params;
  return new Response(toIcs(expandEvents(events).filter((e) => `${e.id}.ics` === file), site.name), {
    headers: { 'Content-Type': 'text/calendar; charset=utf-8' },
  });
}
