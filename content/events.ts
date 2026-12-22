import type { EventEntry } from '../lib/events.ts';

// Add events here. Dates are YYYY-MM-DD and times are 24-hour Charlottesville time.
// `repeatUntil` repeats an event weekly through that date; `skip` drops single weeks.
// `example: true` puts an "Example" tag on the site. Delete these and add real ones.
export const events: EventEntry[] = [
  {
    id: 'weekly-meeting',
    title: 'Weekly meeting',
    date: '2027-01-20',
    start: '19:00',
    end: '20:00',
    location: 'Room to be announced',
    description: 'News of the week, a debate and what is coming up. New people are always welcome.',
    repeatUntil: '2027-04-28',
    skip: ['2027-03-03'],
    example: true,
  },
  {
    id: 'spring-kickoff',
    title: 'Spring kickoff social',
    date: '2027-01-29',
    start: '18:30',
    end: '21:00',
    location: 'Location to be announced',
    description: 'Food, introductions and the plan for the semester.',
    example: true,
  },
  {
    id: 'speaker-night',
    title: 'Speaker night',
    date: '2027-02-18',
    start: '19:30',
    end: '21:00',
    location: 'Location to be announced',
    description: 'A guest talk followed by open questions.',
    example: true,
  },
];
