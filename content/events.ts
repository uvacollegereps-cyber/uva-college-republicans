import type { EventEntry } from '../lib/events.ts';

// Add events here. Dates are YYYY-MM-DD and times are 24-hour Charlottesville time.
// `end` is optional. `repeatUntil` repeats an event weekly through that date and
// `skip` drops single weeks.
export const events: EventEntry[] = [
  {
    id: 'weekly-meeting',
    title: 'Weekly meeting',
    date: '2027-01-26', // first Tuesday of spring classes
    start: '19:00',
    location: 'Location TBD',
    description: 'We meet every Tuesday. The location changes week to week, so check Instagram before you head over.',
    repeatUntil: '2027-05-04', // last day of spring classes
    skip: ['2027-03-09'], // spring recess
  },
];
